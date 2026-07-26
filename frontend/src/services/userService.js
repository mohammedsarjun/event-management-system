import { API_ROUTES } from "../lib/authRoutes";
import axiosInstance from "../lib/axios";

export function createUser(userData) {
  return axiosInstance.post(API_ROUTES.users.create, userData);
}
