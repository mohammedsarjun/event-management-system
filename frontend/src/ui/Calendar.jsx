import React, { useState } from "react";
import "./styles/Calendar.css";
import {
  FaRegArrowAltCircleLeft,
  FaRegArrowAltCircleRight,
} from "react-icons/fa";

const Calendar = ({ onSelect, minDate }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const [selectedDate, setSelectedDate] = useState(null);

  const cells = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }

  function nextMonth() {
    setCurrentDate(new Date(year, month + 1, 1));
  }

  function previousMonth() {
    setCurrentDate(new Date(year, month - 1, 1));
  }
  return (
    <div className="calender-wrapper">
      <div className="calendar-header">
        <FaRegArrowAltCircleLeft onClick={previousMonth}>
          {" "}
        </FaRegArrowAltCircleLeft>

        <h2>
          {monthName} {year}
        </h2>

        <FaRegArrowAltCircleRight
          onClick={nextMonth}
        ></FaRegArrowAltCircleRight>
      </div>

      <div class="weekdays">
        <div>Sun</div>
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
      </div>

      <div class="days">
        {cells.map((day, index) => {
          const today = new Date();

          today.setHours(0, 0, 0, 0);

          const currentCellDate = day ? new Date(year, month, day) : null;

          const isPastDate = currentCellDate && currentCellDate < today;

          const isToday =
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear();

          const isSelected =
            day &&
            `${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}` ==
              selectedDate;

          const isBeforeMinDate =
            day &&
            minDate &&
            new Date(year, month, day) <
              new Date(
                minDate.getFullYear(),
                minDate.getMonth(),
                minDate.getDate(),
              );

          return (
            <div
              key={index}
              className={`day ${day ? "" : "empty"} ${isToday ? "today" : ""} ${isSelected ? "selected" : ""} ${(isBeforeMinDate || isPastDate) ? "day-disabled" : ""}`}
              onClick={() => {
                if (!day || isBeforeMinDate) return;
                setSelectedDate(
                  `${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}`,
                );
                onSelect && onSelect(new Date(year, month, day));
              }}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;
