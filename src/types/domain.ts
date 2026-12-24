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

/** Verified doctor catalogue entry returned by `GET /operators`. */
export type Doctor = {
  _id: string;
  userId: string;
  operatorType: "Doctor" | "Clinic";
  name: string;
  email?: string;
  phone?: string;
  profileImage?: string;
  bio?: string;
  address?: string;
  city: string;
  country?: string;
  department?: string | { _id: string; name: string; slug: string } | null;
  specialization?: string;
  experience?: number;
  consultationFee?: number;
  modes?: string[];
  /** Clinic services (present on verified clinic operators). */
  services?: string[];
  isVerified?: boolean;
  isActive?: boolean;
  ratingAverage?: number;
  ratingCount?: number;
  createdAt?: string;
  updatedAt?: string;
};

/** Active medical department returned by `GET /departments`. */
export type Department = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  isActive?: boolean;
  displayOrder?: number;
  doctorCount?: number;
};

/** Public patient testimonial returned by `GET /reviews/featured`. */
export type FeaturedReview = {
  _id: string;
  rating: number;
  comment: string;
  createdAt?: string;
  patient?: { _id?: string; name?: string; image?: string } | null;
  operator?: {
    _id?: string;
    name?: string;
    specialization?: string;
    profileImage?: string;
    operatorType?: string;
  } | null;
};

/** Live, database-derived homepage figures from `GET /statistics/public`. */
export type PublicStatistics = {
  consultations: number;
  verifiedDoctors: number;
  clinics: number;
  departments: number;
  averageRating: number;
  satisfactionRate: number;
  reviewCount: number;
};

/** Support ticket confirmation returned by `POST /support-tickets`. */
export type SupportTicketResult = {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  reference?: string;
  status: "Open" | "Answered" | "Closed";
  createdAt?: string;
};

/** Authenticated user's profile returned by `GET /users/me`. */
export type UserProfile = {
  _id: string;
  name: string;
  email: string;
  role: AppRole;
  image?: string;
  phone?: string;
  bio?: string;
  emailVerified?: boolean;
  createdAt?: string;
  updatedAt?: string;
};
