import { apiService } from "@/lib/api/services";
import { unwrapResponse } from "@/lib/api/response";
import type { ApiMeta, ApiResponse } from "@/types/api";
import type { Doctor } from "@/types/domain";

export type DoctorSearchParams = {
  search?: string;
  city?: string;
  department?: string;
  minFee?: number;
  maxFee?: number;
  sortBy?: "consultationFee" | "ratingAverage" | "experience" | "name" | "createdAt";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
};

export type DoctorListResult = {
  items: Doctor[];
  meta: ApiMeta;
};

/**
 * Doctor catalogue service.
 *
 * Only `operatorType=Doctor` is ever requested here so clinics can never leak
 * into doctor-facing surfaces. The API additionally enforces
 * `isVerified: true, isActive: true` on every public search.
 */
export const doctorsService = {
  async search(params: DoctorSearchParams): Promise<DoctorListResult> {
    const response = await apiService.get<ApiResponse<Doctor[]>>("/operators", {
      params: { operatorType: "Doctor", ...params },
    });
    const items = unwrapResponse(response);
    const meta = response.data.success ? (response.data.meta ?? {}) : {};
    return { items, meta };
  },

  async featured(): Promise<Doctor[]> {
    const response = await apiService.get<ApiResponse<Doctor[]>>(
      "/operators/featured",
    );
    return unwrapResponse(response);
  },

  async getById(id: string): Promise<Doctor> {
    const response = await apiService.get<ApiResponse<Doctor>>(
      `/operators/${encodeURIComponent(id)}`,
    );
    return unwrapResponse(response);
  },

  /** Verified clinic operators (used for the About page partner centres list). */
  async listVerifiedClinics(limit = 6): Promise<Doctor[]> {
    const response = await apiService.get<ApiResponse<Doctor[]>>("/operators", {
      params: { operatorType: "Clinic", limit, sortBy: "ratingAverage", sortOrder: "desc" },
    });
    return unwrapResponse(response);
  },
};
