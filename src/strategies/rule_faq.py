import json
from typing import Optional


class RuleFAQStrategy:
    def __init__(self, faq_path: str):
        with open(faq_path, 'r', encoding='utf-8') as f:
            self.faqs = json.load(f)

    def name(self):
        return "rule_faq"

    def match(self, normalized_text: str) -> Optional[str]:
        # Simple exact / contains matching, expects question_normalized keys
        for item in self.faqs:
            q = item.get("question_normalized") or item.get("question", "").lower()
            if q and (q == normalized_text or q in normalized_text):
                return item.get("answer")
        return None
