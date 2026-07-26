import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {

    console.log(error.data,error.message )
    const message =
      error.response?.data?.message || error.message || "Something went wrong. Please try again.";

    return Promise.reject(new Error(message));
  }
);

export default axiosInstance;