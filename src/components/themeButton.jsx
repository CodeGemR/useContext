import { useContext,useEffect } from "react";
import { ThemeContext, ThemeProvider } from "./toggleTheme";

const ThemeSwitcher = () => {
    const {theme, toggleTheme} = useContext(ThemeContext)
    useEffect(() => {
        document.body.className = theme;
        
    }, [theme]);
    return(
        <div>
            <p>tema : {theme} </p>
            <button onClick={toggleTheme} className="theme-button">
                bytt til {theme === `light` ? `dark` : `light`} modus
            </button>
        </div>
    )
}

export default ThemeSwitcher