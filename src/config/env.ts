const DEFAULT_API_BASE_URL = "http://localhost:8080/api/v1";
const DEFAULT_AUTH_BASE_URL = "http://localhost:8080/api/auth";
const DEFAULT_APP_URL = "http://localhost:3000";

/**
 * Public application configuration.
 *
 * These values are intentionally public browser URLs. Never place database
 * credentials, payment secrets, AI keys, or Better Auth secrets here.
 */
export const env = Object.freeze({
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? DEFAULT_API_BASE_URL,
  authBaseUrl: process.env.NEXT_PUBLIC_BETTER_AUTH_URL ?? DEFAULT_AUTH_BASE_URL,
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? DEFAULT_APP_URL,
});

export type PublicEnv = typeof env;
