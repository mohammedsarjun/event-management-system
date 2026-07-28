export const validEvent={
    title:"eventName",
    participants:["userId1","userid2"],
    timezone:"Asia/Kolkata",
    startDate:"30-11-2026",
    endDate:"29-12-2026",
    startHour:"09",
    startMinute:"40",
    startMeridiem:"AM",
    endHour:"11",
    endMinute:"30",
    endMeridiem:"PM"
}

// event.fixture.js

export const  eventDocument = {
  _id: "event1",
  title: "Meeting",
  startsAt: new Date(),
  endsAt: new Date(),
  timezone: "Asia/Kolkata",
  participants: [
    {
      _id: "1",
      name: "Sarjun",
    },
    {
      _id: "2",
      name: "John",
    },
  ],
};

export const expectedEventResponse = {
  title: "Meeting",
  startsAt: eventDocument.startsAt,
  endsAt: eventDocument.endsAt,
  timezone: "Asia/Kolkata",
  participants: [
    {
      participantId: "1",
      name: "Sarjun",
    },
    {
      participantId: "2",
      name: "John",
    },
  ],
};