/**
 * Shared domain contracts.
 *
 * Role values are display/navigation contracts only. Authorization is always
 * enforced by the Express API using the authenticated session.
 */
export const appRoles = ["USER", "OPERATOR", "ADMIN"] as const;
export type AppRole = (typeof appRoles)[number];

export type AccountStatus = "ACTIVE" | "PENDING" | "SUSPENDED";

export type AuthenticatedUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  role: AppRole;
  accountStatus: AccountStatus;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
};

export type PatientProfile = {
  userId: string;
  displayName: string;
  phone?: string | null;
  dateOfBirth?: string | null;
  gender?: string | null;
};

export type DoctorProfile = {
  userId: string;
  slug: string;
  displayName: string;
  specialty: string;
  bio?: string | null;
  consultationFee?: {
    amount: number;
    currency: string;
  } | null;
  verificationStatus: "PENDING" | "APPROVED" | "REJECTED";
};

export type Clinic = {
  id: string;
  slug: string;
  name: string;
  description?: string | null;
  city?: string | null;
  country?: string | null;
  timezone?: string | null;
  status: "ACTIVE" | "PENDING" | "SUSPENDED";
};

export type SpecialistSearchFilters = {
  search?: string;
  specialty?: string;
  clinicId?: string;
  city?: string;
  page?: number;
  limit?: number;
};

export type AppointmentStatus =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW";

export type Appointment = {
  id: string;
  patientId: string;
  doctorId: string;
  clinicId: string;
  startsAt: string;
  endsAt: string;
  status: AppointmentStatus;
  reason?: string | null;
};

export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "REFUNDED";

export type Payment = {
  id: string;
  appointmentId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  provider: string;
};

export type Conversation = {
  id: string;
  userId: string;
  title?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ChatMessage = {
  id: string;
  conversationId: string;
  role: "USER" | "ASSISTANT";
  content: string;
  createdAt: string;
};
