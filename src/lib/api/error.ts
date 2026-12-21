import axios, { AxiosError } from "axios";

export type ApiErrorPayload = {
  code?: string;
  message: string;
  details?: Array<{ path?: string; message: string }>;
  requestId?: string;
};

export class ApiError extends Error {
  readonly code: string;
  readonly status: number;
  readonly details: Array<{ path?: string; message: string }>;
  readonly requestId?: string;

  constructor(
    payload: ApiErrorPayload,
    status: number,
    options?: { cause?: unknown },
  ) {
    super(payload.message, options);
    this.name = "ApiError";
    this.code = payload.code ?? "UNKNOWN_ERROR";
    this.status = status;
    this.details = payload.details ?? [];
    this.requestId = payload.requestId;
  }
}

export function getErrorMessage(error: unknown, fallback = "Something went wrong."): string {
  if (error instanceof ApiError) return error.message;
  if (axios.isAxiosError(error)) {
    const payload = error.response?.data as
      | { error?: ApiErrorPayload; message?: string }
      | undefined;

    return payload?.error?.message ?? payload?.message ?? fallback;
  }

  if (error instanceof Error && error.message) return error.message;

  return fallback;
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{
      error?: ApiErrorPayload;
      message?: string;
    }>;
    const payload = axiosError.response?.data;
    const message =
      payload?.error?.message ??
      payload?.message ??
      (axiosError.code === "ERR_NETWORK"
        ? "Unable to reach the CareSync API."
        : axiosError.message);

    return new ApiError(
      {
        code: payload?.error?.code ?? axiosError.code ?? "UNKNOWN_ERROR",
        message,
        details: payload?.error?.details,
        requestId: payload?.error?.requestId,
      },
      axiosError.response?.status ?? 0,
      { cause: error },
    );
  }

  if (error instanceof Error) {
    return new ApiError(
      { code: "UNKNOWN_ERROR", message: error.message },
      0,
      { cause: error },
    );
  }

  return new ApiError(
    { code: "UNKNOWN_ERROR", message: "Unexpected API error." },
    0,
    { cause: error },
  );
}
