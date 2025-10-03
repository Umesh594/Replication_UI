import { apiFetch } from '@/lib/api';

export interface SessionUser { sub: string; email: string; name?: string }

export async function signUp(email: string, name: string, password: string) {
  return apiFetch('/api/auth/sign-up', { method: 'POST', json: { email, name, password } });
}

export async function signIn(email: string, password: string) {
  return apiFetch('/api/auth/sign-in', { method: 'POST', json: { email, password } });
}

export async function signOut() {
  return apiFetch('/api/auth/sign-out', { method: 'POST' });
}

export async function getSession(): Promise<{ user: SessionUser | null }> {
  return apiFetch('/api/auth/session', { method: 'GET' });
}
