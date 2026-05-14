from typing import Any


class ResponseStrategy:
    def name(self) -> str:
        raise NotImplementedError()

    def handle(self, text: str) -> Any:
        raise NotImplementedError()
