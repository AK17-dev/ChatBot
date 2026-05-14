from typing import Optional, List


class ChatterBotStrategy:
    """Adapter that uses ChatterBot if available, otherwise a tiny in-repo fallback.

    The fallback is a very small rule-based responder trained from a provided
    corpus (list of conversations) so the example runs without installing
    the full `chatterbot` package.
    """

    def __init__(self, name: str = "local_chatterbot", corpus: List[List[str]] = None):
        self._use_chatterbot = False
        try:
            from chatterbot import ChatBot
            from chatterbot.trainers import ListTrainer
            self.bot = ChatBot(name, read_only=True)
            if corpus:
                trainer = ListTrainer(self.bot)
                for conv in corpus:
                    trainer.train(conv)
            self._use_chatterbot = True
        except Exception:
            # Build a tiny fallback reply map from corpus
            self.reply_map = {}
            if corpus:
                for conv in corpus:
                    for i in range(len(conv) - 1):
                        key = conv[i].lower()
                        self.reply_map[key] = conv[i + 1]

    def name(self):
        return "chatterbot"

    def get_response(self, text: str) -> Optional[str]:
        if self._use_chatterbot:
            try:
                return str(self.bot.get_response(text))
            except Exception:
                return None
        # fallback lookup
        return self.reply_map.get(text.lower())
