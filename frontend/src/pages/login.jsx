import {useState} from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import Navbar2 from "../components/navbar2";
//import axios from "axios";


const Login=()=>{
    const [id,setId]=useState("");
    const [pw,setPw]=useState("");
    const nav=useNavigate();


    const onLogin=async (e) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, id, pw);
            alert("로그인 성공");
            nav("/home"); 
        } catch (e) {
            alert("로그인 실패: " + e.message);
        }
  };

    return(
        <div style={{maxWidth:1000,margin:"0 auto"}}>
        <Navbar2/>
        <form onSubmit={onLogin} style={{display:"flex", flexDirection:"column", justifyContent:"center",alignItems:"center",padding:"50px",marginTop:150}}>
            <div style={{margin:"10px"}}>
                <label htmlFor="id" style={{margin:"10px"}}>id</label>
                <input id="id" value={id} onChange={(e)=>setId(e.target.value)} type="text" placeholder="email을 입력하세요"
                style={{border:"1px solid rgb(200,200,200)",borderRadius:"5px",width:"300px",padding:"5px"}}/>
            </div>

            <div style={{margin:"10px"}}>
                <label htmlFor="pw" style={{margin:"10px"}}>pw</label>
                <input id="pw" value={pw} onChange={(e)=>setPw(e.target.value)} type="password"
                style={{border:"1px solid rgb(200,200,200)",borderRadius:"5px",width:"300px",padding:"5px"}}/>
            </div>

            <button type="submit" style={{backgroundColor:"#FFE6AA",border:"none",width:"150px",borderRadius:"5px",margin:"5px",cursor:"pointer"}}>로그인</button>
            <div style={{ width: "300px", textAlign: "right" }}>
                <span 
                    onClick={() => nav("/signup")} 
                    style={{
                    color: "gray",
                    textDecoration: "underline",
                    cursor: "pointer",
                    fontSize:13
                    }}
                >
                    회원가입 하러가기
                </span>
            </div>
        </form>
        </div>
    )
}

export default Login;