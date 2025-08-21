// authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk for fetching experts
export const getExperts = createAsyncThunk(
  "/user/get-experts",
  async ({ categories, pg, lt }, { rejectWithValue }) => {
    try {
      const data = {
        category: categories,
        page: pg,
        limit: lt,
      };
      const response = await instance.post("/user/get-experts", data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Async thunk for fetching a single expert by ID
export const getExpert = createAsyncThunk(
  "/user/get-expert",
  async ({ expertId }, { rejectWithValue }) => {
    try {
      const response = await instance.get(`/user/get-expert/${expertId}/`);
      //return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Define the initial state
const initialState = {
  res: null,
  loading: false,
  error: null,
  expertDetail: null,
  expertDetailLoading: false,
  expertDetailError: null,
};

// Create the slice
const expertSlice = createSlice({
  name: "expert",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Add reducers for getExperts
    builder.addCase(getExperts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getExperts.fulfilled, (state, action) => {
      state.loading = false;
      state.res = action.payload;
    });
    builder.addCase(getExperts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Add reducers for getExpert
    builder.addCase(getExpert.pending, (state) => {
      state.expertDetailLoading = true;
      state.expertDetailError = null;
    });
    builder.addCase(getExpert.fulfilled, (state, action) => {
      state.expertDetailLoading = false;
      state.expertDetail = action.payload;
    });
    builder.addCase(getExpert.rejected, (state, action) => {
      state.expertDetailLoading = false;
      state.expertDetailError = action.payload;
    });
  },
});

export default expertSlice.reducer;
