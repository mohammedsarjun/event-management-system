import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  selectedUser: "",
};
const userSlice = createSlice({
  name: "userSlice",
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.users = action.payload;
    },

    addUser: (state, action) => {
      state.users.push(action.payload);
    },

    setSelectedUser: (state, action) => {
      state.selectedUser = action.payload;
    },
  },
});

export const { setUser, addUser, setSelectedUser } = userSlice.actions;
export default userSlice.reducer;
