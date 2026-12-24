import axios from "axios";
import { getStoreApiKey, API_URL } from "./storeConfig";

const API = axios.create({
  baseURL: API_URL,
});

API.interceptors.request.use(
  (config) => {
    // Store API key
    const apiKey = getStoreApiKey();

    if (!apiKey) {
      throw new Error("Store API key required");
    }

    config.headers = config.headers || {};

    config.headers["X-API-Key"] = apiKey;
    config.headers["Content-Type"] = "application/json";

    // Customer/Admin JWT token
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export default API;
