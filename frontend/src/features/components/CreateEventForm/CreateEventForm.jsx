import React, { useState } from "react";
import "./CreateEventForm.css";
import DropdownMenu from "../../../ui/DropdownMenu";
import Lists from "../../../ui/Lists";
import Calendar from "../../../ui/Calendar";
import TimePicker, { formatTime } from "../../../ui/TimePicker";
import useCreateEventForm from "../../hooks/useCreateEventForm";

const profileOptions = [
  { value: "Sarjun M S" },
  { value: "Team Account" },
  { value: "Guest Profile" },
];

const timezoneOptions = [
  { value: "IST (India Standard Time)" },
  { value: "GMT (Greenwich Mean Time)" },
  { value: "EST (Eastern Standard Time)" },
  { value: "PST (Pacific Standard Time)" },
];

function formatDate(date) {
  if (!date) return "";
  return date.toLocaleDateString("default", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const CreateEventForm = () => {
  const {
    title,
    setTitle,
    profiles,
    setProfiles,
    timezone,
    setTimezone,
    startDate,
    setStartDate,
    startTime,
    setStartTime,
    endDate,
    setEndDate,
    endTime,
    setEndTime,
    errors,
    setErrors,
    submit,
  } = useCreateEventForm();

  const [openField, setOpenField] = useState("");

  const toggleField = (field) => {
    setOpenField(openField === field ? "" : field);
  };

  const closeField = () => {
    setOpenField("");
  };

  const handleCreateEvent = () => {
    submit((eventData) => {
      console.log("event created", eventData);
    });
  };

  const removeError = (field) => {
    setErrors((prevErrors) => ({
      ...prevErrors,
      [field]: "",
    }));
  };

  return (
    <div className="create-event-form-wrap">
      <h2>Create Event</h2>

      <div className="form-field">
        <p className="field-label">Event Title</p>
        <input
          type="text"
          className="title-input"
          placeholder="Add event title"
          value={title}
          maxLength={20}
          onChange={(e) => {
            removeError("title");
            setTitle(e.target.value);
          }}
        />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="form-field">
        <p className="field-label">Profiles</p>
        <DropdownMenu
          title={profiles.join(",") || "Select profile"}
          handleDropdownClick={() => toggleField("profiles")}
          isDropdownActive={openField === "profiles"}
          closeDropdown={closeField}
        >
          <Lists
            data={profileOptions}
            placeholder="Search profile"
            onClick={(item) => {
              removeError("profiles");
              setProfiles?.((prev) =>
                prev.includes(item.value)
                  ? prev.filter((profile) => profile !== item.value)
                  : [...prev, item.value],
              );

              closeField();
            }}
            selected={profiles}
          />
        </DropdownMenu>
        {errors.profiles && <p className="field-error">{errors.profiles}</p>}
      </div>

      <div className="form-field">
        <p className="field-label">Timezone</p>
        <DropdownMenu
          title={timezone || "Select timezone"}
          handleDropdownClick={() => toggleField("timezone")}
          isDropdownActive={openField === "timezone"}
          closeDropdown={closeField}
        >
          <Lists
            data={timezoneOptions}
            placeholder="Search timezone"
            onClick={(item) => {
              removeError("timezone");
              setTimezone(item.value);
              closeField();
            }}
          />
        </DropdownMenu>
        {errors.timezone && <p className="field-error">{errors.timezone}</p>}
      </div>

      <div className="form-field">
        <p className="field-label">Start</p>
        <div className="date-time-row">
          <div className="date-time-col">
            <DropdownMenu
              title={formatDate(startDate) || "Select date"}
              handleDropdownClick={() => toggleField("startDate")}
              isDropdownActive={openField === "startDate"}
              closeDropdown={closeField}
            >
              <Calendar
                onSelect={(date) => {
                  removeError("startDate");
                  setStartDate(date);
                  closeField();
                }}
              />
            </DropdownMenu>
            {errors.startDate && (
              <p className="field-error">{errors.startDate}</p>
            )}
          </div>

          <div className="date-time-col">
            <DropdownMenu
              title={startTime ? formatTime(startTime) : "Select time"}
              handleDropdownClick={() => toggleField("startTime")}
              isDropdownActive={openField === "startTime"}
              closeDropdown={closeField}
            >
              <TimePicker
                value={startTime}
                onChange={(hour,minute,meridiem) => {
                  setStartTime((prev)=>({...prev,hour,minute,meridiem}));
                  removeError("startTime");
                }}
              />

              
            </DropdownMenu>
            {errors.startTime && (
              <p className="field-error">{errors.startTime}</p>
            )}
          </div>
        </div>
      </div>

      <div className="form-field">
        <p className="field-label">End</p>
        <div className="date-time-row">
          <div className="date-time-col">
            <DropdownMenu
              title={formatDate(endDate) || "Select date"}
              handleDropdownClick={() => {
                toggleField("endDate");
              }}
              isDropdownActive={openField === "endDate"}
              closeDropdown={closeField}
            >
              <Calendar
                minDate={startDate}
                onSelect={(date) => {
                  setEndDate(date);
                  closeField();
                  removeError("endDate");
                }}
              />
            </DropdownMenu>
            {errors.endDate && <p className="field-error">{errors.endDate}</p>}
          </div>

          <div className="date-time-col">
            <DropdownMenu
              title={endTime ? formatTime(endTime) : "Select time"}
              handleDropdownClick={() => toggleField("endTime")}
              isDropdownActive={openField === "endTime"}
              closeDropdown={closeField}
            >
              <TimePicker
                value={endTime}
                 onChange={(hour,minute,meridiem) => {
                  setEndTime((prev)=>({...prev,hour,minute,meridiem}));
                  removeError("endTime");
                }}
              />
            </DropdownMenu>
            {errors.endTime && <p className="field-error">{errors.endTime}</p>}
          </div>
        </div>
      </div>

      <button className="create-event-btn" onClick={handleCreateEvent}>
        Create Event
      </button>
    </div>
  );
};

export default CreateEventForm;
