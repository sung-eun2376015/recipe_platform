import back from "../img/back.png";
import home from "../img/home.png";
import { Navigate, useNavigate } from "react-router-dom";

const Navbar2=()=>{
  const nav=useNavigate();

    return(
        <nav
      style={{
        backgroundColor: "#FFE6AA",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between", 
        width: "100%",                 
        padding: "8px 16px",
      }}
        >
      <img src={back} style={{height:"25px",cursor:"pointer"}} onClick={()=>nav(-1)}/>
      <img src={home} style={{height:"25px",cursor:"pointer"}} onClick={()=>nav("/home")}/>
      
    </nav>
    )
}

export default Navbar2;