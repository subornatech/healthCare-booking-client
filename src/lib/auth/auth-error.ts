/** Error thrown by the authentication service so UI code can handle it uniformly. */
export class AuthError extends Error {
  readonly status?: number;
  readonly code?: string;

  constructor(
    message: string,
    options?: { status?: number; code?: string; cause?: unknown },
  ) {
    super(message, { cause: options?.cause });
    this.name = "AuthError";
    this.status = options?.status;
    this.code = options?.code;
  }
}

export function isAuthError(error: unknown): error is AuthError {
  return error instanceof AuthError;
}

/** Extract a readable message from a Better Auth client error payload. */
export function readAuthErrorMessage(
  error: { message?: string | null; status?: number | null; code?: string | null } | null | undefined,
  fallback: string,
): string {
  return error?.message?.trim() || fallback;
}
