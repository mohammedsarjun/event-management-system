import { API_ROUTES } from "../lib/apiRoutes";
import axiosInstance from "../lib/axios";

export function createEvent(eventData) {
  return axiosInstance.post(API_ROUTES.event.create, eventData);
}

export function fetchEvents(userId) {
  return axiosInstance.get(API_ROUTES.event.getEvents(userId));
}

export function editEvent(eventId, eventData) {
  return axiosInstance.patch(API_ROUTES.event.update(eventId), eventData);
}

export function fetchEventLogs(eventId) {
  return axiosInstance.get(API_ROUTES.event.getLogs(eventId));
}
