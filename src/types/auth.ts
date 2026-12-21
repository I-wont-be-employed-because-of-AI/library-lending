export interface AuthUser {
  username: string;
}

export interface LoginResult {
  token: string;
  expiresAt: number; // time (in milliseconds) when the token stops working
  user: AuthUser;
}
