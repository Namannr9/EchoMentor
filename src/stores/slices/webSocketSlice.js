import { createSlice } from "@reduxjs/toolkit";

const websocketSlice = createSlice({
  name: "websocket",
  initialState: {
    messages: null,
  },
  reducers: {
    messageReceived: (state, action) => {
      console.log("we are updateing state for message ",action.payload)
      state.messages = action.payload;
    },
  },
});

export const { messageReceived } = websocketSlice.actions;

export default websocketSlice.reducer;
