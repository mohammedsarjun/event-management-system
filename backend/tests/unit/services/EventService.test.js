import AppError from "../../../src/shared/errors/AppError.js";
import { eventDocument, expectedEventResponse, validEvent } from "../../fixtures/event.fixture.js";
import { expect } from "chai";
import EventService from "../../../src/service/EventService.js";
import { FakeEventRepository } from "../../mocks/FakeEventRepository.js";
import { EVENT_ERROR } from "../../../src/shared/constants/errorMessages.js";
import { FakeUserRepository } from "../../mocks/FakeUserRepository.js";
describe("EventSerivce", () => {
  let fakeEventRepository;
  let eventService;
  let fakeUserRepository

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
    try {
      await eventService.createEvent({
        ...validEvent,
        startDate: "2026-09-13",
        endDate: "2026-09-12",
      });
    } catch (err) {
      expect(err.message).to.equal(EVENT_ERROR.EVENT_START_MUST_BE_BEFORE_END);
    }
  });

  it("Should throw when start date is after end date", async () => {
    try {
      await eventService.createEvent({
        ...validEvent,
        startDate: "2026-09-13",
        endDate: "2026-09-12",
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
