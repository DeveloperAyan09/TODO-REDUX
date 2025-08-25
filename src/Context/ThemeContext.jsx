import React, { createContext, useReducer } from "react";

const ThemeContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "SWITCH_THEME":
      return { dark: !state.dark };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, { dark: false });

  return (
    <ThemeContext.Provider value={{ dark: state.dark, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
