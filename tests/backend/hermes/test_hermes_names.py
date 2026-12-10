import sys
import types
import unittest
from unittest import mock

from backend.hermes import api


def decode(raw):
    return raw.decode()


def pairs(text):
    return [tuple(line.split("=", 1)) if "=" in line else (line, None) for line in text.splitlines()]


def named(text):
    return {name: value for name, value in pairs(text) if value is not None}


YAML = {"hermes_yaml": types.SimpleNamespace(safe_load=lambda raw: {"read": raw.decode()})}
OLD_HOME = {
    "agent.secret_scope": types.SimpleNamespace(_decode_env_bytes=decode, _parse_env_text=named),
    "hermes_cli.dotenv_parser": None,
}
NEW_HOME = {
    "agent.secret_scope": types.SimpleNamespace(),
    "hermes_cli.dotenv_parser": types.SimpleNamespace(decode_dotenv_bytes=decode, parse_dotenv_text=pairs),
}
NO_HOME = {"agent.secret_scope": types.SimpleNamespace(), "hermes_cli.dotenv_parser": None}
ENV = b"FIRST=one\nexport\nSECOND=two\n"


class EnvParserHomes(unittest.TestCase):
    def hermes(self, modules):
        self.enterContext(mock.patch.dict(sys.modules, {**YAML, **modules}))
        self.enterContext(mock.patch.object(api, "USED", ()))

    def test_a_hermes_with_the_parser_in_its_old_home_is_read_and_lacks_nothing(self):
        self.hermes(OLD_HOME)
        self.assertEqual(api.parse_provider_files(b"cfg", ENV), ({"read": "cfg"}, {"FIRST": "one", "SECOND": "two"}))
        self.assertEqual(api.missing(), [])

    def test_a_hermes_with_the_parser_in_its_new_home_is_read_and_lacks_nothing(self):
        self.hermes(NEW_HOME)
        self.assertEqual(api.parse_provider_files(b"cfg", ENV), ({"read": "cfg"}, {"FIRST": "one", "SECOND": "two"}))
        self.assertEqual(api.missing(), [])

    def test_a_hermes_with_the_parser_in_neither_home_lacks_the_new_names(self):
        self.hermes(NO_HOME)
        self.assertEqual(
            api.missing(),
            ["hermes_cli.dotenv_parser.decode_dotenv_bytes", "hermes_cli.dotenv_parser.parse_dotenv_text"],
        )
        with self.assertRaises(ImportError):
            api.parse_provider_files(b"cfg", ENV)

    def test_a_name_missing_from_the_plain_list_is_still_reported(self):
        self.hermes(NEW_HOME)
        with mock.patch.object(api, "USED", (("hermes_yaml", "safe_load"), ("hermes_yaml", "gone"))):
            self.assertEqual(api.missing(), ["hermes_yaml.gone"])

    def test_a_dotted_name_is_a_method_of_a_class(self):
        self.hermes(NEW_HOME)
        plugins = types.SimpleNamespace(PluginContext=type("PluginContext", (), {"set_config": print}))
        names = (("hermes_cli.plugins", "PluginContext.set_config"), ("hermes_cli.plugins", "PluginContext.gone"))
        with mock.patch.dict(sys.modules, {"hermes_cli.plugins": plugins}), mock.patch.object(api, "USED", names):
            self.assertEqual(api.missing(), ["hermes_cli.plugins.PluginContext.gone"])
