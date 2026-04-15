import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// FETCH API (simple)
export const fetchData = createAsyncThunk(
  "api/fetchData",
  async (payload) => {
    const res = await fetch(payload.url, {
      method: payload.method,
    });

    const data = await res.json();

    return {
      data: data,
      status: res.status,
      url: payload.url,
      method: payload.method,
    };
  }
);

// AXIOS API (simple)
export const axiosData = createAsyncThunk(
  "api/axiosData",
  async (payload) => {
    const res = await axios({
      url: payload.url,
      method: payload.method,
    });

    return {
      data: res.data,
      status: res.status,
      url: payload.url,
      method: payload.method,
    };
  }
);

const apiSlice = createSlice({
  name: "api",

  initialState: {
    loading: false,
    data: null,
    error: "",
    status: "",
    url: "",
    method: "",
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      // FETCH
      .addCase(fetchData.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.url = action.payload.url;
        state.method = action.payload.method;
      })
      .addCase(fetchData.rejected, (state) => {
        state.loading = false;
        state.error = "Fetch API failed";
      })

      // AXIOS
      .addCase(axiosData.pending, (state) => {
        state.loading = true;
      })
      .addCase(axiosData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.status = action.payload.status;
        state.url = action.payload.url;
        state.method = action.payload.method;
      })
      .addCase(axiosData.rejected, (state) => {
        state.loading = false;
        state.error = "Axios API failed";
      });
  },
});

export default apiSlice.reducer;