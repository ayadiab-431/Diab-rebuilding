import axios from 'axios';
import Cookies from 'js-cookie';
import { postRefreshToken } from './api';


const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://matt-deutschland-then-treasurer.trycloudflare.com/api",
  timeout: 8000 // حسب مشروعك
});

// interceptors: add access token in any request
api.interceptors.request.use (
  (config) => {
    const accessToken = Cookies.get('accessToken');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
      console.log("🟢 Access Token added to header:", accessToken);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// interceptor: if there is an error if token is expired (401)
api.interceptors.response.use (
  (response) => response,  // there is no error, retrun response
  async (error) =>{
    const originalRequest = error.config;

    if ((error.response?.status === 401 || error.response?.status === 403) && !originalRequest._retry) {
      originalRequest._retry = true;

      const rememberToken = Cookies.get("rememberToken");

      if (rememberToken) {
        try {
          const res = await postRefreshToken({ remember_token: rememberToken })

          const {access_token, access_token_expires_in} = res;
          const accessExpiryDays = access_token_expires_in / 86400;

          // get new access token
          Cookies.set('accessToken', access_token, {expires: accessExpiryDays})

          originalRequest.headers.Authorization = `Bearer ${res.data.access_token}`;
          return api(originalRequest);
        } catch (refreshError) {
          console.log("Refresh token expired or invalid", refreshError);
            Cookies.remove("accessToken");
            Cookies.remove("rememberToken");
            window.location.href = '/admin/login';
          
        }


      }
    }
    return Promise.reject(error);
  }
)

export default api;

