import { api } from "./api";

export const authService = {
  login: async (email: string, password: string) => {
    return await api.post("/auth/login", { email, password });
  },

  register: async (email: string, password: string) => {
    return await api.post("/auth/register", { email, password });
  },
};