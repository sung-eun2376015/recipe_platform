import back from "../img/back.png";
import profile from "../img/profile.png";
import { useNavigate } from "react-router-dom";
import {auth} from "../firebase.js";

const tabStyle=(active)=>{
    return {
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: "6px 8px",
        borderBottom: active ? "2px solid #222": "2px solid transparent",
        fontWeight:active ? 700 : 500
    }
}

const Navbar=({selected,onSelect})=>{
    const nav=useNavigate();

    const CATEGORIES = ["한식", "중식", "양식", "일식", "기타"];

    const goProfile=()=>{
      if(auth.currentUser){
        nav("/myPage");
      }else{
        nav("/login");
      }
    }
    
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
      <img src={back} style={{height:"25px",cursor:"pointer"}}/>

      <div role="tablist" aria-label="음식카테고리"style={{ display: "flex", gap: 24 }}>
        <button type="button" onClick={()=>onSelect(null)} aria-pressed={selected===null} style={tabStyle(selected===null)}>
            전체</button>

        {CATEGORIES.map((cat)=>
        (<button onClick={()=>onSelect(selected===cat? null:cat)}
        key={cat}
        aria-pressed={selected===cat}
        style={tabStyle(selected===cat)}>{cat}</button>)
      )}
      
      </div>


      <img onClick={goProfile} src={profile} style={{height:"25px",cursor:"pointer"}}/>
    </nav>
    )
}

export default Navbar;