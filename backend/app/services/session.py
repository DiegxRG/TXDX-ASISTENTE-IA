import uuid
import threading
from typing import Dict, List
from app.models.message import Message

class SessionStore:
    def __init__(self):
        self.sessions: Dict[str, List[Message]] = {}
        self.cancel_events: Dict[str, threading.Event | None] = {}
        self.lock = threading.Lock()

    def create_session(self) -> str:
        session_id = str(uuid.uuid4())
        with self.lock:
            self.sessions[session_id] = [
                Message(role="system", content="Eres un asistente útil y profesional.")
            ]
            self.cancel_events[session_id] = None
        return session_id

    def get_messages(self, session_id: str) -> List[Message]:
        with self.lock:
            return self.sessions.get(session_id, [])

    def append_message(self, session_id: str, message: Message):
        with self.lock:
            if session_id not in self.sessions:
                return
            self.sessions[session_id].append(message)

    def set_new_stream(self, session_id: str) -> threading.Event:
        with self.lock:
            self.cancel_active_stream(session_id)
            event = threading.Event()
            self.cancel_events[session_id] = event
            return event

    def cancel_active_stream(self, session_id: str):
        event = self.cancel_events.get(session_id)
        if event:
            event.set()

    def clear_stream(self, session_id: str):
        with self.lock:
            self.cancel_events[session_id] = None

    def delete_session(self, session_id: str):
        with self.lock:
            self.sessions.pop(session_id, None)
            self.cancel_events.pop(session_id, None)

session_store = SessionStore()
