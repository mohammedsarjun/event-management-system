// hooks/useFetchEvents.js
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEvents as fetchEventsApi } from "../../../services/eventService";
import { setEvents } from "../../../store/eventSlice";
import toast from "react-hot-toast";

export default function useFetchEvents() {
  const dispatch = useDispatch();
  const selectedUser = useSelector((state) => state.users.selectedUser);

  useEffect(() => {
    async function fetchEvents() {
      try {
        if (selectedUser) {
          const response = await fetchEventsApi(selectedUser);
          const events = response.data;
          console.log(events)
        
          dispatch(setEvents(events));
        }
      } catch (err) {
        toast.error(err.message);
      }
    }

    fetchEvents();
  }, [selectedUser]);
}
