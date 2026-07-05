import axios from "axios";

const api = axios.create({
  baseURL: "https://6a3f78489b6d371e8380d978.mockapi.io",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;