import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  events: [],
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

      console.log(updatedEvent)
      console.log(index)
      if (index !== -1) {
        state.events[index] = updatedEvent;
      }
    },
  },
});

export const { setEvents, addEvent,editEvent } = eventSlice.actions;
export default eventSlice.reducer;
