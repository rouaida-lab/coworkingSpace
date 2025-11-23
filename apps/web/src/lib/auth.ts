// src/lib/auth.ts
import { AuthUser, JwtPayload } from "@/app/types/auth";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

export function verifyJwt(token: string | undefined): AuthUser | null {
  if (!token) return null;

  try {
    const payload = jwt.verify(token, JWT_SECRET, {
    }) as JwtPayload;

    if (!payload.email) return null;

    return {
      sub: payload.sub,
      email: payload.email,
      name: payload.name,
      userType: payload.userType,
    };
  } catch (err) {
    console.error("Invalid JWT:", err);
    return null;
  }
}