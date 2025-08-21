import axios from "axios";

export const BACKEND_DOMAIN = import.meta.env.VITE_SERVER_URL;
export const BACKEND_DOMAIN_WEBSOCKET = import.meta.env.VITE_SERVER_URL_WEBSOCKET;
export const token = JSON.parse(localStorage.getItem("TOKEN")) || "";
export const user = JSON.parse(localStorage.getItem("USER")) || {};
export const wsUrl = `wss://${BACKEND_DOMAIN_WEBSOCKET}/socket?token=${token}`;
const instance = axios.create({
  baseURL: `${BACKEND_DOMAIN}/api/v1`,
});

instance.interceptors.request.use(
  (config) => {
    if (token) {
      config.headers["X-AUTH-TOKEN"] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if(error.response.status == 401){
      localStorage.removeItem("TOKEN");
      localStorage.removeItem("USER");
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

export default instance;
