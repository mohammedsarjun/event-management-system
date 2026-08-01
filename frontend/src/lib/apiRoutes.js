export const API_ROUTES = {
  users: {
    create: "/users",
    getUsers: "/users",
  },
  event: {
    create: "/events",
    getEvents: (userId) => `/events?userId=${userId}`,
    update: (eventId) => `/events/${eventId}`,
    getLogs: (eventId) => `/events/${eventId}/logs`,
  },
  connection:{
    checkHealth:"/health"
  }
};
