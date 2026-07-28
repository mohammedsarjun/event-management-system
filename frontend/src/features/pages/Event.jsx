import React from "react";
import CreateEventForm from "../components/events/CreateEventForm/CreateEventForm";
import EventDetail from "../components/events/EventDetail/EventDetail";
import "./Event.css"
const EventPage = () => {
  return (
    <>
      <div className="container-wrap">
        <div className="container">
        <CreateEventForm></CreateEventForm>
        <EventDetail></EventDetail>
        </div>
      </div>
    </>
  );
};

export default EventPage;
