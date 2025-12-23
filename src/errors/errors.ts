export class AuthError extends Error {
  constructor(public code: number, message: string) {
    super(message);
  }
}

export const AUTH_ERROR = {
  UNAUTHORIZED: new AuthError(40101, "Unauthorized"),
  TOKEN_EXPIRED: new AuthError(40102, "Token expired"),
  TOKEN_REVOKED: new AuthError(40103, "Token revoked"),
  FORBIDDEN: new AuthError(40301, "Forbidden"),
};
