import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isServerReachable: true,
};
const connectionSlice = createSlice({
  name: "connectionSlice",
  initialState,
  reducers: {
    setServerReachable(state, action) {
      state.isServerReachable = action.payload;
    },
  },
});

export const { setServerReachable } = connectionSlice.actions;
export default connectionSlice.reducer;
