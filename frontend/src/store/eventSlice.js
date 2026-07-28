import { createSlice } from "@reduxjs/toolkit";


const initialState={
    events:[]
}
const eventSlice = createSlice({
    name:"eventSlice",
    initialState,
    reducers:{
        setEvents(state,action){
            state.events=action.payload
        },

        addEvent(state,action){
            state.push(action.payload)
        }
    }
})

export const {setEvents,addEvent} = eventSlice.actions
export default eventSlice.reducer