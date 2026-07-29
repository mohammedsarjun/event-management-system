import React from "react";
import { FaCalendarAlt } from "react-icons/fa";

const EventLogCard = () => {
  return (
    <div> 
      <div className="updated-time-wrap flex">
        <FaCalendarAlt />

        <div className="updated-date">
          <p>Start {detail.startDate}</p>
          <div className="update-time flex">
            <FaClock></FaClock>
            <p>{detail.startTime}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventLogCard;
