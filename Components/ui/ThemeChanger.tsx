"use client"
import { Moon,Sun } from "lucide-react";
import { useTheme } from "next-themes";


const ThemeChanger = ()=>{
const{theme,setTheme} = useTheme()

const toggleTheme=(e:React.MouseEvent<HTMLButtonElement>)=>{
  
   

  const newTheme = theme === "dark"? "light": "dark" //if theme is dark make it light
    
    const x = e.clientX
    const y = e.clientY

    document.documentElement.style.setProperty("--theme-x",`${x}px`)
    document.documentElement.style.setProperty("--theme-y",`${y}px`)

    if(!document.startViewTransition){                 //if browser dont supports animated transition 
        setTheme(newTheme)
        return
    }
    document.startViewTransition(()=>{               //if browser supports 
        setTheme(newTheme)
    })
}
return(
    <button
    type="button"
    onClick={toggleTheme}
    className="cursor-pointer">
        <Sun 
        className="hidden h-7 w-7 dark:block"></Sun>
        <Moon className=" h-7 w-6 dark:hidden"></Moon>

    </button>
)




}
export default ThemeChanger