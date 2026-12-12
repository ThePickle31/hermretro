import contextlib
import json
import hashlib
from types import SimpleNamespace
from unittest import mock

from backend.hermes import api
from backend.setup import first_run
from backend.setup.profile import first_run_profile, studio_profile
from backend.toolchain import first_run_store as store
from tests.backend.setup.studio_fixture import StudioFixture, read_profile_env


class ProviderImportFixture(StudioFixture):
    def setUp(self):
        super().setUp()
        self.enterContext(mock.patch.object(studio_profile, "studio_dir", return_value=self.target))
        self.rpc = first_run.handler(SimpleNamespace(profile_name="work"), None, None)
        self.root = self.base / "personal"
        self.root.mkdir()
        self.session = self.rpc({"action": "begin", "snapshot": self.rpc({})["snapshot"]})["session"]
        with mock.patch.object(
            api,
            "prepare_profile",
            side_effect=lambda home, **kw: self.prepare_profile(home, description=kw["description"], soul=kw["soul"]),
        ):
            first_run_profile.create(self.home, self.target, self.session, run=self.run_command)
        self.visit = self.open_providers()
        api.write_profile_config_key(self.target, "model", None)
        homes = {"default": self.root, "work": self.home, "hermretro": self.target}
        registry = [
            (
                name,
                SimpleNamespace(
                    name=name.title(),
                    id=name,
                    auth_type="api_key",
                    api_key_env_vars=(slot,) if slot else (),
                    base_url_env_var="",
                    inference_base_url="",
                ),
            )
            for name, slot in (("first", "FIRST_API_KEY"), ("second", "SECOND_TOKEN"), ("openai-codex", None))
        ]
        self.registry = dict(registry)
        for name, function in (
            ("profile_dir", homes.__getitem__),
            ("local_profile_names", homes.keys),
            ("inference_providers", lambda home: {key: (row, ["model-1"]) for key, row in self.registry.items()}),
            ("usable_provider_key", lambda s: isinstance(s, str) and len(s) >= 4 and s != "placeholder"),
            ("provider_key_slots", lambda name, endpoint: ("HERMES_PROVIDER_" + name.upper() + "_HASH_API_KEY", None)),
            ("import_file_lock", lambda home, kind: contextlib.nullcontext()),
            ("pool_fingerprint", lambda value: "sha256:" + hashlib.sha256(value.encode()).hexdigest()[:16]),
            ("provider_slot_owners", lambda cfg, slot: []),
            (
                "parse_provider_files",
                lambda cfg, env: (
                    json.loads(cfg or b"{}"),
                    dict(line.split("=", 1) for line in env.decode().splitlines() if "=" in line),
                ),
            ),
            ("set_profile_env", self.write_env),
        ):
            self.enterContext(mock.patch.object(api, name, side_effect=function))

    @staticmethod
    def write_env(home, name, value):
        env = read_profile_env(home)
        if value is None:
            env.pop(name, None)
        else:
            env[name] = value
        (home / ".env").write_text("".join(f"{key}={val}\n" for key, val in env.items()))

    def action(self, action, **params):
        return self.rpc({"session": self.session, "visit": self.visit, "action": action, **params})

    def open_providers(self):
        return self.rpc({"session": self.session, "action": "manage_providers", "snapshot": self.rpc({})["snapshot"]})[
            "visit"
        ]


