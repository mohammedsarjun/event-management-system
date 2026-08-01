import "./EventLog.css";
import useEventLog from "../../../hooks/events/useEventLog";
import { useEffect } from "react";
import { RxCross2 } from "react-icons/rx";
import EventLogCard from "../EventLogCard/EventLogCard";
const EventLog = ({ eventId, toggleModal }) => {
  const { fetchLogs, logs, loading } = useEventLog();

  useEffect(() => {
    fetchLogs(eventId);
  }, [eventId]);
  return (
    <div className="modal-overlay">
      <div className="event-log-wrap " style={{ overflow: "scroll" }}>
        <div className="modal-header flex ">
          <h2>Edit Event</h2>

          <RxCross2
            style={{ fontSize: "28px" }}
            onClick={toggleModal}
          ></RxCross2>
        </div>
        {loading ? (
          <h1 style={{ textAlign: "center" }}>Loading...</h1>
        ) : logs?.length ? (
          logs.map((log, i) => <EventLogCard key={i} log={log} />)
        ) : (
          <h1 style={{ textAlign: "center" }}>Event Log Not Found</h1>
        )}
      </div>
    </div>
  );
};

export default EventLog;
