import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchQuery: "",
  activeCategory: "All",
};

const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload;
    },
    resetBlogFilters: (state) => {
      state.searchQuery = "";
      state.activeCategory = "All";
    },
  },
});

export const { setSearchQuery, setActiveCategory, resetBlogFilters } = blogSlice.actions;
export default blogSlice.reducer;
