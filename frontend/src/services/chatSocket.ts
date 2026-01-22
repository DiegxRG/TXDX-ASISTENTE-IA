let socket: WebSocket | null = null;

type Handlers = {
  onSession?: (sessionId: string) => void;
  onToken: (token: string) => void;
  onDone: () => void;
  onError: (error: string) => void;
};

export function connectSocket({
  onSession,
  onToken,
  onDone,
  onError,
}: Handlers) {
  if (socket) return;

  socket = new WebSocket('ws://192.168.1.3:8000/chat/ws');

  socket.onmessage = e => {
    try {
      const data = JSON.parse(e.data);

      switch (data.type) {
        case 'session':
          onSession?.(data.session_id);
          break;

        case 'token':
          onToken(data.content);
          break;

        case 'done':
          onDone();
          break;

        case 'error':
          onError(data.message);
          break;
      }
    } catch {
      onError('Mensaje WS inválido');
    }
  };

  socket.onerror = () => {
    onError('Error WebSocket');
  };

  socket.onclose = () => {
    socket = null;
  };
}

export function sendMessageWS(message: string) {
  if (!socket || socket.readyState !== WebSocket.OPEN) return;

  socket.send(
    JSON.stringify({
      message,
    })
  );
}

export function closeSocket() {
  socket?.close();
  socket = null;
}
