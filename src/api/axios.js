//this is api page "https://cmsback.sampaarsh.cloud"
//from axios we create this

import axios from "axios";
const API = axios.create({

  baseURL: "https://cmsback.sampaarsh.cloud",

});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default API;