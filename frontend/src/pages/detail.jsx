import { useParams } from "react-router-dom";
import Navbar2 from "../components/navbar2";
import { useEffect ,useState} from "react";
import axios from "axios";
import {getAuth,onAuthStateChanged} from "firebase/auth";
import {useNavigate} from "react-router-dom";

const Detail=()=>{
    const {id} =useParams();
    const [post,setPost]=useState(null);
    const auth=getAuth();
    const [uid,setUid]=useState(null);
    const [isMine,setIsMine]=useState(false);
    const nav=useNavigate();

    useEffect(()=>{
      const unsub= onAuthStateChanged(auth,(user)=>{
        setUid(user? user.uid : null )
      })
      return ()=>unsub();
    },[auth]);


    useEffect(()=>{
        (async()=>{
            try{
                const {data} =await axios.get(`/api/posts/${id}`,{withCredentials:true})
                if(data?.success && data?.post) setPost(data.post);
                else throw new Error(data?.error || "조회 실패");
            }catch(e){
                console.error(e);
                alert("게시글을 불러오지 못했습니다.");
            }
        })();
    },[id])

    useEffect(()=>{
      if(!post || !uid) return setIsMine(false);
      setIsMine(uid === post.userId);

    },[post,uid])

    const onDelete=async()=>{
      if(!window.confirm("정말 삭제하시겠습니까?")) return;

      try{
        await axios.delete(`/api/posts/${post._id}`,{withCredentials:true});
        alert("삭제완료");
        nav("/home");
      }catch(e){
        const msg = e.response?.data?.error || e.message;
        if (e.response?.status === 403) alert("본인 글만 삭제할 수 있어요.");
        else if (e.response?.status === 404) alert("게시글이 존재하지 않습니다.");
        else alert(`삭제 실패: ${msg}`);
        console.error(e);
      }

    }

    if(!post) return <div> 불러오는 중.....</div>

    return(
       <div style={{maxWidth: 1000,background: "#fff", minHeight: "100vh",  margin: "0 auto"}}>
      {/* 상단 네비게이션바 */}
      <Navbar2 />

      {/* 상단 정보 영역 */}
      <div
        style={{
          display: "flex",
          gap: 32,
          alignItems: "flex-start",
          padding: "20px 28px",
        }}
      >
        {/* 좌: 이미지 */}
        <div
          style={{
            border: "1px solid #999999",
            padding: 4,
            borderRadius: 6,
            width: 320,
            height: 220,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#fafafa",
          }}
        >
          {post.imgUrl ? (
            <img
              src={post.imgUrl}
              alt={post.name || "레시피 이미지"}
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                borderRadius: 4,
                objectFit: "contain",
              }}
            />
          ) : (
            <span style={{ color: "#aaa", fontSize: 14 }}>이미지 없음</span>
          )}
        </div>

        {/* 우: 텍스트 정보 */}
        <div
          style={{
            flex: 1,
            fontSize: 15,
            lineHeight: 1.7,
            minHeight: 220,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ color: "#a6a6a6", textAlign: "right", marginBottom: 8 }}>
            카테고리: {post.category || "-"}
          </div>

          <div style={{ marginBottom: 8 }}>
            <b style={{ display: "inline-block", width: 90 }}>메뉴명</b>
            <span>{post.name || "-"}</span>
          </div>

          <div style={{ display: "flex", gap: 12, marginBottom: 8 }}>
            <b style={{ display: "inline-block", width: 90 }}>재료 및 수량</b>
            <div style={{ whiteSpace: "pre-wrap" }}>
              {post.ingredients || "-"}
            </div>
          </div>

          <div>
            <b style={{ display: "inline-block", width: 90 }}>작성자</b>
            <span>{post.authorName || "-"}</span>
          </div>
        </div>
      </div>

      {/* 조리 방법(content) */}
      <div
        style={{
          padding: "12px 36px 40px",
          fontSize: 15,
          lineHeight: 1.9,
          minHeight: 200,
          background: "#fff",
        }}
      >
        <div style={{ whiteSpace: "pre-wrap" }}>
          {post.content || "-"}
        </div>
      </div>

  
        {isMine && (
        <div style={{ display: "flex", gap: 8, padding: "0 28px 20px" }}>
          <button onClick={()=>nav(`/edit/${id}`)} style={{cursor:"pointer",backgroundColor:"#FFE6AA",border:"none",borderRadius:5,width:100,padding:"10px 0"}}>수정</button>
          <button onClick={onDelete} style={{cursor:"pointer",backgroundColor:"#FFE6AA",border:"none",borderRadius:5,width:100,padding:"10px 0"}}>삭제</button>
        </div>
      )}
    </div>
    )
}

export default Detail;