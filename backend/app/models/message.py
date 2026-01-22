from pydantic import BaseModel
from typing import Literal

Role = Literal["system", "user", "assistant"]

class Message(BaseModel):
    role: Role
    content: str
