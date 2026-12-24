import { apiService } from "@/lib/api/services";
import { unwrapResponse } from "@/lib/api/response";
import type { ApiResponse } from "@/types/api";
import type { SupportTicketResult } from "@/types/domain";
import type { ContactValues } from "@/features/contact/schemas/contact.schema";

/** Support ticket service (`POST /support-tickets`). */
export const contactService = {
  async createTicket(values: ContactValues): Promise<SupportTicketResult> {
    const response = await apiService.post<ApiResponse<SupportTicketResult>>(
      "/support-tickets",
      values,
    );
    return unwrapResponse(response);
  },
};
