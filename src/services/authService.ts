import type { LoginResult } from '../types/auth';

const DEMO_USERNAME = 'librarian';
const DEMO_PASSWORD = 'library123';
const TOKEN_LIFETIME_MS = 10 * 60 * 1000; 

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export async function login(username: string, password: string): Promise<LoginResult> {
  await wait(600);

  if (username !== DEMO_USERNAME || password !== DEMO_PASSWORD) {
    throw new Error('Incorrect username or password.');
  }

  return {
    token: `fake-token-${Date.now()}`,
    expiresAt: Date.now() + TOKEN_LIFETIME_MS,
    user: { username },
  };
}
