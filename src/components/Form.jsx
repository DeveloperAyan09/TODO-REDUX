import React, { useState, useEffect, useContext } from "react";
import { useDispatch } from "react-redux";
import { addTodo, updateTodo } from "../todos/TodoSlice";
import ThemeContext from "../Context/ThemeContext";

const Form = ({ editTodo, setEditTodo }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();
  const { dark } = useContext(ThemeContext);

  useEffect(() => {
    if (editTodo) {
      setTitle(editTodo.title || "");
      setDescription(editTodo.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editTodo) {
      dispatch(updateTodo({ _id: editTodo._id, title, description }));
      setEditTodo(null);
    } else {
      dispatch(addTodo({ _id: Date.now(), title, description }));
    }
    setTitle("");
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`border border-gray-600 p-2 m-16 rounded-md shadow-md ${
        dark ? "bg-gray-800 text-white" : "bg-white text-black"
      }`}
    >
      <input
        className="border border-gray-400 p-2 my-2 w-full rounded-md"
        type="text"
        placeholder="Enter Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        className="border border-gray-400 p-2 my-2 w-full rounded-md"
        type="text"
        placeholder="Enter Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <div className="flex gap-2">
        <button
          className="border border-teal-600 bg-teal-600 text-white w-full rounded-md p-2 hover:bg-teal-700"
          type="submit"
        >
          {editTodo ? "Update Task" : "Save Task"}
        </button>
        {editTodo && (
          <button
            type="button"
            onClick={() => setEditTodo(null)}
            className="border border-gray-400 bg-gray-300 w-full rounded-md p-2 hover:bg-gray-400"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default Form;
