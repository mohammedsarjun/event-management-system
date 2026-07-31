import eventLog from "../model/EventLog.js";

class EventLogRepository {
  #model;
  constructor() {
    this.#model = eventLog;
  }

  async createEventLog(eventLog) {
    return this.#model.create(eventLog);
  }

  async findByEventId(eventId) {
    return this.#model
      .find({ eventId })
      .sort({ createdAt: -1 })
      .populate("after.participants")
      .populate("before.participants")
      .populate("updatedBy");
  }
}

export default EventLogRepository;
