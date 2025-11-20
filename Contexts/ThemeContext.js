import React, { createContext, useState } from "react";


export const ThemeContext = createContext(); 

export function ThemeContextFunc({children}) {
    let val = false;
    if(localStorage)
    { 
        val = JSON.parse(localStorage.getItem('isDarkMode'));
    }
    const [isdark,setDark] = useState(val);
    return (
        <ThemeContext.Provider value={[isdark,setDark]}>{children}</ThemeContext.Provider>
    )
}

