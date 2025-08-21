// authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import instance from "../../Api/apiConfigs";

// Async thunk for logging in
export const login = createAsyncThunk(
  "/user/login",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await instance.post("/user/login", userData);
      if (response.status == 200) {
        localStorage.setItem("TOKEN", JSON.stringify(response.data.data.token));
        localStorage.setItem("USER", JSON.stringify(response.data.data.user));
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Async thunk for expert register
export const signupExpert = createAsyncThunk(
  "/expert/register",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await instance.post("/user/register", userData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Async thunk for expert register
export const signupUser = createAsyncThunk(
  "/user/register",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await instance.post("/user/register", userData);
      if (response.status == 200) {
        localStorage.setItem("X-AUTH-TOKEN", response.data.data.token);
      }
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const sendOtpMail = createAsyncThunk(
  "/user/send-otp-email",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await instance.post("/user/send-otp-email", userData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const verifyOtpMail = createAsyncThunk(
  "/user/verify-otp-email",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await instance.post("/user/verify-otp-email", userData);
      console.log(response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const verifyToken = createAsyncThunk(
  "/user/verify-token",
  async ({ rejectWithValue }) => {
    console.log('here running verification...')
    try {
      const response = await instance.get("/user/verify-token");
      console.log(response.data);
      return response.data;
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
  isAuthenticated: false,
};

// Create the slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setIsAuthenticated: (state, action) => {
      state.isAuthenticated = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(login.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      state.res = action.payload;
    });
    builder.addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Add reducers for pending, fulfilled, and rejected actions of expert signup
    builder.addCase(signupExpert.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.res = null;
    });
    builder.addCase(signupExpert.fulfilled, (state, action) => {
      state.loading = false;
      state.res = action.payload;
    });
    builder.addCase(signupExpert.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Add reducers for pending, fulfilled, and rejected actions of user signup
    builder.addCase(signupUser.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.res = null;
    });
    builder.addCase(signupUser.fulfilled, (state, action) => {
      state.loading = false;
      state.res = action.payload;
    });
    builder.addCase(signupUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

    // Add reducers for pending, fulfilled, and rejected actions of otp
    builder.addCase(sendOtpMail.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.res = null;
    });
    builder.addCase(sendOtpMail.fulfilled, (state, action) => {
      state.loading = false;
      state.res = action.payload;
    });
    builder.addCase(sendOtpMail.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
    // Add reducers for pending, fulfilled, and rejected actions of verify otp
    builder.addCase(verifyOtpMail.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.res = null;
    });
    builder.addCase(verifyOtpMail.fulfilled, (state, action) => {
      state.loading = false;
      state.res = action.payload;
    });
    builder.addCase(verifyOtpMail.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
    // Add reducers for pending, fulfilled, and rejected actions of verify otp
    builder.addCase(verifyToken.pending, (state) => {
      state.loading = true;
      state.error = null;
      state.res = null;
    });
    builder.addCase(verifyToken.fulfilled, (state, action) => {
      state.loading = false;
      state.res = action.payload;
    });
    builder.addCase(verifyToken.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export const { setIsAuthenticated } = authSlice.actions;
export default authSlice.reducer;
