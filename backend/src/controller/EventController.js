import { asyncHandler } from "../middleware/asyncHandler.js";
import { HttpStatus } from "../shared/constants/httpStatus.js";
import { EVENT_SUCCESS } from "../shared/constants/successMessages.js";

class EventController {
  #eventService;

  constructor(eventService) {
    this.#eventService = eventService;
  }

  createEvent = asyncHandler(async (req, res) => {
    const createdEvent = await this.#eventService.createEvent(req.body);

    res.status(HttpStatus.CREATED).json({
      success: true,
      data: createdEvent,
      message: EVENT_SUCCESS.CREATED,
    });
  });

  getEvents = asyncHandler(async (req, res) => {
    const { userId } = req.query;
    const events = await this.#eventService.getEvents(userId);

    res.status(HttpStatus.OK).json({
      success: true,
      data: events,
      message: EVENT_SUCCESS.FETCH_SUCCESS,
    });
  });

  editEvent = asyncHandler(async (req, res) => {
    const { eventId } = req.params;
    const event = await this.#eventService.editEvent(eventId, req.body);

    res.status(HttpStatus.OK).json({
      success: true,
      data: event,
      message: EVENT_SUCCESS.UPDATED,
    });
  });
}

export default EventController;
