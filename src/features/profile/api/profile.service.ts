import { apiService } from "@/lib/api/services";
import { unwrapResponse } from "@/lib/api/response";
import type { ApiResponse } from "@/types/api";
import type { UserProfile } from "@/types/domain";
import type { ProfileValues } from "@/features/profile/schemas/profile.schema";

/** Authenticated profile service (`/users/me` + `/uploads/profile-image`). */
export const profileService = {
  async getMe(): Promise<UserProfile> {
    const response = await apiService.get<ApiResponse<UserProfile>>("/users/me");
    return unwrapResponse(response);
  },

  async updateMe(values: ProfileValues): Promise<UserProfile> {
    const response = await apiService.patch<ApiResponse<UserProfile>>(
      "/users/me",
      values,
    );
    return unwrapResponse(response);
  },

  /**
   * Send the base64 image to the Express API, which talks to ImgBB with the
   * server-only key and stores the returned URL on the user record.
   */
  async uploadProfileImage(image: string): Promise<{ url: string }> {
    const response = await apiService.post<ApiResponse<{ url: string }>>(
      "/uploads/profile-image",
      { image },
    );
    return unwrapResponse(response);
  },
};
