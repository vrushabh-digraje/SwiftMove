import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./features/themeSlice";
import quoteReducer from "./features/quoteSlice";
import blogReducer from "./features/blogSlice";
import contactReducer from "./features/contactSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    quote: quoteReducer,
    blog: blogReducer,
    contact: contactReducer,
  },
});
