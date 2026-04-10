export type User = {
  id: string;
  email: string;
  role: "ADMIN" | "USER";
  createdAt: string;
};

export type AuthResponse = {
  access_token: string;
  user: User;
};