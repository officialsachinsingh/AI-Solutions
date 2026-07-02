from types import SimpleNamespace
from unittest.mock import patch

from django.test import SimpleTestCase
from django.test.utils import override_settings

from .chatbot import GEMINI_MODELS, build_local_reply, get_reply


class ChatbotFallbackTests(SimpleTestCase):
    def test_local_reply_handles_company_and_contact_form_question(self):
        kb = {
            'about': 'AI Solutions helps businesses build practical AI and software systems.',
        }

        reply = build_local_reply(
            'tell me about your company and how can i fill up contact form',
            kb,
        )

        self.assertIn('AI Solutions helps businesses', reply)
        self.assertIn('/contact', reply)
        self.assertIn('project details', reply)

    @override_settings(GEMINI_API_KEY='fake-key')
    def test_get_reply_uses_local_fallback_when_gemini_fails(self):
        class FailingModels:
            def generate_content(self, *args, **kwargs):
                raise RuntimeError('service unavailable')

        class FailingClient:
            models = FailingModels()

        kb = {
            'about': 'AI Solutions helps businesses build practical AI and software systems.',
        }

        with patch('api.chatbot.genai.Client', return_value=FailingClient()):
            reply = get_reply(
                'tell me about your company and how can i fill up contact form',
                kb,
            )

        self.assertIn('/contact', reply)
        self.assertNotIn('technical issue', reply.lower())

    @override_settings(GEMINI_API_KEY='fake-key')
    def test_get_reply_tries_next_model_after_first_failure(self):
        calls = []

        class RetryModels:
            def generate_content(self, model, *args, **kwargs):
                calls.append(model)
                if len(calls) == 1:
                    raise RuntimeError('404 model not found')
                return SimpleNamespace(text='Recovered answer')

        class RetryClient:
            models = RetryModels()

        with patch('api.chatbot.genai.Client', return_value=RetryClient()):
            reply = get_reply('what services do you offer?', {'services': []})

        self.assertEqual(reply, 'Recovered answer')
        self.assertEqual(calls[:2], [GEMINI_MODELS[0], GEMINI_MODELS[1]])
