import React, { useContext, useState } from "react";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import ListGroup from "./components/ListGroup";
import ThemeContext from "./Context/ThemeContext";

const App = () => {
  const [editTodo, setEditTodo] = useState(null);
  const { dark } = useContext(ThemeContext);

  return (
    <div className={dark ? "bg-gray-900 min-h-screen" : "bg-white min-h-screen"}>
      <Navbar />
      <Form editTodo={editTodo} setEditTodo={setEditTodo} />
      <ListGroup setEditTodo={setEditTodo} />
    </div>
  );
};

export default App;
