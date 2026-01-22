from dotenv import load_dotenv
import os

# 🔥 CARGAR VARIABLES DE ENTORNO (OBLIGATORIO)
load_dotenv(dotenv_path=".env", override=True)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.chat_ws import router as ws_router
from app.services.session import session_store

# ===============================
# APP
# ===============================
app = FastAPI(
    title="TxDxSecure AI Backend",
    version="1.0.0"
)

# ===============================
# CORS (CRÍTICO para Expo / Web)
# ===============================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8081",
        "http://localhost:19006",
        "http://192.168.1.3:8081",  # Expo en red local
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===============================
# SESSION ENDPOINTS
# ===============================
@app.post("/session")
def create_session():
    return {"session_id": session_store.create_session()}

@app.delete("/session/{session_id}")
def delete_session(session_id: str):
    session_store.delete_session(session_id)
    return {"ok": True}

# ===============================
# ROUTES
# ===============================
app.include_router(ws_router)     # ✅ WebSocket (streaming real)
