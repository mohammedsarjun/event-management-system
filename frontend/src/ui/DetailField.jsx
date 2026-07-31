import "./styles/DetailField.css";
import { IsoToTimezone } from "../lib/date";
import { useSelector } from "react-redux";
const DetailField = ({ label, value, isHighlighted, highlightColor }) => {
  const selectedTimezone = useSelector(
    (state) => state.events.selectedTimezone,
  );

  value = Array.isArray(value)
    ? value.map((item) => item.name).join(", ")
    : value;
  const date = new Date(value);

  if (!isNaN(date.getTime())) {
    const { formattedDate, formattedTime } = IsoToTimezone(
      value,
      selectedTimezone,
    );
    value = `${formattedDate} ${formattedTime}`;
  }
  return (
    <div style={{ marginBottom: "10px" }}>
      <div className="label">
        <p>{label}</p>
      </div>

      <div
        className={`value ${isHighlighted ? highlightColor : "default-field-color"}`}
      >
        <p>{value}</p>
      </div>
    </div>
  );
};

export default DetailField;
