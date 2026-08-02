import api from "@/lib/api";
import { LoginPayload, LoginResponse } from "@/types/auth";

export async function loginUser(payload: LoginPayload): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>("/user/login", {
    username: payload.username,
    password: payload.password,
    expiresInMins: 30,
  });

  return response.data;
}
