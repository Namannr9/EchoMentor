import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import websocketReducer from "./slices/webSocketSlice";
import expertsSlice from "./slices/expertsSlice";
import userSlice from "./slices/userSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    expert: expertsSlice,
    websocket: websocketReducer,
    user: userSlice,
  },
});

export default store;
