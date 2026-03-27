import apiClient from "./client";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export const authApi = {
  register: (data: { fullName: string; email: string; password: string }) =>
    apiClient.post<{ success: boolean; data: AuthResponse }>("/auth/register", data),

  login: (data: { email: string; password: string }) =>
    apiClient.post<{ success: boolean; data: AuthResponse }>("/auth/login", data),

  logout: () =>
    apiClient.post<{ success: boolean; message: string }>("/auth/logout"),
};
