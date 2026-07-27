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
          data:createdEvent,
          message: EVENT_SUCCESS.CREATED,
        });
  });
}

export default EventController;
