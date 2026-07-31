import { asyncHandler } from "../middleware/asyncHandler.js";
import { HttpStatus } from "../shared/constants/httpStatus.js";
import { EVENT_LOG_SUCCESS } from "../shared/constants/successMessages.js";

class EventLogController {
  #eventLogService;
  constructor(eventLogService) {
    this.#eventLogService = eventLogService;
  }
  getEventsLogs = asyncHandler(async (req, res) => {
    const { eventId } = req.params;
    const eventLogs = await this.#eventLogService.getEventsLogs(eventId);

    res.status(HttpStatus.OK).json({
      success: true,
      data: eventLogs,
      message: EVENT_LOG_SUCCESS.FETCH_SUCCESS,
    });
  });
}

export default EventLogController;
