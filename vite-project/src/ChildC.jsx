import React from 'react'
import {ThemeContext} from './App'
import {useContext} from 'react'


function ChildC() {
   const { theme, setTheme } = useContext(ThemeContext);;
     function handleChange(){
       if(theme==="light") 
        setTheme("dark")
    else
        setTheme("light")
    
     }
  return (
    <div id='container'>
       <button onClick={handleChange}>change theme</button>
    </div>
  )
}

export default ChildC;

