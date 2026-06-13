import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "",
  email: "",
  phone: "",
  subject: "General Inquiry",
  message: "",
  loading: false,
  success: false,
  error: null,
  submissions: [],
};

const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {
    updateContactField: (state, action) => {
      const { field, value } = action.payload;
      state[field] = value;
    },
    submitContactStart: (state) => {
      state.loading = true;
      state.success = false;
      state.error = null;
    },
    submitContactSuccess: (state) => {
      state.loading = false;
      state.success = true;
      // Save submission
      state.submissions.push({
        name: state.name,
        email: state.email,
        phone: state.phone,
        subject: state.subject,
        message: state.message,
        timestamp: new Date().toISOString(),
      });
      // Clear inputs
      state.name = "";
      state.email = "";
      state.phone = "";
      state.message = "";
    },
    submitContactFailure: (state, action) => {
      state.loading = false;
      state.success = false;
      state.error = action.payload;
    },
    resetContactStatus: (state) => {
      state.success = false;
      state.error = null;
    },
  },
});

export const {
  updateContactField,
  submitContactStart,
  submitContactSuccess,
  submitContactFailure,
  resetContactStatus,
} = contactSlice.actions;
export default contactSlice.reducer;
