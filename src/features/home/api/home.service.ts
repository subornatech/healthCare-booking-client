import { apiService } from "@/lib/api/services";
import { unwrapResponse } from "@/lib/api/response";
import type { ApiResponse } from "@/types/api";
import type { FeaturedReview, PublicStatistics } from "@/types/domain";

/** Public homepage data (testimonials + live trust metrics). */
export const homeService = {
  async featuredReviews(limit = 6): Promise<FeaturedReview[]> {
    const response = await apiService.get<ApiResponse<FeaturedReview[]>>(
      "/reviews/featured",
      { params: { limit } },
    );
    return unwrapResponse(response);
  },

  async publicStatistics(): Promise<PublicStatistics> {
    const response = await apiService.get<ApiResponse<PublicStatistics>>(
      "/statistics/public",
    );
    return unwrapResponse(response);
  },
};
