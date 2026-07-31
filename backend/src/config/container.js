import UserRepository from "../repository/UserRepository.js";
import UserService from "../service/UserService.js";
import UserController from "../controller/UserController.js";
import EventRepository from "../repository/EventRepository.js";
import EventService from "../service/EventService.js";
import EventController from "../controller/EventController.js";
import EventLogService from "../service/EventLogService.js";
import EventLogRepository from "../repository/EventLogRepository.js";
import EventLogController from "../controller/EventLogController.js";

//Reposiotories
const eventRepository = new EventRepository();
const eventLogRepository = new EventLogRepository();
const userRepository = new UserRepository();

//Services

const userService = new UserService(userRepository);
const eventLogService = new EventLogService(
  eventLogRepository,
  userRepository,
  eventRepository,
);
const eventService = new EventService(
  eventRepository,
  userRepository,
  eventLogService,
);

//Controllers

export const eventLogController = new EventLogController(eventLogService);
export const userController = new UserController(userService);
export const eventController = new EventController(eventService);
