import api from "./api";

api.interceptors.request.use(
  (config) => {
    console.log("🚀 Request:", config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log("✅ Response:", response.status);
    return response;
  },
  (error) => {
    console.log("❌ Error:", error.message);
    return Promise.reject(error);
  }
);

export default api;