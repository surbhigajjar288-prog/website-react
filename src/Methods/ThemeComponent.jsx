import React from "react";

import {useTheme} from "./Theme";
const ThemeComponent = () => {
const {theme, ToggleTheme} = useTheme();

const style = {
background: theme === "light" ? "white": "black",
color: theme === "light"? "black": "white",
padding: "20px",
textAlign: "center",
borderRadius: "10px",
transition: "all 0.4s ease"
}
return (
<div style={style}>
      <h3> {theme.toLowerCase()} MODE </h3>
      <button onClick={ToggleTheme} > switch to {theme === "light"? "dark": "light"} MODE </button>
</div>
)
}
export default ThemeComponent;