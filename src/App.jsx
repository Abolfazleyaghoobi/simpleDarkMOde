import { useState } from "react"
import Navbar from "./components/navbar/Navbar"
import "./App.css"
import CardContainer from "./components/card/CardContainer"
function App() {
   const [them,setThem]=useState("light")
   return (
      <div className={`appContainer ${them}`}>
         <Navbar them={them} setThem={setThem} />
         <CardContainer them={them}/>
      </div>
   )
}

export default App
