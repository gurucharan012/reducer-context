import "./styles.css";
import { useReducer } from "react";
import { themeContext } from "./CreateContext";
import { themeDispatch } from "./CreateContext";
import { Toggle } from "./Toggle";
export default function App() {
  const [theme, dispatch] = useReducer(reducer, "light");
  return (
    <themeContext.Provider value={theme}>
      <themeDispatch.Provider value={dispatch}>
        <Toggle />
      </themeDispatch.Provider>
    </themeContext.Provider>
  );
}
function reducer(state, action) {
  if (action.type === "toggle_theme") {
    if (state === "light") {
      return "dark";
    } else if (state === "dark") {
      return "light";
    }
  }
}
