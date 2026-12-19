import axios, { type AxiosRequestConfig } from "axios";

export const axiosApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 20000,
});

export async function requestData<T>(config: AxiosRequestConfig) {
  const response = await axiosApi.request<T>(config);
  return response.data;
}
