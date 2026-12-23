import axios, { type AxiosRequestConfig } from "axios";

export const axiosApi = axios.create({
  // baseURL: import.meta.env.VITE_API_BASE_URL,
  baseURL: "http://localhost:8881", // 본인 Spring Boot 포트 번호로 변경
  timeout: 20000,
});

axiosApi.interceptors.request.use((config) => {
  if (sessionStorage.__au__) {
    config.headers.Authorization = sessionStorage.__au__;
  }
  return config;
});

axiosApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.config?.url !== "/login") {
      sessionStorage.removeItem("__au__");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export async function requestData<T>(config: AxiosRequestConfig) {
  const response = await axiosApi.request<T>(config);
  return response.data;
}
