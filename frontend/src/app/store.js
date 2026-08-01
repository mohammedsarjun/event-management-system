import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../store/userSlice.js";
import eventReducer from "../store/eventSlice.js";
import connectionSlice from "../store/connectionSlice.js"
const reduxStore = configureStore({
  reducer: {
    users: userReducer,
    events: eventReducer,
    connection:connectionSlice
  },
});

export default reduxStore;
