import React, {useState, createContext, useContext} from "react";
const ThemeContext = createContext();
export function ThemeProvider ({children})
{
const [theme, setTheme] = useState("Light");

const ToggleTheme = () => {

setTheme ((prev) =>(prev === "Light"? "dark": "light"))
};

return (

<ThemeContext.Provider value = {{theme, ToggleTheme}}>

{children}

</ThemeContext.Provider>
)
}

export function useTheme (){

return useContext(ThemeContext);
}