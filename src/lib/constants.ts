/** Application-wide constants shared by the whole UI layer. */

export const ROUTES = {
  home: "/",
  pricing: "/pricing",
  about: "/about",
  contact: "/contact",
  login: "/login",
  register: "/register",
  forgotPassword: "/forgot-password",
  dashboard: "/dashboard",
  patientDashboard: "/patient/dashboard",
  operatorDashboard: "/operator/dashboard",
  adminDashboard: "/admin/dashboard",
  account: "/account",
  notFound: "/404",
} as const;

/** Route the user is sent to after authenticating, by role. */
export const ROLE_HOME_ROUTES = {
  USER: "/patient/dashboard",
  OPERATOR: "/operator/dashboard",
  ADMIN: "/admin/dashboard",
} as const;

export const AUTH_ROUTES = {
  signIn: "/api/auth/sign-in/email",
  signUp: "/api/auth/sign-up/email",
  social: "/api/auth/sign-in/social",
  signOut: "/api/auth/sign-out",
  getSession: "/api/auth/get-session",
} as const;

export const LIMITS = {
  passwordMin: 8,
  passwordMax: 128,
  nameMax: 80,
  reasonMax: 1_000,
  pageSize: 10,
  pageSizeOptions: [10, 20, 50] as const,
} as const;

export const APP_DEFAULTS = {
  timezone: "UTC",
  currency: "USD",
  dateFormat: "MMM d, yyyy",
} as const;
