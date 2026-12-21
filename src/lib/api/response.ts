import type { AxiosResponse } from "axios";
import { ApiError } from "@/lib/api/error";
import type { ApiSuccess, ApiResponse } from "@/types/api";

export function unwrapResponse<T>(response: AxiosResponse<ApiResponse<T>>): T {
  const payload = response.data;

  if (!payload.success) {
    throw new ApiError(payload.error, response.status);
  }

  return payload.data;
}

export function unwrapSuccess<T>(payload: ApiSuccess<T>): T {
  return payload.data;
}
