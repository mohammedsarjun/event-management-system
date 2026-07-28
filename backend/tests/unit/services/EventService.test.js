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
