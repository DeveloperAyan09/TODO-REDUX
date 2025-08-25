import React from "react";
import { useSelector } from "react-redux";
import ListItem from "./ListItem";

const ListGroup = ({ setEditTodo }) => {
  const items = useSelector((state) => state.todos.items);

  return (
    <ul>
      {items && items.length > 0 ? (
        items.map((todo) => (
          <ListItem key={todo._id} todo={todo} setEditTodo={setEditTodo} />
        ))
      ) : (
        <li className="mx-12 text-gray-500">No tasks yet</li>
      )}
    </ul>
  );
};

export default ListGroup;
