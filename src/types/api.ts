export type ApiSuccess<T> = {
  success: true;
  data: T;
  meta?: ApiMeta;
};

export type ApiErrorBody = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: ApiErrorDetail[];
    requestId?: string;
  };
};

export type ApiErrorDetail = {
  path?: string;
  message: string;
};

export type ApiMeta = {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
  hasMore?: boolean;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiErrorBody;

export type PaginatedResponse<T> = {
  items: T[];
  meta: ApiMeta;
};

export type ListQuery = {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
};

export type ApiRequestOptions = {
  signal?: AbortSignal;
  idempotencyKey?: string;
};
