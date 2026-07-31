import "./EventDetailCard.css";
import { useState } from "react";
import { useEffect } from "react";
import { LuUsers } from "react-icons/lu";
import { FaCalendarAlt, FaClock } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { TbNotes } from "react-icons/tb";
import EditEventForm from "../EditEventForm/EditEventForm";
import EventLog from "../EventLog/EventLog";
import { useSelector } from "react-redux";
const EventDetailCard = ({ eventDetail }) => {
  useEffect(() => {
    setCurrentPage(1);
  }, [eventDetail]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editModalData, setEditModalData] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);
  const [viewLogEventId, setViewLogEventId] = useState(null);
  const itemsPerPage = 2;
  const selectedUser= useSelector((state)=>state.users.selectedUser)
  const totalPages = Math.ceil(eventDetail.length / itemsPerPage);

  const paginatedEvents = eventDetail.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleViewLog = (eventDetail) => {
    setViewLogEventId(eventDetail._id);
    handleViewLogToggle();
  };

  const handleViewLogToggle = () => {
    setIsLogModalOpen((prev) => !prev);
  };

  const handleEditModal = (eventData) => {
    setEditModalData({
      eventId: eventData._id,
      title: eventData.title,
      profiles: eventData.participants.map((participant) => ({
        value: participant.name,
        itemId: participant._id,
      })),
      timezone: eventData.timezone,
      startsAt: eventData.startsAt,
      endsAt: eventData.endsAt,
      startDate: eventData.startDate,
      startTime: eventData.startTime,
      endDate: eventData.endDate,
      endTime: eventData.endTime,
    });

    setIsEditModalOpen(true);
  };

  const handleModalToggle = () => {
    setIsEditModalOpen((prev) => !prev);
  };

  return (
    <>
      <div className="event-container">
        {paginatedEvents.length ? (
          paginatedEvents.map((detail, i) => {
            const usersName = detail.participants
              .map((participant) => participant.name)
              .join(",");

            return (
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
                      <p>End {detail.endDate}</p>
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
                  <button
                    className="edit-btn flex"
                    onClick={() => handleEditModal(detail)}
                  >
                    <MdEdit></MdEdit>
                    <p>Edit</p>
                  </button>
                  <button
                    className="log-btn flex"
                    onClick={() => handleViewLog(detail)}
                  >
                    <TbNotes></TbNotes>
                    <p>View Logs</p>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <>
            {" "}
            <div className="event-card-wrap not-found-wapper">
              <h1>{selectedUser?"Events Not Fount":"Select User"}</h1>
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

      {isEditModalOpen && (
        <EditEventForm
          editModalData={editModalData}
          toggleModal={handleModalToggle}
        ></EditEventForm>
      )}
      {isLogModalOpen && (
        <EventLog
          eventId={viewLogEventId}
          toggleModal={handleViewLogToggle}
        ></EventLog>
      )}
    </>
  );
};

export default EventDetailCard;
