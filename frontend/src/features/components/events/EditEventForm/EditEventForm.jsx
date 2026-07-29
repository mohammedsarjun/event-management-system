import React from "react";
import { RxCross2 } from "react-icons/rx";
import useEditEventForm from "../../../hooks/events/userEditEventForm";
import "./EditEventForm.css";
import useEditEvent from "../../../hooks/events/useEditEvent";
import DropdownMenu from "../../../../ui/DropdownMenu";
import Lists from "../../../../ui/Lists";
import Calendar from "../../../../ui/Calendar";
import TimePicker, { formatTime } from "../../../../ui/TimePicker";
import { useState } from "react";
import {
  formatDateForDisplay,
  getAllTimezones,
  IsoToTimezone,
} from "../../../../lib/date";
import { useSelector } from "react-redux";
import { useMemo } from "react";
import { useEffect } from "react";


const EditEventForm = ({ editModalData, toggleModal }) => {
  let reduxUsers = useSelector((state) => state.users.users);
  let selectedUser = useSelector((state) => state.users.selectedUser);

  let events = useSelector((state) => state.events.events);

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
    clearForm,
  } = useEditEventForm();

  useEffect(() => {
    async function fetchUpdatingEvent() {
      console.log(String(events))
      console.log("updatung evebt")
    }
  }, [events]);

  const parseTime = (isoString, timezone) => {
    const { formattedTime } = IsoToTimezone(isoString, timezone);

    const [time, meridiem] = formattedTime.split(" ");
    const [hour, minute] = time.split(":");

    return { hour: Number(hour), minute: Number(minute), meridiem };
  };

  useEffect(() => {
    if (!editModalData) return;

    const { title, profiles, timezone, startsAt, endsAt } = editModalData;

    const startDate = new Date(startsAt);
    const endDate = new Date(endsAt);

    startDate.setUTCHours(0, 0, 0, 0);
    endDate.setUTCHours(0, 0, 0, 0);

    setTitle(title);

    setProfiles(profiles);
    setTimezone(timezone);

    setStartDate(startDate);
    setEndDate(endDate);

    setStartTime(parseTime(startsAt, timezone));
    setEndTime(parseTime(endsAt, timezone));
  }, [editModalData]);

  useEffect(() => {

    console.log(events.filter((event)=>event._id==editModalData.eventId))
    console.log("below events")
  }, [events]);

  const { update, isSubmitButtonloading } = useEditEvent();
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

  const timezones = getAllTimezones();

  const handleEditEvent = () => {
    submit(async (eventData) => {
      await update(editModalData.eventId, eventData, clearForm);
      setProfiles({});
      toggleModal();
    });
  };

  return (
    <div className=" modal-overlay" style={{ overflow: "scroll" }}>
      <div className="edit-event-form-wrap">
        <div className="modal-header flex ">
          <h2>Edit Event</h2>

          <RxCross2
            style={{ fontSize: "28px" }}
            onClick={toggleModal}
          ></RxCross2>
        </div>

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
            title={
              profiles.map((profile) => profile.value).join(",") ||
              "Select profile"
            }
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
                    setStartTime((prev) => ({
                      ...prev,
                      hour,
                      minute,
                      meridiem,
                    }));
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
              {errors.endDate && (
                <p className="field-error">{errors.endDate}</p>
              )}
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
              {errors.endTime && (
                <p className="field-error">{errors.endTime}</p>
              )}
            </div>
          </div>
        </div>

        <button
          className={`edit-event-btn ${isSubmitButtonloading ? "disabled" : ""}`}
          disabled={isSubmitButtonloading}
          onClick={handleEditEvent}
        >
          {isSubmitButtonloading ? "Editing..." : "Edit Event"}
        </button>
      </div>
    </div>
  );
};

export default EditEventForm;
