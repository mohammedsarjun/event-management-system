import { API_ROUTES } from "../lib/apiRoutes";
import axiosInstance from "../lib/axios";

export function createUser(userData) {
  return axiosInstance.post(API_ROUTES.users.create, userData);
}

export function getAllUsers() {
  return axiosInstance.get(API_ROUTES.users.getUsers);
}
