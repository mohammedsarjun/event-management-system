import UserRepository from "../repository/UserRepository.js";
import UserService from "../service/UserService.js";
import UserController from "../controller/UserController.js";
import EventRepository from "../repository/EventRepository.js";
import EventService from "../service/EventService.js";
import EventController from "../controller/EventController.js";


//Users
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
export const userController= new UserController(userService)

//Events
const eventRepository = new EventRepository()
const eventService = new EventService(eventRepository,userRepository)
export const eventController = new EventController(eventService)

