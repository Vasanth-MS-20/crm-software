import { useEffect, useState } from "react"
import { MdLightMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";

const ToggleTheme = () => {

    const [theme, setTheme] = useState<'light' | 'dark'>('light')

    useEffect(()=>{
        const htmlEl = document.documentElement
        if(htmlEl){
            if (theme === 'light'){
                htmlEl.setAttribute('data-bs-theme', 'dark')
            }else {
                htmlEl.setAttribute('data-bs-theme', 'light')
            }
        }
    }, [theme])

  return (
    <button className="btn btn-sm btn-outline-light border-0 rounded-circle" onClick={()=> setTheme((p)=> p === 'light' ? 'dark' : 'light')}>{theme === 'light' ? <MdLightMode /> : <MdDarkMode />}</button>
  )
}

export default ToggleTheme