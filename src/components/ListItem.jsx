import React, { useContext } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo } from "../todos/TodoSlice"; // << exact case
import ThemeContext from "../Context/ThemeContext";

const ListItem = ({ todo, setEditTodo }) => {
  const dispatch = useDispatch();
  const { dark } = useContext(ThemeContext);
  if (!todo) return null;

  return (
    <li
      className={`border border-gray-400 rounded-md p-2 relative mx-12 list-none mb-3 ${
        dark ? "bg-gray-700 text-white" : "bg-gray-100 text-black"
      }`}
    >
      <p className="text-xl">{todo.title}</p>
      <h1 className="text-2xl font-semibold">{todo.description}</h1>

      <button
        className="border border-yellow bg-yellow-500 text-white p-2 rounded-md hover:bg-yellow-600 absolute right-20 bottom-2"
        onClick={() => setEditTodo(todo)}
      >
        Edit
      </button>

      <button
        className="border border-yellow bg-red-500 text-white p-2 rounded-md hover:bg-red-600 absolute right-2 bottom-2"
        onClick={() => dispatch(deleteTodo(todo._id))}
      >
        Delete
      </button>
    </li>
  );
};

export default ListItem;
