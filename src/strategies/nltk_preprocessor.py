import re
from typing import Dict


class NLTKPreprocessor:
    """Light wrapper for NLTK-based preprocessing with a local fallback.

    This will try to import and use NLTK if available; otherwise it will
    fall back to a minimal normalization/tokenization implementation so the
    example remains runnable without installing heavy dependencies.
    """

    def __init__(self):
        try:
            import nltk
            from nltk.corpus import stopwords
            # Ensure minimal data is present; if not, attempts to download.
            try:
                nltk.data.find('tokenizers/punkt')
            except LookupError:
                nltk.download('punkt')
            try:
                nltk.data.find('corpora/stopwords')
            except LookupError:
                nltk.download('stopwords')
            self._use_nltk = True
            self.nltk = nltk
            self.stopwords = set(stopwords.words('english'))
        except Exception:
            # Fallback
            self._use_nltk = False
            self.stopwords = set(['the', 'is', 'at', 'which', 'on', 'a', 'an'])

    def normalize(self, text: str) -> str:
        text = text.lower()
        text = re.sub(r'[^a-z0-9\s]', ' ', text)
        text = re.sub(r'\s+', ' ', text).strip()
        return text

    def tokenize(self, text: str):
        if self._use_nltk:
            return self.nltk.word_tokenize(text)
        return text.split()

    def remove_stopwords(self, tokens):
        return [t for t in tokens if t not in self.stopwords]

    def process(self, text: str) -> Dict:
        normalized = self.normalize(text)
        tokens = self.tokenize(normalized)
        filtered = self.remove_stopwords(tokens)
        return {"original": text, "normalized": normalized, "tokens": tokens, "filtered": filtered}
