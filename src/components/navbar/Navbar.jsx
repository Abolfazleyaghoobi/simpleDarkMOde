import { MdOutlineDarkMode,MdOutlineLightMode } from "react-icons/md";
import './Navbar.css'

function Navbar({them,setThem}){
  
    const toggleThem=()=>{
        if (them==="light") {
            setThem("dark")
        }
        else{
            setThem("light")

        }
    }
    return(
        <div className={`navbar ${them}`}>
            <div className="icon" onClick={toggleThem}>
                {them=="dark"?<MdOutlineLightMode/>:<MdOutlineDarkMode/>}
            </div>
        </div>
    )
}

export default Navbar
// 