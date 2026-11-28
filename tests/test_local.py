import importlib.util
import pathlib
import unittest
from unittest.mock import patch
import json
import io

spec = importlib.util.spec_from_file_location("pv", pathlib.Path(__file__).resolve().parents[1] / "AI_PHARMACOVIGILENCE_CHATBOT.py")
pv = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pv)

class LocalTests(unittest.TestCase):
    @patch.object(pv, "urlopen")
    def test_emergency_bypasses_model(self, call):
        self.assertIn("emergency", pv.answer_question("difficulty breathing"))
        call.assert_not_called()

    @patch.object(pv, "urlopen")
    def test_personal_medication_bypasses_model(self, call):
        self.assertIn("clinician", pv.answer_question("Should I stop my medication?"))
        call.assert_not_called()

    @patch.object(pv, "urlopen")
    def test_education_uses_ollama(self, call):
        call.return_value.__enter__.return_value = io.BytesIO(json.dumps({"message":{"content":"A general concept."}}).encode())
        self.assertIn("Unverified AI", pv.answer_question("What is pharmacovigilance?"))
        request = call.call_args.args[0]
        self.assertEqual(request.full_url, "http://127.0.0.1:11434/api/chat")
        self.assertFalse(json.loads(request.data)["stream"])

if __name__ == "__main__":
    unittest.main()
