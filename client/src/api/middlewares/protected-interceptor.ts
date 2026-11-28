import axios, { AxiosInstance, AxiosResponse, AxiosError } from "axios";
import CustomApiError from "../../utils/CustomApiError";
import CONFIG_KEYS from "../../config";
import { refreshTokenApi } from "../endpoints/auth/token-refresh";
const api: AxiosInstance = axios.create({
  baseURL: CONFIG_KEYS.API_BASE_URL,
});

const readStoredToken = (key: "accessToken" | "refreshToken"): string => {
  const raw = localStorage.getItem(key);
  if (!raw) return "";
  try {
    const parsed = JSON.parse(raw);
    return parsed?.[key] || "";
  } catch {
    return raw;
  }
};

let refreshPromise: Promise<string> | null = null;

api.interceptors.request.use(
  (config) => {
    const accessToken = readStoredToken("accessToken");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if the response status is 401 (unauthorized) and it's not a retry request
    if (error?.response?.status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = readStoredToken("refreshToken");
      if (!refreshToken) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.dispatchEvent(new Event("sessionExpired"));
        return Promise.reject(error);
      }

      try {
        if (!refreshPromise) {
          refreshPromise = refreshTokenApi(refreshToken).finally(() => {
            refreshPromise = null;
          });
        }
        const newAccessToken = await refreshPromise;
        localStorage.setItem(
          "accessToken",
          JSON.stringify({
            accessToken: newAccessToken,
          })
        );
        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return api(originalRequest);
      } catch (err) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        window.dispatchEvent(new Event("sessionExpired"));
        return Promise.reject(err);
      }
    }

    // Only expire session on 403 if the account is blocked
    if (
      error?.response?.status === 403 &&
      typeof error?.response?.data?.message === "string" &&
      error.response.data.message.toLowerCase().includes("blocked")
    ) {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      window.dispatchEvent(new Event("sessionExpired"));
    }

    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response) {
      const { data, status } = error.response;
      if (status === 400) {
        throw new CustomApiError("Bad request", data);
      } else if (status === 401) {
        throw new CustomApiError("Unauthorized", data);
      } else if (status === 404) {
        throw new CustomApiError("Not Found", data);
      } else if (status === 409) {
        throw new CustomApiError("Conflict", data);
      } else {
        throw new CustomApiError(`Request failed with status ${status}`, data);
      }
    } else if (error.request) {
      throw new CustomApiError(`No response received`, error.request);
    } else {
      console.log("Error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default api;
