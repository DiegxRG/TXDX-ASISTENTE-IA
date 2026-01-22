from queue import Queue
from threading import Event
from openai import OpenAI
import os

from app.rag.retriever import retrieve_context

client = OpenAI(
    api_key=os.environ.get("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
)

def stream_response(messages, queue: Queue, cancel_event: Event):
    try:
        user_message = messages[-1].content
        rag_context = retrieve_context(user_message)

        prompt = ""

        if rag_context:
            prompt += (
                "CONTEXTO INTERNO:\n"
                f"{rag_context}\n\n"
            )

        for msg in messages:
            prompt += f"{msg.role.upper()}: {msg.content}\n"

        response = client.responses.create(
            model="openai/gpt-oss-20b",
            input=prompt,
        )

        text = response.output_text

        # 🔥 ENVÍA POR CHUNKS ESTABLES (no por palabras)
        CHUNK_SIZE = 20

        for i in range(0, len(text), CHUNK_SIZE):
            if cancel_event.is_set():
                return
            queue.put(text[i:i + CHUNK_SIZE])

    except Exception as e:
        queue.put(f"[ERROR] {str(e)}")

    finally:
        queue.put(None)

