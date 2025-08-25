// src/setupAxios.js
import axios from "axios";
import { auth } from "./firebase";

axios.defaults.baseURL = "";        // Vite 프록시 쓰는 경우
axios.defaults.withCredentials = true;  // 쿠키 쓰면

axios.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    delete config.headers.Authorization;
  }
  return config;
});
