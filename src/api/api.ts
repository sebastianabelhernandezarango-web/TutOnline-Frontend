import axios from "axios";

const api = axios.create({
  baseURL: "tutonline-app.up.railway.app",
});

export default api;
