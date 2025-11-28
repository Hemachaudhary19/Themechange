import React, { createContext, useState } from 'react'
import ChildA from './ChildA';



const ThemeContext = createContext();
const App = () => {
 
  const [theme,setTheme]=useState("light");
  return (
    <ThemeContext.Provider value={{theme,setTheme}}>
      <div id='container' style={{background:theme==='light'?"cadetblue":"blue"}}>
  <ChildA/>
  </div>
    </ThemeContext.Provider>
  )
} 
export default App;
export {ThemeContext}

