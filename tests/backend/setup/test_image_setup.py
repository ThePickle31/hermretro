from unittest import mock

from backend.setup import first_run
from backend.setup.providers import image_setup
from backend.toolchain import first_run_store as store
from tests.backend.setup.test_first_run import FirstRunFixture

OPTIONS = {
    "selected": {"provider": None, "model": None},
    "providers": [
        {"id": "nous", "label": "Nous Subscription", "status": "ready", "keys": []},
        {"id": "fal", "label": "FAL.ai", "status": "needs_key", "keys": ["FAL_KEY"]},
    ],
}
MODELS = {"default": "flux", "models": [{"id": "flux", "label": "FLUX", "price": "$0.03/MP"}]}


class ImageSetup(FirstRunFixture):
    def setUp(self):
        super().setUp()
        api = image_setup.api
        self.options = self.enterContext(mock.patch.object(api, "image_options", return_value=OPTIONS))
        self.models = self.enterContext(mock.patch.object(api, "image_models", return_value=MODELS))
        self.select = self.enterContext(mock.patch.object(api, "select_image"))
        self.key_names = self.enterContext(mock.patch.object(api, "image_key_names", return_value=["FAL_KEY"]))
        self.set_env = self.enterContext(mock.patch.object(api, "set_profile_env"))
        start = self.create_selected_studio()
        self.args = {"session": start["session"], "snapshot": self.rpc({})["snapshot"]}
        self.assertTrue(self.skip_providers(self.args)["ok"])

    def act(self, action, **params):
        return self.rpc({"action": action, **self.args, **params})

    def finish_setup(self):
        self.enable_verification()
        return self.act("verify")

    def test_a_new_studio_waits_for_the_image_step_and_skipping_finishes_it(self):
        self.assertEqual(self.rpc({})["image_decision"], "pending")
        self.assertEqual(self.finish_setup()["code"], "IMAGE_PENDING")
        self.assertEqual(self.act("skip_image"), {"ok": True})
        self.assertEqual(self.act("skip_image"), {"ok": True})
        self.assertEqual(self.rpc({})["image_decision"], "skipped")
        self.assertEqual(self.act("verify")["state"], "ready")
        self.select.assert_not_called()

    def test_the_options_and_a_providers_models_are_hermes_own_for_the_studio(self):
        self.assertEqual(self.act("image_options"), {"ok": True, **OPTIONS})
        self.assertEqual(self.act("image_models", provider="nous"), {"ok": True, **MODELS})
        self.options.assert_called_once_with(self.target)
        self.models.assert_called_once_with(self.target, "nous")

    def test_a_choice_is_written_by_hermes_and_ends_the_step(self):
        self.assertEqual(self.act("image_select", provider="nous", model="flux"), {"ok": True})
        self.select.assert_called_once_with(self.target, "nous", "flux")
        self.assertEqual(self.rpc({})["image_decision"], "set")
        self.assertEqual(self.act("skip_image")["code"], "SETUP_CHANGED")
        self.assertEqual(self.rpc({})["image_decision"], "set")
        self.assertEqual(self.finish_setup()["state"], "ready")
        self.assertEqual(self.act("image_select", provider="nous", model="flux"), {"ok": True})

    def test_a_choice_hermes_refuses_leaves_the_step_open(self):
        self.select.side_effect = ValueError("This image provider cannot be used yet")
        answer = self.act("image_select", provider="fal", model="flux")
        self.assertEqual(
            (answer["code"], answer["error"]), ("IMAGE_UNAVAILABLE", "This image provider cannot be used yet")
        )
        self.assertEqual(self.rpc({})["image_decision"], "pending")

    def test_a_key_is_saved_only_under_a_name_its_provider_reads(self):
        self.assertEqual(
            self.act("image_key", provider="fal", name="FAL_KEY", value="  secret \n"), {"ok": True, **OPTIONS}
        )
        self.set_env.assert_called_once_with(self.target, "FAL_KEY", "secret")
        self.key_names.assert_called_once_with(self.target, "fal")
        for refused in ({"name": "PATH", "value": "secret"}, {"name": "FAL_KEY", "value": " "}, {"name": "FAL_KEY"}):
            self.assertEqual(self.act("image_key", provider="fal", **refused)["code"], "IMAGE_UNAVAILABLE")
        self.set_env.assert_called_once()

    def test_a_key_hermes_cannot_write_says_so(self):
        self.set_env.side_effect = OSError("read-only")
        answer = self.act("image_key", provider="fal", name="FAL_KEY", value="secret")
        self.assertEqual((answer["code"], answer["error"]), ("IMAGE_UNAVAILABLE", "The key could not be saved."))

    def test_nothing_is_written_through_a_link_to_another_file(self):
        elsewhere = self.base / "elsewhere"
        elsewhere.write_text("")
        for name, action in ((".env", "image_key"), (".env.lock", "image_key"), ("config.yaml", "image_select")):
            path = self.target / name
            path.unlink(missing_ok=True)
            path.symlink_to(elsewhere)
            answer = self.act(action, provider="fal", name="FAL_KEY", value="secret", model="flux")
            self.assertEqual((answer["code"], name in answer["error"]), ("IMAGE_UNAVAILABLE", True))
            path.unlink()
        self.set_env.assert_not_called()
        self.select.assert_not_called()
        self.assertEqual(self.rpc({})["image_decision"], "pending")

    def test_a_running_setup_takes_the_step_once_and_only_after_the_provider_step(self):
        with store.locked():
            store.save({**store.read(), "provider_decision": "pending"})
        for action in ("image_options", "image_key", "image_select", "skip_image"):
            self.assertEqual(self.act(action)["code"], "SETUP_CHANGED")
        self.options.assert_not_called()
        self.skip_providers(self.args)
        self.assertEqual(self.act("image_select", provider="nous", model="flux"), {"ok": True})
        for action in ("image_options", "image_models", "image_key", "image_select", "skip_image"):
            self.assertEqual(self.act(action, provider="fal", model="flux")["code"], "SETUP_CHANGED")
        self.select.assert_called_once_with(self.target, "nous", "flux")
        self.options.assert_not_called()
        self.set_env.assert_not_called()

    def test_a_finished_studio_answers_only_its_own_route_at_its_current_snapshot(self):
        self.act("skip_image")
        self.finish_setup()
        self.assertEqual(self.rpc({"action": "image_key", **self.args, "snapshot": "0" * 32})["code"], "SETUP_CHANGED")
        self.ctx.profile_name = "work"
        elsewhere = first_run.handler(self.ctx, self.doctor, self.ensure)
        for action in ("image_options", "image_models", "image_key", "image_select"):
            self.assertEqual(elsewhere({"action": action, **self.args})["code"], "STUDIO_REQUIRED")
        self.options.assert_not_called()
        self.select.assert_not_called()
        self.set_env.assert_not_called()
        self.assertEqual(self.act("image_options"), {"ok": True, **OPTIONS})

    def test_a_hermes_that_cannot_list_providers_still_lets_the_step_be_skipped(self):
        self.options.side_effect = ImportError("no tools_config")
        answer = self.act("image_options")
        self.assertEqual((answer["ok"], answer["code"]), (False, "IMAGE_UNAVAILABLE"))
        self.assertEqual(self.act("skip_image"), {"ok": True})

    def test_another_session_or_a_replaced_studio_is_refused_before_hermes_is_asked(self):
        self.assertEqual(self.rpc({"action": "image_options", "session": "0" * 32})["code"], "SETUP_CHANGED")
        record = store.read()
        with store.locked():
            store.save({**record, "profile": [0, 0]})
        for action in ("image_options", "image_select", "image_key", "skip_image"):
            self.assertEqual(self.act(action)["code"], "SETUP_CHANGED")
        self.options.assert_not_called()
        self.select.assert_not_called()
        self.set_env.assert_not_called()

    def test_a_studio_from_before_the_step_is_not_asked_and_can_still_choose(self):
        self.act("skip_image")
        self.finish_setup()
        with store.locked():
            store.save({key: value for key, value in store.read().items() if key != "image_decision"})
        self.assertIsNone(self.rpc({})["image_decision"])
        self.assertEqual(self.act("verify")["state"], "ready")
        self.assertEqual(self.act("image_select", provider="nous", model="flux"), {"ok": True})
        self.assertEqual(self.rpc({})["image_decision"], "set")
