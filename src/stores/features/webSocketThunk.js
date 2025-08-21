import { createAsyncThunk } from "@reduxjs/toolkit";
import { BACKEND_DOMAIN_WEBSOCKET } from "../../Api/apiConfigs";
import webSocketService from "../../Api/webSocketService";
import { messageReceived } from "../slices/webSocketSlice";

export const connectWebSocket = createAsyncThunk(
  `wss://${BACKEND_DOMAIN_WEBSOCKET}`,
  async (url, { dispatch }) => {
    webSocketService.connect(url, (data) => {
      // console.log("Web service connect function of thunk ",data)
      dispatch(messageReceived(data));
    });
  },
);

export const sendMessage = createAsyncThunk(
  `wss://${BACKEND_DOMAIN_WEBSOCKET}`,
  async (message) => webSocketService.sendMessage(message)
);
