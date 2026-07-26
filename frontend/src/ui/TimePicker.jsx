import React, { useEffect, useState } from "react";
import "./styles/TimePicker.css";

function padNumber(num) {
  return String(num).padStart(2, "0");
}

export function formatTime(time) {
  if (!time) return "";
  return `${time.hour}:${padNumber(time.minute)} ${time.meridiem}`;
}

const TimePicker = ({ value, onChange }) => {
  const [hour, setHour] = useState(value ? value.hour : 12);
  const [minute, setMinute] = useState(value ? value.minute : 0);
  const [meridiem, setMeridiem] = useState(value ? value.meridiem : "AM");

  useEffect(() => {
    onChange(hour, minute, meridiem);
  }, [hour, minute, meridiem]);

  const updateTime = (changes) => {
    if (changes.hour) {
      setHour(changes.hour);
    }

    if (changes.minute) {
      setMinute(changes.minute);
    }

    if (changes.meridiem) {
      setMeridiem(changes.meridiem);
    }
  };

  const handleHourChange = (e) => {
    const typedHour = Number(e.target.value);
    if (Number.isNaN(typedHour)) return;

    const clampedHour = Math.min(12, Math.max(1, typedHour));
    updateTime({ hour: clampedHour });
  };

  const handleMinuteChange = (e) => {
    const typedMinute = Number(e.target.value);
    if (Number.isNaN(typedMinute)) return;

    const clampedMinute = Math.min(59, Math.max(0, typedMinute));
    updateTime({ minute: clampedMinute });
  };

  return (
    <div className="time-picker">
      <div className="time-picker-inputs">
        <input
          type="number"
          className="time-input"
          value={padNumber(hour)}
          onChange={handleHourChange}
          min={1}
          max={12}
        />
        <span className="time-separator">:</span>
        <input
          type="number"
          className="time-input"
          value={padNumber(minute)}
          onChange={handleMinuteChange}
          min={0}
          max={59}
        />
      </div>

      <div className="meridiem-toggle">
        <button
          type="button"
          className={meridiem === "AM" ? "active" : ""}
          onClick={() => updateTime({ meridiem: "AM" })}
        >
          AM
        </button>
        <button
          type="button"
          className={meridiem === "PM" ? "active" : ""}
          onClick={() => updateTime({ meridiem: "PM" })}
        >
          PM
        </button>
      </div>
    </div>
  );
};

export default TimePicker;
