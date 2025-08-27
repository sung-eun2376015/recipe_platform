import {useState} from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import {auth} from "../firebase";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar2 from "../components/navbar2";

const Signup=()=>{
    const nav=useNavigate();
    const [id,setId]=useState("");
    const [pw,setPw]=useState("");
    const [name,setName]=useState("");

    const register=async(e)=>{
        e.preventDefault();

        if(!(name&&pw&&id)){
            return alert("모든 값을 채워주세요");
        }

        try{
            const {user}= await createUserWithEmailAndPassword(auth,id,pw);
            await updateProfile(user, {displayName:name});

            await axios.post("/api/register");
            alert("회원가입 성공");
            nav("/login");
        }catch(error){
            alert("오류 발생: " + error.message);
        }
        

    }

    return(
        <div style={{maxWidth:1000,margin:"0 auto"}}>
            <Navbar2/>
            <form onSubmit={register}
            style={{display:"flex", flexDirection:"column", justifyContent:"center",alignItems:"center",padding:"50px",marginTop:150}}>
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

             <div style={{margin:"10px"}}>
                <label htmlFor="name" style={{margin:"10px"}}>이름</label>
                <input id="name" value={name} onChange={(e)=>setName(e.target.value)} type="text"
                style={{border:"1px solid rgb(200,200,200)",borderRadius:"5px",width:"300px",padding:"5px"}}/>
            </div>

            <button style={{backgroundColor:"#FFE6AA",border:"none",width:"150px",borderRadius:"5px",margin:"20px",cursor:"pointer"}}
             type="submit">회원가입</button>
            
        </form>

        </div>
    )
}

export default Signup;