import apiClient from "./client";

export interface SalesEntry {
  _id: string;
  unitCode: string;
  ownerPhone: string;
  submittedBy?: { fullName: string; email: string };
  createdAt: string;
}

export interface SalesListResponse {
  success: boolean;
  entries: SalesEntry[];
  total: number;
  page: number;
  limit: number;
}

export const salesApi = {
  create: (data: { unitCode: string; ownerPhone: string }) =>
    apiClient.post<{ success: boolean; data: SalesEntry }>("/sales", data),

  getAll: (params?: { search?: string; unitCode?: string; page?: number; limit?: number }) =>
    apiClient.get<SalesListResponse>("/sales", { params }),

  getById: (id: string) =>
    apiClient.get<{ success: boolean; data: SalesEntry }>(`/sales/${id}`),

  getMy: (params?: { unitCode?: string; page?: number; limit?: number }) =>
    apiClient.get<SalesListResponse>("/sales/my", { params }),
};
