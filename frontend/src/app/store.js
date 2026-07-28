import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../store/userSlice";


const reduxStore = configureStore({
    reducer:{
        users:userReducer
    }
})

export default reduxStore