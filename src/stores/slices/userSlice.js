import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import instance from "../../Api/apiConfigs";

export const getUser = createAsyncThunk(
  "/user/get-user",
  async ({ userId }, { rejectWithValue }) => {
    try {
      const response = await instance.get(`/user/get-user/${userId}/`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Define the initial state
const initialState = {
  userDetail: null,
  userDetailLoading: false,
  userDetailError: null,
};

// Create the slice
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {

    // Add reducers for getUser
    builder.addCase(getUser.pending, (state) => {
      state.userDetailLoading = true;
      state.userDetailError = null;
    });
    builder.addCase(getUser.fulfilled, (state, action) => {
      state.userDetailLoading = false;
      state.userDetail = action.payload;
    });
    builder.addCase(getUser.rejected, (state, action) => {
      state.userDetailLoading = false;
      state.userDetailError = action.payload;
    });
  },
});

export default userSlice.reducer;
