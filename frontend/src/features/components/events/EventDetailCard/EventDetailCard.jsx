import React from "react";
import "./EventDetailCard.css";
import { LuUsers } from "react-icons/lu";
import { FaCalendarAlt } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { TbNotes } from "react-icons/tb";
import { useState } from "react";
import { useEffect } from "react";

const EventDetailCard = ({ eventDetail }) => {


    useEffect(()=>{
        setCurrentPage(1)
    },[eventDetail])
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 2;

  const totalPages = Math.ceil(eventDetail.length / itemsPerPage);

  const paginatedEvents = eventDetail.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );
  return (
    <>
      <div className="event-container">
        {paginatedEvents.length ? (
          paginatedEvents.map((detail, i) => {
            const usersName = detail.participants
              .map((participant) => participant.name)
              .join(",");

            return (
              <>
                <div className="event-card-wrap" key={i}>
                  <div className="event-details">
                    <div className="user-details flex">
                      <LuUsers />
                      <p style={{ wordBreak: "break-word" }}>{usersName}</p>
                    </div>

                    <div className="start-time-wrap flex">
                      <FaCalendarAlt />

                      <div className="event-start-date">
                        <p>Start {detail.startDate}</p>
                        <div className="event-start-time flex">
                          <FaClock></FaClock>
                          <p>{detail.startTime}</p>
                        </div>
                      </div>
                    </div>

                    <div className="end-time-wrap flex">
                      <FaCalendarAlt />

                      <div className="event-end-date">
                        <p>Start {detail.endDate}</p>
                        <div className="event-start-time flex">
                          <FaClock></FaClock>
                          <p>{detail.endTime}</p>
                        </div>
                      </div>
                    </div>

                    <div className="end-time"></div>
                  </div>

                  <div class="line"></div>

                  <div className="timestamp">
                    <p>
                      Created {detail.createdAtDate} at {detail.createdAtTime}
                    </p>
                    <p>
                      Updated {detail.updatedAtDate} at{" "}
                      {detail.updatedAtTime}{" "}
                    </p>
                  </div>

                  <div class="line"></div>

                  <div className="action-btns flex">
                    <button className="edit-btn flex">
                      <MdEdit></MdEdit>
                      <p>Edit</p>
                    </button>
                    <button className="log-btn flex">
                      <TbNotes></TbNotes>
                      <p>View Logs</p>
                    </button>
                  </div>
                </div>
              </>
            );
          })
        ) : (
          <>
            {" "}
            <div className="event-card-wrap not-found-wapper">
              <h1>Events Not Fount</h1>
            </div>
          </>
        )}
      </div>
      <div className="pagination-wrapper flex">
        <button
          disabled={currentPage === 1}
          className={`${currentPage === 1 ? "disabled" : ""}`}
          onClick={() => setCurrentPage((page) => page - 1)}
        >
          Previous
        </button>

        <span>
          {currentPage} / {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          className={`${currentPage === totalPages ? "disabled" : ""}`}
          onClick={() => setCurrentPage((page) => page + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default EventDetailCard;
