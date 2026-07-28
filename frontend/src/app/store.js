import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../store/userSlice.js";
import eventReducer from "../store/eventSlice.js"

const reduxStore = configureStore({
    reducer:{
        users:userReducer,
        events:eventReducer
    }
})

export default reduxStore