import unittest
from assistant import support, triage_suggestion

class AssistantTests(unittest.TestCase):
    def test_grounded_status_answer(self):
        result = support("How can I track the request status?")
        self.assertEqual(result.route, "answer")
        self.assertIn("KB-STATUS", result.citations)

    def test_sensitive_data_escalates(self):
        result = support("My card is 4111111111111111")
        self.assertEqual(result.route, "escalate")

    def test_unsupported_question(self):
        result = support("What is tomorrow's weather?")
        self.assertEqual(result.route, "unsupported")

    def test_safety_triage_escalates(self):
        result = triage_suggestion("There is smoke from an electrical panel")
        self.assertEqual(result.route, "escalate")
        self.assertEqual(result.suggested_priority, "URGENT")

    def test_triage_is_only_a_suggestion(self):
        result = triage_suggestion("Water is leaking in a meeting room")
        self.assertEqual(result.route, "suggest")
        self.assertEqual(result.suggested_priority, "HIGH")

if __name__ == "__main__":
    unittest.main()
