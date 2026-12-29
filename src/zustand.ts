import { create } from "zustand";
import httpRequest from "./libs/http-request";

export const useAuthStore = create<any>()((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  // login
  login: async (data: any) => {
    const response = await httpRequest.post("/api/auth/login", data);
    set({ user: response.data.user, isAuthenticated: true });
  },

  // Update user
  updateUser: async (data: any) => {
    const response = await httpRequest.put("/api/auth/update-user", data);
    set({ user: response.data.user, isAuthenticated: true });
  },

  // register
  register: async (data: any) => {
    await httpRequest.post("/api/auth/register", data);
  },

  // refresh
  refreshToken: async () => {
    await httpRequest.post("/api/auth/refresh-token");
  },

  // logout
  logout: async () => {
    try {
      await httpRequest.post("/api/auth/logout");
    } finally {
      set({ user: null, isAuthenticated: false });
    }
  },

  // Check auth
  checkAuth: async () => {
    try {
      const response = await httpRequest.get("/api/auth/session");
      set({ user: response.data.user, isAuthenticated: true });
    } catch (error) {
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ isLoading: false });
    }
  },
}));
