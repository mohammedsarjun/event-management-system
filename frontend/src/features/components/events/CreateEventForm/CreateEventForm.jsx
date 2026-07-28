import React, { useState } from "react";
import "./CreateEventForm.css";
import DropdownMenu from "../../../../ui/DropdownMenu";
import Lists from "../../../../ui/Lists";
import Calendar from "../../../../ui/Calendar";
import TimePicker, { formatTime } from "../../../../ui/TimePicker";
import useCreateEventForm from "../../../hooks/events/useCreateEventForm";
import useCreateEvent from "../../../hooks/events/useCreateEvent";
import { formatDateForDisplay, getAllTimezones } from "../../../../lib/date";
import { useCallback } from "react";
import { useSelector } from "react-redux";
import { useMemo } from "react";

const CreateEventForm = () => {
  let reduxUsers = useSelector((state) => state.users.users);

  const users = useMemo(
    () =>
      reduxUsers.map(({ userId, name, ...rest }) => ({
        ...rest,
        value: name,
        itemId: userId,
      })),
    [reduxUsers],
  );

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
    submit,
    clearError,
    clearForm
  } = useCreateEventForm();
  const { create, isSubmitButtonloading } = useCreateEvent();
  const [openField, setOpenField] = useState("");

  const toggleField = (field) => {
    setOpenField(openField === field ? "" : field);
  };

  const closeField = () => {
    setOpenField("");
  };

  const toggleItem = (items, item) => {
    const exists = items.some((current) => current.itemId === item.itemId);

    return exists
      ? items.filter((current) => current.itemId !== item.itemId)
      : [...items, item];
  };

  const timezones = getAllTimezones()



  const handleCreateEvent = () => {
       
    submit(async (eventData) => {

      await create(eventData,clearForm);
    });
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
            clearError("title");
            setTitle(e.target.value);
          }}
        />
        {errors?.title && <p className="field-error">{errors?.title}</p>}
      </div>

      <div className="form-field">
        <p className="field-label">Profiles</p>
        <DropdownMenu
          title={profiles.map((profile)=>profile.value).join(",") || "Select profile"}
          handleDropdownClick={() => toggleField("profiles")}
          isDropdownActive={openField === "profiles"}
          closeDropdown={closeField}
        >
          <Lists
            data={users}
            placeholder="Search profile"
            onClick={(item) => {
              clearError("profiles");
              setProfiles?.((prev) => toggleItem(prev, item));
        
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
            data={timezones}
            placeholder="Search timezone"
            onClick={(item) => {
              clearError("timezone");
              setTimezone(item.value);
              closeField();
            }}
            selected={timezone}
            
          />
        </DropdownMenu>
        {errors.timezone && <p className="field-error">{errors.timezone}</p>}
      </div>

      <div className="form-field">
        <p className="field-label">Start</p>
        <div className="date-time-row">
          <div className="date-time-col">
            <DropdownMenu
              title={formatDateForDisplay(startDate) || "Select date"}
              handleDropdownClick={() => toggleField("startDate")}
              isDropdownActive={openField === "startDate"}
              closeDropdown={closeField}
            >
              <Calendar
                onSelect={(date) => {
                  clearError("startDate");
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
                onChange={(hour, minute, meridiem) => {
                  setStartTime((prev) => ({ ...prev, hour, minute, meridiem }));
                  clearError("startTime");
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
              title={formatDateForDisplay(endDate) || "Select date"}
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
                  clearError("endDate");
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
                onChange={(hour, minute, meridiem) => {
                  setEndTime((prev) => ({ ...prev, hour, minute, meridiem }));
                  clearError("endTime");
                }}
              />
            </DropdownMenu>
            {errors.endTime && <p className="field-error">{errors.endTime}</p>}
          </div>
        </div>
      </div>

      <button
        className={`create-event-btn ${isSubmitButtonloading ? "disabled" : ""}`}
        disabled={isSubmitButtonloading}
        onClick={handleCreateEvent}
      >
        {isSubmitButtonloading ? "Creating..." : "Create Event"}
      </button>
    </div>
  );
};

export default CreateEventForm;
