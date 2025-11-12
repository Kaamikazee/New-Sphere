// web/lib/socket.js
import { io } from "socket.io-client";

let socket;

/**
 * Call this after user is logged in.
 * It requests a socket token from Next.js, then connects to backend socket.
 */
export async function initSocket() {
  if (socket && socket.connected) return socket;

  // fetch short-lived token from Next.js API route
  const r = await fetch("/api/socket-token");
  if (!r.ok) throw new Error("Failed to get socket token");
  const { token } = await r.json();

  socket = io(process.env.NEXT_PUBLIC_SOCKET_BACKEND_URL || "https://api.yourdomain.com", {
    auth: { token },
    transports: ["websocket"],
    withCredentials: true,
  });

  return socket;
}

export function getSocket() {
  return socket;
}
