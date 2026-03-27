import apiClient from "./client";
import type { SalesEntry, SalesListResponse } from "./sales";

export const operationsApi = {
  getDashboard: (params?: { search?: string; unitCode?: string; page?: number; limit?: number }) =>
    apiClient.get<SalesListResponse>("/operations/dashboard", { params }),

  getEntryDetails: (id: string) =>
    apiClient.get<{ success: boolean; data: SalesEntry }>(`/operations/entry/${id}`),
};
