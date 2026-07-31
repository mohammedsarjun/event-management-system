import { toEventEntity } from "../mappers/eventMapper.js";
import { EVENT_ERROR, USER_ERROR } from "../shared/constants/errorMessages.js";
import { HttpStatus } from "../shared/constants/httpStatus.js";
import AppError from "../shared/errors/AppError.js";
import createDateTime from "../utils/createDateTime.js";
import isValidTimeZone from "../utils/isValidTimeZone.js";

class EventService {
  #eventRepository;
  #userRepository;
  #eventLogService;
  constructor(eventRepository, userRepository, eventLogService) {
    this.#eventRepository = eventRepository;
    this.#userRepository = userRepository;
    this.#eventLogService = eventLogService;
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

    await this.#eventLogService.createEventLog(
      createdEvent._id,
      null,
      "CREATE",
      null,
      createdEvent,
    );

    const eventResponse = await this.#eventRepository.findByEventId(
      createdEvent._id,
    );

    return eventResponse;
  }

  async getEvents(userId) {
    const user = await this.#userRepository.findByUserId(userId);

    if (!user.length) {
      throw new AppError(USER_ERROR.INVALID_USER, HttpStatus.BAD_REQUEST);
    }

    const events = await this.#eventRepository.findByUserId(userId);

    return events;
  }

  async editEvent(eventId, eventData) {
    const event = this.#eventRepository.findByEventId(eventId);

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

    if (!event) {
      throw new AppError(EVENT_ERROR.INVALID_EVENT, HttpStatus.BAD_REQUEST);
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

    const beforeEventData = await this.#eventRepository.findByEventId(eventId);

    const events = toEventEntity(eventData, startsAt, endsAt);

    const updatedEvent = await this.#eventRepository.updateEvent(
      eventId,
      events,
    );

    const updatedEventResponse = await this.#eventRepository.findByEventId(
      updatedEvent._id,
    );

    this.#eventLogService.createEventLog(
      eventId,
      eventData.userId,
      "UPDATE",
      beforeEventData,
      updatedEventResponse,
    );

    return updatedEventResponse;
  }
}

export default EventService;
