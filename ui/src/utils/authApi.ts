import { axiosApi, requestData } from "./axiosApi";

export function signup(id: string, password: string, nickname: string) {
  return requestData<void>({
    method: "PUT",
    url: "/signup",
    data: { id, password, nickname },
  });
}

export async function login(id: string, password: string) {
  const response = await axiosApi.post("/login", { id, password });
  sessionStorage.__au__ = response.headers.authorization;
}