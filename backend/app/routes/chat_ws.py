from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from queue import Queue
from threading import Thread

from app.services.session import session_store
from app.services.llm import stream_response
from app.models.message import Message

router = APIRouter()

@router.websocket("/chat/ws")
async def chat_ws(websocket: WebSocket):
    await websocket.accept()

    # 🔥 backend crea y controla la sesión
    session_id = session_store.create_session()
    websocket.state.session_id = session_id

    # 🔹 enviar session_id al frontend
    await websocket.send_json({
        "type": "session",
        "session_id": session_id
    })

    try:
        while True:
            data = await websocket.receive_json()
            text = data.get("message")

            if not text or not text.strip():
                await websocket.send_json({
                    "type": "error",
                    "message": "Mensaje vacío"
                })
                continue

            # 🔥 cancela stream anterior (si existe)
            cancel_event = session_store.set_new_stream(session_id)

            session_store.append_message(
                session_id,
                Message(role="user", content=text)
            )

            queue: Queue = Queue()

            def run_llm():
                stream_response(
                    session_store.get_messages(session_id),
                    queue,
                    cancel_event
                )

            Thread(target=run_llm, daemon=True).start()

            assistant_content = ""

            # 🔥 STREAM REAL
            while True:
                item = queue.get()

                # 🔴 FIN REAL DEL MODELO
                if item is None:
                    break

                # 🔴 cancelado, no romper stream (evita cortes)
                if cancel_event.is_set():
                    continue

                assistant_content += item

                await websocket.send_json({
                    "type": "token",
                    "content": item
                })

            # 🔹 guardar respuesta completa
            if assistant_content.strip():
                session_store.append_message(
                    session_id,
                    Message(role="assistant", content=assistant_content)
                )

            session_store.clear_stream(session_id)

            # 🔹 avisar FIN (solo cuando TODO terminó)
            await websocket.send_json({
                "type": "done"
            })

    except WebSocketDisconnect:
        session_store.cancel_active_stream(session_id)
        session_store.delete_session(session_id)
