import axios from "axios";

// Backend URL
const API_URL = "http://localhost:5000"; // change if needed

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json", // ensure JSON requests
  },
});

// Attach token to every request if present
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
