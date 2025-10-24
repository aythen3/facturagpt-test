import { createSlice } from "@reduxjs/toolkit";

const scalewaySlice = createSlice({
  name: "scaleway",
  initialState: {
    userFiles: [],
    loading: false,
    error: null,
  },
  reducers: {
    setUserFiles: (state, action) => {
      state.userFiles = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setUserFiles, setLoading, setError, clearError } = scalewaySlice.actions;

export default scalewaySlice.reducer;