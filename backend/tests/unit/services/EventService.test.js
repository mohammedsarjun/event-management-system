import AppError from "../../../src/shared/errors/AppError.js";
import {
  eventDocument,
  expectedEventResponse,
  validEvent,
} from "../../fixtures/event.fixture.js";
import { expect } from "chai";
import EventService from "../../../src/service/EventService.js";
import { FakeEventRepository } from "../../mocks/FakeEventRepository.js";
import { EVENT_ERROR, USER_ERROR } from "../../../src/shared/constants/errorMessages.js";
import { FakeUserRepository } from "../../mocks/FakeUserRepository.js";
describe("EventCreateSerivce", () => {
  let fakeEventRepository;
  let eventService;
  let fakeUserRepository;

  beforeEach(() => {
    fakeUserRepository = new FakeUserRepository();
    fakeEventRepository = new FakeEventRepository();
    eventService = new EventService(fakeEventRepository, fakeUserRepository);
  });

  it("should throw when timezone is invalid", async () => {
    try {
      await eventService.createEvent({
        ...validEvent,
        timezone: "Wrongtime zone",
      });
    } catch (err) {
      expect(err.message).to.equal(EVENT_ERROR.INVALID_TIMEZONE);
    }
  });

  it("Should throw when start date is after end date", async () => {
    fakeUserRepository.users = [{ _id: "1" }];

    try {
      await eventService.createEvent({
        ...validEvent,
        startDate: "12-09-2027",
        endDate: "11-09-2027",
      });
    } catch (err) {
      expect(err.message).to.equal(EVENT_ERROR.EVENT_START_MUST_BE_BEFORE_END);
    }
  });

  it("should throw an AppError when one or more participants do not exist", async () => {
    fakeUserRepository.users = [{ _id: "1" }];

    try {
      await eventService.createEvent(validEvent);
    } catch (err) {
      expect(err.message).to.equal(EVENT_ERROR.INVALID_PARTICIPANTS);
    }
  });

  it("Should throw when start date is in the past", async () => {
    try {
      await eventService.createEvent({
        ...validEvent,
        startDate: "13-09-2025",
        endDate: "17-10-2025",
      });
    } catch (err) {
      expect(err.message).to.equal(EVENT_ERROR.EVENT_CANNOT_START_IN_THE_PAST);
    }
  });

  it("should create an event successfully", async () => {
    fakeUserRepository.users = [
      {
        _id: "1",
        name: "Sarjun",
      },
      {
        _id: "2",
        name: "John",
      },
    ];

    fakeEventRepository.event = eventDocument;

    const result = await eventService.createEvent(validEvent);

    expect(result).to.deep.equal(expectedEventResponse);
  });
});

describe("Event Fetch Service", () => {
  let fakeEventRepository;
  let eventService;
  let fakeUserRepository;

  beforeEach(() => {
    fakeUserRepository = new FakeUserRepository();
    fakeEventRepository = new FakeEventRepository();
    eventService = new EventService(fakeEventRepository, fakeUserRepository);
  });

  it("should throw an error when the provided user ID is invalid", () => {
    fakeUserRepository.users = [
      {
        userId: 1,
        name: "Sarjun",
      },
      {
        userId: 2,
        name: "Lep",
      },
    ];

    let invalidUserId = 3;
    try {
      eventService.getEvents(invalidUserId);
    } catch (err) {
      expect(err.message).to.equal(USER_ERROR.INVALID_USER)
    }
  });


   it("should return all events when events exist", async () => {
    fakeUserRepository.users = [
      {
        userId: 1,
        name: "Sarjun",
      },
      {
        userId: 2,
        name: "Lep",
      },
    ];
    let validUserId=1
    
      const events = await eventService.getEvents(validUserId);

      expect(events).to.deep.equal(eventDocument)
    
  });
});
