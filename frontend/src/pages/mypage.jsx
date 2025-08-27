import { useEffect, useState } from "react";
import axios from "axios";
import profile from "../img/user_profile.png"
import { useNavigate } from "react-router-dom";
import Navbar2 from "../components/navbar2";
import {signOut} from "firebase/auth";
import {auth} from "../firebase";

const Mypage=()=>{
    const nav=useNavigate();

    const [me,setMe] =useState({
        name:"",
        id:"",
        photoUrl:""
    })

    const onLogout=async()=>{
      try{
        await signOut(auth);
        alert("로그아웃되었습니다.");
        nav("/home");
      }catch(e){
        console.error(e);
        alert("로그아웃실패");
      }
    }

    useEffect(()=>{
        (
            async()=>{
                try{
                    const {data} =await axios.get("/api/me",{ withCredentials: true })
                    setMe(data);

                }catch(e){
                    console.error(e);
                    alert("프로필을 불러오지 못했습니다.");

                }
            }
        )();
    },[])

    const onSelectFile=async(e)=>{
        const file=e.target.files?.[0];
        if(!file) return;
        const fd=new FormData();
        fd.append("image",file);
        try{
            const {data}=await axios.patch("/api/me",fd,{withCredentials:true})
            setMe((p)=>({...p,photoUrl:data.photoUrl}))
        }catch(err){
            console.error(err);
            alert("사진 업로드에 실패했습니다.");
        }
    }
    return(
         <div style={{ minHeight: "100vh", maxWidth:1000,margin:"0 auto"}}>
            <Navbar2/>
      <main
        style={{
          margin: "18px auto",
          width: "92%",
          maxWidth: 980,
          paddingTop:180,
          background: "#fff",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "240px 1fr 220px",
            gap: 24,
            alignItems: "center",
            minHeight: 260,
          }}
        >
          {/* 왼쪽: 사진 (원본 비율 유지, 잘림 없음) */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <label htmlFor="photoInput" style={{ cursor: "pointer" }} title="사진 등록/변경">
              <img
                src={me.photoUrl || profile}
                alt="profile"
                // 고정 크기 X, 원본 비율 유지. 단, 너무 크면 박스 넘치지 않게 최대치만 제한
                style={{
                  maxWidth: 180,
                  maxHeight: 180,
                  width: "auto",
                  height: "auto",
                  display: "block",
                }}
              />
            </label>
            <input
              id="photoInput"
              type="file"
              accept="image/*"
              onChange={onSelectFile}
              // 시각적으로만 숨기고, label 클릭으로 트리거
              style={{
                position: "absolute",
                width: 1,
                height: 1,
                padding: 0,
                margin: -1,
                overflow: "hidden",
                clip: "rect(0,0,0,0)",
                whiteSpace: "nowrap",
                border: 0,
              }}
            />
          </div>

          {/* 가운데: 텍스트 */}
          <div style={{ fontSize: 14, lineHeight: 1.8 }}>
            <div>
              <b>이름:</b> {me.name || "-"}
            </div>
            <div style={{ marginTop: 8 }}>
              <b>id:</b> {me.id || "-"}
            </div>
          </div>

          {/* 오른쪽: 버튼들 */}
          <div style={{ display: "grid", gap: 12 }}>
            <button style={btnPrimary} onClick={()=>nav("/upload")}>새로운 글 작성</button>
            <button style={btnPrimary} onClick={()=>nav("/myposts")}>내가 쓴 글 보기</button>
            <button style={btnLight} onClick={onLogout}>로그아웃</button>
          </div>
        </div>
      </main>
    </div>
  );
}

const btnPrimary = {
  padding: "10px 12px",
  border: "none",
  borderRadius: 8,
  background: "#f6dc9f",
  cursor: "pointer",
  fontSize: 14,
};

const btnLight = {
  padding: "10px 12px",
  border: "none",
  borderRadius: 8,
  background: "#fdebbf",
  cursor: "pointer",
  fontSize: 14,
};
    


export default Mypage;