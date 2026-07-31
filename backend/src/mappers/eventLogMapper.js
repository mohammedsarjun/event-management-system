function toEventSnapshot(event) {
  return {
    title: event.title,
    participants: event.participants.map((participant) => participant._id),
    startsAt: event.startsAt,
    endsAt: event.endsAt,
  };
}

function toEventLog(
  eventId,
  userId,
  actionType,
  beforeEventSnapshot,
  afterEventSnapshot,
) {
  return {
    eventId: eventId,
    updatedBy: userId,
    action: actionType == "UPDATE" ? "UPDATE" : "CREATE",
    before: beforeEventSnapshot,
    after: afterEventSnapshot,
  };
}
function doesFieldModified(before, after, field) {
  if (field === "participants") {
    const beforeIds = before[field]
      .map((p) => p._id.toString())
      .sort()
      .join(",");

    const afterIds = after[field]
      .map((p) => p._id.toString())
      .sort()
      .join(",");

    return beforeIds !== afterIds;
  }

  if (field === "startsAt" || field === "endsAt") {
    return before[field].getTime() !== after[field].getTime();
  }

  return before[field] !== after[field];
}
function toField(before, after, field, value, action) {
  return {
    value,
    isHighlighted:
      action == "UPDATE" ? doesFieldModified(before, after, field) : null,
  };
}

function toEventLogResponse(log) {
  return {
    action: log.action,
    updatedBy: log.action == "UPDATE" ? log.updatedBy.name : null,
    before:
      log.action == "UPDATE"
        ? {
            title: toField(
              log.before,
              log.after,
              "title",
              log.before.title,
              log.action,
            ),
            participants: toField(
              log.before,
              log.after,
              "participants",
              log.before.participants,
              log.action,
            ),
            startsAt: toField(
              log.before,
              log.after,
              "startsAt",
              log.before.startsAt,
              log.action,
            ),
            endsAt: toField(
              log.before,
              log.after,
              "endsAt",
              log.before.endsAt,
              log.action,
            ),
          }
        : null,
    after: {
      title: toField(
        log.before,
        log.after,
        "title",
        log.after.title,
        log.action,
      ),
      participants: toField(
        log.before,
        log.after,
        "participants",
        log.after.participants,
        log.action,
      ),
      startsAt: toField(
        log.before,
        log.after,
        "startsAt",
        log.after.startsAt,
        log.action,
      ),
      endsAt: toField(
        log.before,
        log.after,
        "endsAt",
        log.after.endsAt,
        log.action,
      ),
    },

    createdAt: log.createdAt,
    updatedAt: log.updatedAt,
  };
}
export { toEventSnapshot, toEventLog, toEventLogResponse };
