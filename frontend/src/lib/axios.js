import axios from "axios";
import { setServerReachable } from "../store/connectionSlice";
import reduxStore from "../app/store";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response) => {
    reduxStore.dispatch(setServerReachable(true));
    return response.data;
  },
  (error) => {
    if (error.code === "ERR_NETWORK") {

      reduxStore.dispatch(setServerReachable(false));
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong. Please try again.";

    return Promise.reject(new Error(message));
  },
);

export default axiosInstance;
