import { create } from "zustand";

interface AuthState {
  status: "checking" | "authenticated" | "not-authenticated";
  token?: string;
  user?: {
    email: string;
    name: string;
  };
  login: (email: string, name: string, token: string) => void;
  logout(): void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  status: "checking",
  token: undefined,
  user: undefined,
  login: (email: string) => {
    set({
      status: "authenticated",
      token: "ZCD456",
      user: {
        name: "Lucho",
        email: email,
      },
    });
  },
  logout: () => {
    set({
      status: "not-authenticated",
      token: undefined,
      user: undefined,
    });
  },
}));
