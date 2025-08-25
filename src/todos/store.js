import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "./TodoSlice"; // << exact case

const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});

export default store;
