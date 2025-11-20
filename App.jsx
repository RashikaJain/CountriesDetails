import Header from "./components/Header"
import "./App.css"
import { Outlet } from "react-router-dom"
import {ThemeContextFunc} from "./Contexts/ThemeContext"

const App = () => {
    return (
        <ThemeContextFunc>
            <Header/> 
            <Outlet/>
        </ThemeContextFunc>
    )
}

export default App