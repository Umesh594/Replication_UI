import { apiFetch } from "@/lib/api";
import type { User } from "@/stores/useAppStore";

interface AuthResponse {
  user: User | null;
}

export async function signIn(email: string, password: string): Promise<User> {
  const data = await apiFetch<AuthResponse>("/api/auth/sign-in", {
    method: "POST",
    json: { email, password },
  });
  if (!data.user) throw new Error("Login failed");
  return data.user;
}

export async function signUp(name: string, email: string, password: string): Promise<User> {
  const data = await apiFetch<AuthResponse>("/api/auth/sign-up", {
    method: "POST",
    json: { name, email, password },
  });
  if (!data.user) throw new Error("Registration failed");
  return data.user;
}

export async function signOut(): Promise<void> {
  await apiFetch("/api/auth/sign-out", { method: "POST" });
}

export async function getSession(): Promise<User | null> {
  const data = await apiFetch<{ user: User | null }>("/api/auth/session", {
    method: "GET",
  });
  return data.user ?? null;
}
