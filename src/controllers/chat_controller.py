from typing import Dict, Any

from strategies.nltk_preprocessor import NLTKPreprocessor
from strategies.rule_faq import RuleFAQStrategy
from strategies.chatterbot_adapter import ChatterBotStrategy
from strategies.rasa_adapter import RasaStrategy


class ChatController:
    def __init__(self,
                 preprocessor: NLTKPreprocessor,
                 faq_strategy: RuleFAQStrategy,
                 chatter_strategy: ChatterBotStrategy,
                 rasa_strategy: RasaStrategy,
                 rasa_confidence_threshold: float = 0.6):
        self.preprocessor = preprocessor
        self.faq = faq_strategy
        self.chatter = chatter_strategy
        self.rasa = rasa_strategy
        self.rasa_confidence_threshold = rasa_confidence_threshold

    def route(self, text: str) -> Dict[str, Any]:
        # Stage 1: Preprocessing (always)
        proc = self.preprocessor.process(text)

        # Stage 2: Rule-based FAQ (fast path)
        faq = self.faq.match(proc['normalized'])
        if faq is not None:
            return {"source": "rule_faq", "response": faq}

        # Stage 3: Ask Rasa for intent (complex intents)
        try:
            rasa_result = self.rasa.parse(text)
            intent = rasa_result.get("intent", {})
            confidence = intent.get("confidence", 0.0)
            if confidence >= self.rasa_confidence_threshold:
                return {"source": "rasa", "response": rasa_result}
        except Exception:
            # If Rasa unavailable, continue to fallback
            pass

        # Stage 4: Small-talk / chitchat via ChatterBot
        chatter_reply = self.chatter.get_response(text)
        if chatter_reply:
            return {"source": "chatterbot", "response": chatter_reply}

        # Final fallback
        return {"source": "fallback", "response": "Sorry, I didn't understand that."}
