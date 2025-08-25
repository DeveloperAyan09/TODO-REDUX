import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    items: [
      // seed example (you can remove)
      { _id: 1, title: "My-Title", description: "My-Description" },
    ],
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.unshift(action.payload);
    },
    updateTodo: (state, action) => {
      const { _id, title, description } = action.payload;
      const i = state.items.findIndex(t => t._id === _id);
      if (i !== -1) {
        state.items[i] = { ...state.items[i], title, description };
      }
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter(t => t._id !== action.payload);
    },
  },
});

export const { addTodo, updateTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
