from typing import Dict


class RasaStrategy:
    def __init__(self, rasa_url: str = "http://localhost:5005"):
        self.rasa_url = rasa_url.rstrip('/')
        try:
            import requests
            self.requests = requests
            self._use_requests = True
        except Exception:
            self._use_requests = False

    def name(self):
        return "rasa"

    def parse(self, text: str) -> Dict:
        # If requests is available, try real Rasa, otherwise return dummy low-confidence
        if self._use_requests:
            try:
                url = f"{self.rasa_url}/model/parse"
                resp = self.requests.post(url, json={"text": text}, timeout=5.0)
                resp.raise_for_status()
                return resp.json()
            except Exception:
                return {"intent": {"name": "none", "confidence": 0.0}, "text": text}
        return {"intent": {"name": "none", "confidence": 0.0}, "text": text}
