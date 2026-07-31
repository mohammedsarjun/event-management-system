import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  events: [],
  selectedTimezone: null,
};
const eventSlice = createSlice({
  name: "eventSlice",
  initialState,
  reducers: {
    setEvents(state, action) {
      state.events = action.payload;
    },

    addEvent(state, action) {
      state.events.push(action.payload);
    },

    editEvent(state, action) {
      const updatedEvent = action.payload;
      const index = state.events.findIndex(
        (event) => event._id === updatedEvent._id,
      );
      if (index !== -1) {
        state.events[index] = updatedEvent;
      }
    },

    setTimezone(state, action) {
      state.selectedTimezone = action.payload;
    },
  },
});

export const { setEvents, addEvent, editEvent, setTimezone } =
  eventSlice.actions;
export default eventSlice.reducer;
