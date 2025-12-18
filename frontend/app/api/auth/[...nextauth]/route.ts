import { authOptions } from "@/lib/auth";
import NextAuth from "next-auth";

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }

// frontend/app/api/auth/[...nextauth]/route.ts