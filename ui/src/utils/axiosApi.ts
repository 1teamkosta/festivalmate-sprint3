import axios, { type AxiosRequestConfig } from "axios";

export const axiosApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 20000,
});

axiosApi.interceptors.request.use((config) => {
  if (sessionStorage.__au__) {
    config.headers.Authorization = sessionStorage.__au__;
  }
  return config;
});

export async function requestData<T>(config: AxiosRequestConfig) {
  const response = await axiosApi.request<T>(config);
  return response.data;
}
