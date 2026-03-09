import { useContext } from "react";
import { themeContext, themeDispatch } from "./CreateContext";
export function Toggle() {
  const theme = useContext(themeContext);
  const dispatch = useContext(themeDispatch);
  const style = {
    backgroundColor: theme === "light" ? "white" : "black",
    color: theme === "light" ? "black" : "white",
    padding: "20px",
    marginBottom: "20px",
  };
  return (
    <div style={style}>
      <h1>Theme</h1>
      <button onClick={() => dispatch({ type: "toggle_theme" })}>toggle</button>
    </div>
  );
}
