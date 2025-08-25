import React, { useContext } from "react";
import ThemeContext from "../Context/ThemeContext";

const Navbar = () => {
  const { dark, dispatch } = useContext(ThemeContext);

  return (
    <nav className={dark
        ? "bg-blue-900 p-4 text-xl text-white font-semibold relative"
        : "bg-teal-300 p-4 text-xl font-semibold relative"}>
      <h1>REDUX-TODO</h1>
      <button
        onClick={() => dispatch({ type: "SWITCH_THEME" })}
        className="absolute right-3 top-2 border border-teal-600 bg-teal-600 text-white p-2 rounded-md hover:bg-teal-700"
      >
        Theme
      </button>
    </nav>
  );
};

export default Navbar;
