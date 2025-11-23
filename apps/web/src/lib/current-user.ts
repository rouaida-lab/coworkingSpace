// src/lib/current-user.ts
import { cookies } from "next/headers";
import { verifyJwt } from "./auth";
import { AuthUser } from "@/app/types/auth";


export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("jwt")?.value;
  return verifyJwt(token);
}