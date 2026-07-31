import "./EventLogCard.css";
import { IsoToTimezone } from "../../../../lib/date";
import DetailField from "../../../../ui/DetailField";
import { FaClock } from "react-icons/fa";
const EventLogCard = ({ log }) => {
  const beforeKeys = log.action == "UPDATE" ? Object.keys(log.before) : null;
  const afterKeys = Object.keys(log.after);
  return (
    <div className="event-log-card">
      <div className="update-detail">
        {log.action == "CREATE" ? "Admin" : log.updatedBy}{" "}
        {log.action == "CREATE" ? "Created" : "Updated"} the event
      </div>
      <div className=" updated-time-wrap">
        <FaClock />

        <div className="update-time">
          <p>
            {IsoToTimezone(log.createdAt).formattedDate}{" "}
            {IsoToTimezone(log.createdAt).formattedTime}
          </p>
        </div>
      </div>

      <div class="line"></div>
      <div className="flex diff-wrapper">
        {log.action == "UPDATE" && (
          <div className="previous">
            <h3>Previous</h3>

            {beforeKeys &&
              beforeKeys.map((key, i) => (
                <DetailField
                  key={i}
                  label={key.toUpperCase()}
                  value={log.before[key].value}
                  isHighlighted={log.before[key].isHighlighted}
                  highlightColor={"detail-field-red"}
                ></DetailField>
              ))}
          </div>
        )}

        {
          <div className="updated">
            <h3>Updated</h3>

            {afterKeys &&
              afterKeys.map((key, i) => (
                <DetailField
                  key={i}
                  label={key.toUpperCase()}
                  value={log.after[key].value}
                  isHighlighted={log.after[key].isHighlighted}
                  highlightColor={"detail-field-green"}
                ></DetailField>
              ))}
          </div>
        }
      </div>
    </div>
  );
};

export default EventLogCard;
