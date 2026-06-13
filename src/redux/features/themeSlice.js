import { createSlice } from "@reduxjs/toolkit";

const getInitialTheme = () => {
  if (typeof window !== "undefined" && window.localStorage) {
    const storedPrefs = window.localStorage.getItem("theme-mode");
    if (typeof storedPrefs === "string") {
      return storedPrefs === "dark";
    }
    const userMedia = window.matchMedia("(prefers-color-scheme: dark)");
    if (userMedia.matches) {
      return true;
    }
  }
  return false; // default light mode
};

const initialState = {
  darkMode: getInitialTheme(),
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.darkMode = !state.darkMode;
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem("theme-mode", state.darkMode ? "dark" : "light");
      }
    },
    setTheme: (state, action) => {
      state.darkMode = action.payload;
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem("theme-mode", state.darkMode ? "dark" : "light");
      }
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
