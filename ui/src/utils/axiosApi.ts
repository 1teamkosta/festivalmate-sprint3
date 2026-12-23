import axios, { type AxiosRequestConfig } from "axios";

export const axiosApi = axios.create({
  // baseURL: import.meta.env.VITE_API_BASE_URL,
  baseURL: "http://localhost:8881", // 본인 Spring Boot 포트 번호로 변경
  timeout: 20000,
});

export async function requestData<T>(config: AxiosRequestConfig) {
  const response = await axiosApi.request<T>(config);
  return response.data;
}
