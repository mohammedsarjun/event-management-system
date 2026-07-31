import { useEffect } from "react";
import "./EventDetail.css";
import { useDispatch, useSelector } from "react-redux";
import { getAllTimezones, IsoToTimezone } from "../../../../lib/date";
import { useState } from "react";
import { useMemo } from "react";
import { setTimezone } from "../../../../store/eventSlice";
import DropdownMenu from "../../../../ui/DropdownMenu";
import EventDetailCard from "../EventDetailCard/EventDetailCard";
import Lists from "../../../../ui/Lists";
const EventDetail = () => {
  let events = useSelector((state) => state.events.events);
  const timezones = getAllTimezones();
  const [selectedTimezone, setSelectedTimezone] = useState(timezones[0].value);
  const [isTimezoneDropdownOpen, setIsTimezoneDropdownOpen] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setTimezone(selectedTimezone));
  }, [selectedTimezone]);

  const formattedEvents = useMemo(() => {
    return events.map((event) => {
      const start = IsoToTimezone(event.startsAt, selectedTimezone);
      const end = IsoToTimezone(event.endsAt, selectedTimezone);

      const created = IsoToTimezone(event.createdAt, selectedTimezone);
      const updated = IsoToTimezone(event.updatedAt, selectedTimezone);

      return {
        ...event,
        startDate: start.formattedDate,
        startTime: start.formattedTime,
        endDate: end.formattedDate,
        endTime: end.formattedTime,
        createdAtDate: created.formattedDate,
        createdAtTime: created.formattedTime,
        updatedAtDate: updated.formattedDate,
        updatedAtTime: updated.formattedTime,
      };
    });
  }, [events, selectedTimezone]);


  function toggleDropdown() {
    setIsTimezoneDropdownOpen((prev) => !prev);
  }
  return (
    <div className="event-detail-wrap">
      <h2 className="">Events</h2>
      <div className="">
        <p className="field-label">View in Timezone</p>

        <DropdownMenu
          title={selectedTimezone}
          handleDropdownClick={() => toggleDropdown()}
          isDropdownActive={isTimezoneDropdownOpen}
          closeDropdown={() => toggleDropdown()}
        >
          <Lists
            data={timezones}
            placeholder="Search timezone"
            onClick={(item) => {
              setSelectedTimezone(item.value);
              toggleDropdown();
            }}
            selected={selectedTimezone}
          />
        </DropdownMenu>
      </div>
      <EventDetailCard eventDetail={formattedEvents}></EventDetailCard>
    </div>
  );
};

export default EventDetail;
