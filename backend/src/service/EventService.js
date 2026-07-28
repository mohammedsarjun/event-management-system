import { toEventEntity, toEventResponse } from "../mappers/eventMapper.js";
import { EVENT_ERROR } from "../shared/constants/errorMessages.js";
import { HttpStatus } from "../shared/constants/httpStatus.js";
import AppError from "../shared/errors/AppError.js";
import createDateTime from "../utils/createDateTime.js";
import isValidTimeZone from "../utils/isValidTimeZone.js";

class EventService {
  #eventRepository;
  #userRepository;

  constructor(eventRepository, userRepository) {
    this.#eventRepository = eventRepository;
    this.#userRepository = userRepository;
  }

  async createEvent(eventData) {
    const {
      startDate,
      startHour,
      startMinute,
      startMeridiem,
      endDate,
      endHour,
      endMinute,
      endMeridiem,
      participants,
      timezone,
    } = eventData;

    if (!isValidTimeZone(timezone)) {
      throw new AppError(EVENT_ERROR.INVALID_TIMEZONE, HttpStatus.BAD_REQUEST);
    }


    const startsAt = createDateTime(
      startDate,
      startHour,
      startMinute,
      startMeridiem,
    );

    const now = new Date();

    if (startsAt < now) {
      throw new AppError(
        EVENT_ERROR.EVENT_CANNOT_START_IN_THE_PAST,
        HttpStatus.BAD_REQUEST,
      );
    }

    const endsAt = createDateTime(endDate, endHour, endMinute, endMeridiem);

    if (startsAt > endsAt) {
      throw new AppError(
        EVENT_ERROR.EVENT_START_MUST_BE_BEFORE_END,
        HttpStatus.BAD_REQUEST,
      );
    }

    const users = await this.#userRepository.findByUserId(participants);

    if (users.length != participants.length) {
      throw new AppError(
        EVENT_ERROR.INVALID_PARTICIPANTS,
        HttpStatus.BAD_REQUEST,
      );
    }

    const events = toEventEntity(eventData, startsAt, endsAt);

    const createdEvent = await this.#eventRepository.createEvent(events);

    const eventResponse = toEventResponse(
      await this.#eventRepository.findByEventId(createdEvent._id),
    );

    return eventResponse;
  }
}

export default EventService;
