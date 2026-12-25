import axios, { AxiosError, type AxiosResponse } from "axios";

export const TOKEN_KEY = "fc_token";

export const http = axios.create({
  baseURL: "https://ecommerce.routemisr.com/api/v1",
  paramsSerializer: { indexes: null },
});

http.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem(TOKEN_KEY) : null;
  if (token) {
    config.headers.token = token;
  }
  return config;
});

type ApiError = AxiosError<{ message?: string; errors?: { msg?: string } }>;

export const readMessage = (err: unknown): string => {
  const e = err as ApiError | undefined;
  return e?.response?.data?.message ?? e?.response?.data?.errors?.msg ?? e?.message ?? "Something went wrong";
};

export const take = <T = any>(request: Promise<AxiosResponse<T>>): Promise<T> =>
  request.then((res) => res.data);
