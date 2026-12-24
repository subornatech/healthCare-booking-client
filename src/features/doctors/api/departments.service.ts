import { apiService } from "@/lib/api/services";
import { unwrapResponse } from "@/lib/api/response";
import type { ApiResponse } from "@/types/api";
import type { Department } from "@/types/domain";

/** Medical departments catalogue (`GET /departments`), incl. verified doctor counts. */
export const departmentsService = {
  async list(): Promise<Department[]> {
    const response = await apiService.get<ApiResponse<Department[]>>("/departments");
    return unwrapResponse(response);
  },
};
