import React, { useContext } from "react";
import ThemeContext from "../Context/ThemeContext";

const ThemeBtn = () => {
  const { dispatch } = useContext(ThemeContext);

  return (
    <button
      onClick={() => dispatch({ type: "SWITCH_THEME" })}
      className="fixed bottom-6 right-6 bg-black text-white px-4 py-2 rounded-full shadow-lg"
    >
      Toggle Theme
    </button>
  );
};

export default ThemeBtn;
