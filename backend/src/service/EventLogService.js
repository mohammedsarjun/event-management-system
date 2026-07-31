import {
  toEventLog,
  toEventLogResponse,
  toEventSnapshot,
} from "../mappers/eventLogMapper.js";
import { EVENT_ERROR, USER_ERROR } from "../shared/constants/errorMessages.js";
import { HttpStatus } from "../shared/constants/httpStatus.js";
import AppError from "../shared/errors/AppError.js";

class EventLogService {
  #eventLogRepository;
  #userRepository;
  #eventRepository;
  constructor(eventLogRepository, userRepository, eventRepository) {
    this.#eventLogRepository = eventLogRepository;
    this.#userRepository = userRepository;
    this.#eventRepository = eventRepository;
  }

  async createEventLog(eventId, userId, action, beforeData, afterData) {
    if (action == "UPDATE") {
      const updatingUser = await this.#userRepository.findByUserId(userId);

      if (!updatingUser.length) {
        throw new AppError(USER_ERROR.INVALID_USER, HttpStatus.BAD_REQUEST);
      }
    }

    const beforeEventSnapshot =
      action == "UPDATE" ? toEventSnapshot(beforeData) : null;
    const afterEventSnapshot = toEventSnapshot(afterData);

    const eventLog = toEventLog(
      eventId,
      action == "CREATE" ? null : userId,
      action,
      beforeEventSnapshot,
      afterEventSnapshot,
    );

    this.#eventLogRepository.createEventLog(eventLog);
  }

  async getEventsLogs(eventId) {
    const event = this.#eventRepository.findByEventId(eventId);

    if (!event) {
      throw new AppError(EVENT_ERROR.INVALID_EVENT, HttpStatus.BAD_REQUEST);
    }

    const eventLogs = await this.#eventLogRepository.findByEventId(eventId);
    const responseEventLog = eventLogs.map(toEventLogResponse);
    return responseEventLog;
  }
}

export default EventLogService;
