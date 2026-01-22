// src/services/chatApi.ts

type StreamCallbacks = {
  onToken: (token: string) => void;
  onDone: () => void;
  onError: (error: string) => void;
};

const API_URL = 'http://192.168.1.3:8000/chat/stream';

export function streamChat(
  sessionId: string,
  message: string,
  callbacks: StreamCallbacks
) {
  const controller = new AbortController();
  const { signal } = controller;

  let finished = false; // 🔑 evita loops infinitos

  fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'text/event-stream',
    },
    body: JSON.stringify({
      session_id: sessionId,
      message,
    }),
    signal,
  })
    .then(async response => {
      if (!response.ok) {
        throw new Error(`Error del servidor (${response.status})`);
      }

      // 🚨 RN / Expo puede no soportar streaming real
      if (!response.body) {
        callbacks.onError('Streaming no soportado en este entorno');
        callbacks.onDone();
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (!finished) {
        const { value, done } = await reader.read();

        // 🔴 Si el stream se cerró, salimos
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const event of events) {
          if (!event.startsWith('data:')) continue;

          const data = event.slice(5).trim(); // quita "data:"

          if (data === '[DONE]') {
            finished = true;
            callbacks.onDone();
            controller.abort(); // 🔥 cierre forzado
            return;
          }

          if (data.startsWith('__ERROR__')) {
            finished = true;
            callbacks.onError(data);
            controller.abort();
            return;
          }

          callbacks.onToken(data);
        }
      }
    })
    .catch(err => {
      if (err.name !== 'AbortError') {
        callbacks.onError(err.message || 'Error desconocido');
      }
    });

  // 🛑 STOP manual
  return () => {
    finished = true;
    controller.abort();
  };
}
