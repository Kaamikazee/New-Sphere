// pages/api/socket-token.js
import jwt from "jsonwebtoken";
import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth/[...nextauth]"; // adjust path to your auth file

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);
  if (!session || !session.user) return res.status(401).json({ error: "Not authenticated" });

  // Minimal payload: id and email (add name if needed)
  const payload = { id: session.user.id, email: session.user.email, name: session.user.name };

  const token = jwt.sign(payload, process.env.SOCKET_JWT_SECRET, { expiresIn: "15m" });
  res.json({ token });
}
// pages/api/socket-token.js