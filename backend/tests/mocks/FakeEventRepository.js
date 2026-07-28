import { eventDocument } from "../fixtures/event.fixture.js";

export class FakeEventRepository {
  constructor() {
    this.events = [eventDocument];
  }

  createEvent(event) {
    return event;
  }

  async findByEventId(id) {
    return this.event;
  }

  async findByUserId(userId) {

    return this.events.find((event) =>
      event.participants.some((participant) => participant._id == userId),
    );

    
  }
}