class ProviderImport(ProviderImportFixture):
    def test_only_found_grouped_and_confirmed_source_with_private_default(self):
        self.write_env(self.root, "FIRST_API_KEY", "private-personal")
        self.write_env(self.home, "FIRST_API_KEY", "private-work")
        self.write_env(self.home, "OTHER_TOKEN", "private-unselected")
        view = self.action("discover_providers")
        self.assertNotIn("private-", json.dumps(view))
        (row,) = view["providers"]
        self.assertEqual([s["profile"] for s in row["sources"]], ["default", "work"])
        choice = row["sources"][1]["id"]
        args = {"sources": [choice], "default_model": {"source": choice, "model": "model-1"}}
        self.assertFalse((self.target / ".env").exists())
        for _ in range(2):
            self.assertEqual(self.action("import_providers", **args)["provider_decision"], "imported")
        self.assertEqual(self.action("import_providers", visit="stale", **args)["code"], "PROVIDERS_REOPENED")
        self.assertEqual(read_profile_env(self.target), {"FIRST_API_KEY": "private-work"})
        self.assertEqual(self.read_config(self.target)["model"], {"provider": "first", "default": "model-1"})
        self.assertNotIn("private-", store.record_path().read_text())

    def test_rotated_source_and_preexisting_studio_key(self):
        self.write_env(self.home, "SECOND_TOKEN", "before")

        def choice():
            return self.action("discover_providers")["providers"][0]["sources"][0]["id"]

        old = choice()
        self.write_env(self.home, "SECOND_TOKEN", "after")
        self.assertEqual(self.action("import_providers", sources=[old])["code"], "PROVIDERS_CHANGED")
        self.write_env(self.target, "SECOND_TOKEN", "studio")
        self.assertEqual(self.action("import_providers", sources=[choice()])["code"], "IMPORT_CONFLICT")
        self.assertEqual(read_profile_env(self.target)["SECOND_TOKEN"], "studio")

    def test_empty_distinct_from_unavailable(self):
        with mock.patch.object(api, "local_profile_names", side_effect=OSError()):
            self.assertEqual(self.action("discover_providers")["code"], "INVENTORY_UNAVAILABLE")
        self.assertEqual(self.action("discover_providers")["providers"], [])
        self.assertEqual(self.action("import_providers", sources=[])["provider_decision"], "empty")

    def test_named_login_requires_signin_and_shared_login_stays_in_root(self):
        grant = {"providers": {"openai-codex": {"tokens": {"access_token": "private-auth"}}}}
        for home in (self.root, self.home):
            (home / "auth.json").write_text(json.dumps(grant))
        (row,) = self.action("discover_providers")["providers"]
        shared, named = row["sources"]
        self.assertEqual([shared["kind"], named["kind"]], ["shared_oauth", "unavailable"])
        self.assertEqual(self.action("import_providers", sources=[named["id"]])["code"], "CONNECTION_UNAVAILABLE")
        self.assertTrue(self.action("import_providers", sources=[shared["id"]])["ok"])
        self.assertFalse((self.target / "auth.json").exists())

    def test_interrupt_and_changed_source_can_be_abandoned(self):
        self.write_env(self.home, "FIRST_API_KEY", "first")
        choice = self.action("discover_providers")["providers"][0]["sources"][0]["id"]
        args = {"sources": [choice], "default_model": {"source": choice, "model": "model-1"}}
        with mock.patch.object(api, "write_profile_config_key", side_effect=OSError()):
            self.assertFalse(self.action("import_providers", **args)["ok"])
        self.assertEqual(read_profile_env(self.target), {"FIRST_API_KEY": "first"})
        self.write_env(self.home, "FIRST_API_KEY", "changed")
        self.assertTrue(self.action("skip_providers", snapshot=self.rpc({})["snapshot"])["ok"])
        self.assertEqual(store.read()["provider_decision"], "skipped")
        self.assertEqual(read_profile_env(self.target), {})

    def test_custom_endpoint_imports_only_its_credential_and_hides_address(self):
        routes = {
            "studio": {"base_url": "https://studio.example/v1", "api_key": "private-inline", "models": ["rpg-1"]},
            "missing": {"base_url": "https://missing.example/v1", "key_env": "MISSING_API_KEY"},
        }
        (self.home / "config.yaml").write_text(json.dumps({"providers": routes}))
        (row,) = self.action("discover_providers")["providers"]
        self.assertEqual(row["provider"], "custom:studio")
        self.assertNotIn("example", json.dumps(row))
        self.assertNotIn("private-inline", json.dumps(row))
        (source,) = row["sources"]
        self.assertTrue(self.action("import_providers", sources=[source["id"]])["ok"])
        self.assertEqual(read_profile_env(self.target), {"HERMES_PROVIDER_STUDIO_HASH_API_KEY": "private-inline"})
        route = self.read_config(self.target)["providers"]["studio"]
        self.assertEqual(route["base_url"], routes["studio"]["base_url"])
        self.assertEqual(route["key_env"], "HERMES_PROVIDER_STUDIO_HASH_API_KEY")

    def test_named_codex_never_opens_a_second_grant(self):
        (self.home / "auth.json").write_text(
            json.dumps({"providers": {"openai-codex": {"tokens": {"access_token": "source"}}}})
        )
        (row,) = self.action("discover_providers")["providers"]
        (source,) = row["sources"]
        with mock.patch("backend.setup.providers.provider_signin.login") as login:
            self.assertEqual(
                self.action("provider_sign_in", sources=[source["id"]], source=source["id"])["code"],
                "CONNECTION_UNAVAILABLE",
            )
            login.assert_not_called()

    def test_skip_retains_a_local_edit_after_an_interrupted_import(self):
        self.write_env(self.home, "FIRST_API_KEY", "source")
        choice = self.action("discover_providers")["providers"][0]["sources"][0]["id"]
        args = {"sources": [choice], "default_model": {"source": choice, "model": "model-1"}}
        with mock.patch.object(api, "write_profile_config_key", side_effect=OSError()):
            self.assertFalse(self.action("import_providers", **args)["ok"])
        self.write_env(self.target, "FIRST_API_KEY", "studio-edit")
        self.assertTrue(self.action("skip_providers", snapshot=self.rpc({})["snapshot"])["ok"])
        self.assertEqual(read_profile_env(self.target)["FIRST_API_KEY"], "studio-edit")

    def test_pool_endpoint_travels_with_key_and_existing_override_is_respected(self):
        row = self.registry["first"]
        row.inference_base_url = "https://first.example/v1"
        row.base_url_env_var = "FIRST_BASE_URL"
        endpoint = "https://proxy.example/v1"
        (self.home / "auth.json").write_text(
            json.dumps(
                {
                    "credential_pool": {
                        "first": [{"auth_type": "api_key", "access_token": "proxy-key", "base_url": endpoint}]
                    }
                }
            )
        )
        view = self.action("discover_providers")
        choice = view["providers"][0]["sources"][0]["id"]
        self.write_env(self.target, "FIRST_BASE_URL", row.inference_base_url)
        self.assertEqual(self.action("import_providers", sources=[choice])["code"], "IMPORT_CONFLICT")
        self.assertNotIn("FIRST_API_KEY", read_profile_env(self.target))
        self.write_env(self.target, "FIRST_BASE_URL", None)
        self.assertTrue(self.action("import_providers", sources=[choice])["ok"])
        self.assertEqual(read_profile_env(self.target), {"FIRST_API_KEY": "proxy-key", "FIRST_BASE_URL": endpoint})

    def test_source_definition_change_invalidates_choice_without_file_changes(self):
        self.write_env(self.home, "FIRST_API_KEY", "old-slot")
        self.write_env(self.home, "OTHER_API_KEY", "new-slot")
        choice = self.action("discover_providers")["providers"][0]["sources"][0]["id"]
        self.registry["first"].api_key_env_vars = ("OTHER_API_KEY",)
        self.assertEqual(self.action("import_providers", sources=[choice])["code"], "PROVIDERS_CHANGED")
        self.assertEqual(read_profile_env(self.target), {})

    def test_scoped_registry_and_shared_root_link(self):
        self.write_env(self.home, "FIRST_API_KEY", "plugin-only")
        root_auth = self.root / "auth.json"
        root_auth.write_text(json.dumps({"providers": {"openai-codex": {"tokens": {"access_token": "shared"}}}}))
        (self.home / "auth.json").symlink_to(root_auth)
        regular = api.inference_providers.side_effect
        with mock.patch.object(
            api,
            "inference_providers",
            side_effect=lambda home: {k: v for k, v in regular(home).items() if k != "first" or home == self.home},
        ):
            by_id = {row["provider"]: row for row in self.action("discover_providers")["providers"]}
            self.assertEqual(by_id["first"]["sources"][0]["kind"], "unavailable")
            shared = by_id["openai-codex"]["sources"][1]
            self.assertEqual(shared["kind"], "shared_oauth")
            (self.target / "auth.json").write_text(root_auth.read_text())
            self.assertEqual(self.action("import_providers", sources=[shared["id"]])["code"], "IMPORT_CONFLICT")

    def test_saved_custom_key_pointer_and_placeholder(self):
        slot = "HERMES_PROVIDER_STUDIO_HASH_API_KEY"
        self.write_env(self.home, slot, "selected")
        self.write_env(self.home, "FIRST_API_KEY", "placeholder")
        cfg = {"providers": {"studio": {"base_url": "https://studio.example/v1", "api_key": "${" + slot + "}"}}}
        (self.home / "config.yaml").write_text(json.dumps(cfg))
        (row,) = self.action("discover_providers")["providers"]
        self.assertEqual(row["provider"], "custom:studio")
        self.assertTrue(self.action("import_providers", sources=[row["sources"][0]["id"]])["ok"])
        self.assertEqual(read_profile_env(self.target), {slot: "selected"})

    def test_default_model_edit_requires_review_and_preserves_options(self):
        self.write_env(self.home, "FIRST_API_KEY", "selected")
        old = {"provider": "second", "default": "previous", "context_length": 4096, "api_mode": "codex_responses"}
        api.write_profile_config_key(self.target, "model", old)
        view = self.action("discover_providers")
        choice = view["providers"][0]["sources"][0]["id"]
        default = {"source": choice, "model": "model-1", "revision": view["model_revision"]}
        args = {"sources": [choice], "default_model": default}
        api.write_profile_config_key(self.target, "model", {**old, "context_length": 8192})
        self.assertEqual(self.action("import_providers", **args)["code"], "IMPORT_CONFLICT")
        self.assertEqual(read_profile_env(self.target), {})
        default["revision"] = self.action("discover_providers")["model_revision"]
        self.assertTrue(self.action("import_providers", **args)["ok"])
        self.assertEqual(
            self.read_config(self.target)["model"], {"provider": "first", "default": "model-1", "context_length": 8192}
        )

    def test_browser_result_after_skip_is_discarded(self):
        self.registry["openrouter"] = SimpleNamespace(
            name="OpenRouter",
            id="openrouter",
            auth_type="api_key",
            api_key_env_vars=("OPENROUTER_API_KEY",),
            base_url_env_var="OPENROUTER_BASE_URL",
            inference_base_url="https://openrouter.ai/api/v1",
        )
        (self.home / "auth.json").write_text(json.dumps({"providers": {"openrouter": {"access_token": "login"}}}))
        choice = self.action("discover_providers")["providers"][0]["sources"][0]["id"]

        def sign_in(_provider):
            self.assertTrue(self.action("skip_providers", snapshot=self.rpc({})["snapshot"])["ok"])
            return "new-browser-key"

        with mock.patch("backend.setup.providers.provider_signin.login", side_effect=sign_in):
            self.assertEqual(
                self.action("provider_sign_in", sources=[choice], source=choice)["code"], "PROVIDERS_REOPENED"
            )
        self.assertEqual(read_profile_env(self.target), {})
        self.assertEqual(store.read()["provider_decision"], "skipped")

    def test_public_openrouter_key_does_not_acquire_a_generic_custom_url(self):
        self.registry["openrouter"] = SimpleNamespace(
            name="OpenRouter",
            id="openrouter",
            auth_type="api_key",
            api_key_env_vars=("OPENROUTER_API_KEY",),
            base_url_env_var="OPENROUTER_BASE_URL",
            inference_base_url="https://openrouter.ai/api/v1",
        )
        self.write_env(self.home, "CUSTOM_BASE_URL", "https://unrelated.example/v1")
        self.write_env(self.home, "OPENROUTER_API_KEY", "public-account")
        source = self.action("discover_providers")["providers"][0]["sources"][0]["id"]
        self.assertTrue(self.action("import_providers", sources=[source])["ok"])
        self.assertEqual(read_profile_env(self.target), {"OPENROUTER_API_KEY": "public-account"})

    def test_runtime_env_reference_pool_with_matching_or_different_account(self):
        self.write_env(self.root, "FIRST_API_KEY", "fixture-key")
        for home in (self.root, self.target):
            (home / "auth.json").write_text(
                json.dumps(
                    {
                        "credential_pool": {
                            "first": [
                                {
                                    "auth_type": "api_key",
                                    "source": "env:FIRST_API_KEY",
                                    "secret_fingerprint": api.pool_fingerprint("fixture-key"),
                                }
                            ]
                        }
                    }
                )
            )
        self.write_env(self.home, "FIRST_API_KEY", "different")
        root, work = self.action("discover_providers")["providers"][0]["sources"]
        self.assertEqual(self.action("import_providers", sources=[work["id"]])["code"], "IMPORT_CONFLICT")
        self.assertTrue(self.action("import_providers", sources=[root["id"]])["ok"])

    def test_legacy_custom_key_slot_writes_new_destination(self):
        slot = "HERMES_CUSTOM_GAME_HOST_API_KEY"
        self.write_env(self.home, slot, "fixture-key")
        cfg = {"providers": {"game-host": {"base_url": "https://game.example", "key_env": slot}}}
        (self.home / "config.yaml").write_text(json.dumps(cfg))
        (row,) = self.action("discover_providers")["providers"]
        self.assertTrue(self.action("import_providers", sources=[row["sources"][0]["id"]])["ok"])
        self.assertNotIn(slot, read_profile_env(self.target))

    def test_browser_result_after_studio_replacement_is_discarded(self):
        self.registry["openrouter"] = SimpleNamespace(
            name="OpenRouter",
            id="openrouter",
            auth_type="api_key",
            api_key_env_vars=("OPENROUTER_API_KEY",),
            base_url_env_var="OPENROUTER_BASE_URL",
            inference_base_url="https://openrouter.ai/api/v1",
        )
        (self.home / "auth.json").write_text(json.dumps({"providers": {"openrouter": {"access_token": "login"}}}))
        choice = self.action("discover_providers")["providers"][0]["sources"][0]["id"]

        def sign_in(_provider):
            self.target.rename(self.target.with_name("previous-studio"))
            self.target.mkdir()
            return "new-browser-key"

        with mock.patch("backend.setup.providers.provider_signin.login", side_effect=sign_in):
            self.assertEqual(
                self.action("provider_sign_in", sources=[choice], source=choice)["code"], "PROVIDERS_CHANGED"
            )
        self.assertEqual(list(self.target.iterdir()), [])

    def test_dormant_route_and_stale_environment_do_not_override_pool(self):
        definition = self.registry["first"]
        definition.base_url_env_var = "FIRST_BASE_URL"
        definition.inference_base_url = "https://first.example"
        self.write_env(self.home, "FIRST_API_KEY", "old-env")
        (self.home / "config.yaml").write_text(
            json.dumps(
                {
                    "model": {"provider": "first", "key_env": "FIRST_API_KEY"},
                    "providers": {"first": {"base_url": "https://unused.example", "key_env": "FIRST_API_KEY"}},
                }
            )
        )
        (self.home / "auth.json").write_text(
            json.dumps(
                {
                    "credential_pool": {
                        "first": [
                            {
                                "auth_type": "api_key",
                                "access_token": "current-pool",
                                "base_url": "https://selected.example",
                            }
                        ]
                    }
                }
            )
        )
        source = self.action("discover_providers")["providers"][0]["sources"][0]["id"]
        self.assertTrue(self.action("import_providers", sources=[source])["ok"])
        self.assertEqual(
            read_profile_env(self.target),
            {"FIRST_API_KEY": "current-pool", "FIRST_BASE_URL": "https://selected.example"},
        )

    def test_model_revision_is_private_to_this_studio_session(self):
        from backend.setup.providers.provider_inventory import digest

        model = {"provider": "first", "default": "game", "api_key": "fixture-inline"}
        api.write_profile_config_key(self.target, "model", model)
        view = self.action("discover_providers")
        self.assertNotEqual(view["model_revision"], digest(model))
        self.assertNotIn(store.read()["provider_salt"], json.dumps(view))
        self.assertNotIn("fixture-inline", store.record_path().read_text())

    def test_unbound_manual_account_uses_registry_endpoint(self):
        definition = self.registry["first"]
        definition.base_url_env_var = "FIRST_BASE_URL"
        definition.inference_base_url = "https://native.example"
        self.write_env(self.home, "FIRST_BASE_URL", "https://relay.example")
        self.write_env(self.home, "FIRST_API_KEY", "relay-key")
        (self.home / "auth.json").write_text(
            json.dumps(
                {
                    "credential_pool": {
                        "first": [{"auth_type": "api_key", "access_token": "manual-key", "source": "manual"}]
                    }
                }
            )
        )
        source = self.action("discover_providers")["providers"][0]["sources"][0]["id"]
        self.assertTrue(self.action("import_providers", sources=[source])["ok"])
        self.assertEqual(read_profile_env(self.target), {"FIRST_API_KEY": "manual-key"})

    def test_openrouter_mirror_bypasses_saved_public_pool(self):
        self.registry["openrouter"] = SimpleNamespace(
            name="OpenRouter",
            id="openrouter",
            auth_type="api_key",
            api_key_env_vars=("OPENROUTER_API_KEY",),
            base_url_env_var="OPENROUTER_BASE_URL",
            inference_base_url="https://openrouter.ai/api/v1",
        )
        self.write_env(self.home, "OPENROUTER_BASE_URL", "https://mirror.example")
        self.write_env(self.home, "OPENROUTER_API_KEY", "mirror-key")
        for home in (self.home, self.target):
            (home / "auth.json").write_text(
                json.dumps(
                    {
                        "credential_pool": {
                            "openrouter": [{"auth_type": "api_key", "access_token": "old-public", "source": "manual"}]
                        }
                    }
                )
            )
        source = self.action("discover_providers")["providers"][0]["sources"][0]["id"]
        self.assertTrue(self.action("import_providers", sources=[source])["ok"])
        self.assertEqual(read_profile_env(self.target), read_profile_env(self.home))

    def test_seeded_claude_setup_token_preserves_token_slot(self):
        slot = "CLAUDE_CODE_OAUTH_TOKEN"
        self.registry["anthropic"] = SimpleNamespace(
            name="Claude",
            id="anthropic",
            auth_type="api_key",
            api_key_env_vars=("ANTHROPIC_API_KEY", slot),
            base_url_env_var="ANTHROPIC_BASE_URL",
            inference_base_url="https://api.anthropic.com",
        )
        self.write_env(self.home, slot, "profile-token")
        (self.home / "auth.json").write_text(
            json.dumps(
                {
                    "credential_pool": {
                        "anthropic": [
                            {
                                "auth_type": "oauth",
                                "source": "env:" + slot,
                                "secret_fingerprint": api.pool_fingerprint("profile-token"),
                            }
                        ]
                    }
                }
            )
        )
        source = self.action("discover_providers")["providers"][0]["sources"][0]
        self.assertEqual(source["kind"], "token")
        self.assertTrue(self.action("import_providers", sources=[source["id"]])["ok"])
        self.assertEqual(read_profile_env(self.target), {slot: "profile-token"})

    def test_numbered_pool_accounts_require_source_selection(self):
        self.write_env(self.home, "FIRST_API_KEY", "account-first")
        self.write_env(self.home, "FIRST_API_KEY_2", "account-second")
        (self.home / "auth.json").write_text(
            json.dumps(
                {
                    "credential_pool": {
                        "first": [
                            {"auth_type": "api_key", "source": "env:" + slot}
                            for slot in ("FIRST_API_KEY", "FIRST_API_KEY_2")
                        ]
                    }
                }
            )
        )
        source = self.action("discover_providers")["providers"][0]["sources"][0]
        self.assertEqual(source["kind"], "unavailable")
        self.assertEqual(self.action("import_providers", sources=[source["id"]])["code"], "CONNECTION_UNAVAILABLE")

    def test_api_url_alias_uses_the_owning_account(self):
        definition = self.registry["first"]
        definition.base_url_env_var = "FIRST_BASE_URL"
        definition.inference_base_url = "https://native.example"
        self.write_env(self.home, "FIRST_API_KEY", "native-account")
        (self.home / "config.yaml").write_text(
            json.dumps(
                {
                    "model": {"provider": "first", "base_url": "https://relay.example"},
                    "providers": {"relay": {"api": "https://relay.example/", "api_key": "relay-account"}},
                }
            )
        )
        rows = self.action("discover_providers")["providers"]
        row = next(r for r in rows if r["provider"] == "first")
        self.assertTrue(self.action("import_providers", sources=[row["sources"][0]["id"]])["ok"])
        self.assertEqual(
            read_profile_env(self.target), {"FIRST_API_KEY": "relay-account", "FIRST_BASE_URL": "https://relay.example"}
        )
