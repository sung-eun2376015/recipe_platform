import axios from "axios";
import Navbar2 from "../components/navbar2";
import {useState} from "react";
import { useNavigate } from "react-router-dom";
const CATEGORIES = ["한식", "양식", "일식", "중식", "기타"];


const Upload=()=>{
    const nav=useNavigate();
    
    const [category,setCategory]=useState("한식");
    const [menuName,setMenuName]=useState("");
    const [ingredients,setIngredients]=useState("");
    const [content,setContent]=useState("");
    const [file,setFile]=useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

     const onFileChange = (e) => {
        const f = e.target.files?.[0] ?? null;
        setFile(f);
        setPreviewUrl(f ? URL.createObjectURL(f) : null);
      };

    const onSubmit=async (e)=>{
        e.preventDefault();
        const fd=new FormData();
        fd.append("category",category);
        fd.append("name",menuName);
        fd.append("ingredients",ingredients);
        fd.append("content",content);
        if(file) fd.append("image",file);

        try{
            const res=await axios.post("/api/posts",fd)
            alert("업로드 완료!");
            const newId=res.data.post._id;
            nav(`/detail/${newId}`);
            console.log(res.data);
        }catch(err){
            console.error(err);
            alert("업로드 실패");
        }
    }

    return(
        <div style={{maxWidth:1000,margin:"0 auto"}}>
            <Navbar2/>
            <form
                onSubmit={onSubmit}
                style={{
                maxWidth: 1000,
                margin: "20px auto",
                padding: 24,
                display: "grid",
                gap: 20,
                }}
            > 
            {/* ===== 상단 그리드: [사진] [라벨] [입력칸] ===== */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "340px 110px 1fr", // 사진/라벨/필드
                    columnGap: 24,
                    rowGap: 16,
                    alignItems: "center",
                }}
            >
                {/* --- 사진 등록 박스 (클릭 시 파일창 열림) --- */}
                <div
                style={{
                    gridColumn: "1 / 2",
                    gridRow: "1 / span 3",
                    position: "relative",
                    width: 320,
                    height: 220,
                }}
                >
                {/* 보이는 박스 */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        border: "1px solid #E5E5E5",
                        borderRadius: 8,
                        background: "#FAFAFA",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#BDBDBD",
                        userSelect: "none",
                        overflow: "hidden",
                        }}
                         >
                {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="미리보기"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : (
                "사진 등록"
              )}
                </div>

                {/* 실제 파일 입력: 완전 투명, 클릭 가능 */}
                <input
                    type="file"
                    accept="image/*"
                    onChange={onFileChange}
                    style={{
                    position: "absolute",
                    inset: 0,        // top/right/bottom/left: 0
                    opacity: 0,      // 보이지 않음
                    cursor: "pointer",
                    width: "100%",
                    height: "100%",
                    }}
                    title=""           // 기본 툴팁 숨김(선택)
                />
            </div>


      {/* 카테고리 */}
      <label style={{ gridColumn: "2 / 3", fontWeight: 700 }}>카테고리</label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{
          gridColumn: "3 / 4",
          height: 36,
          minWidth: 160,
          border: "1px solid #E5E5E5",
          borderRadius: 8,
          padding: "0 10px",
          background: "#fff",
          outline: "none",
        }}
      >
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {/* 메뉴명 */}
      <label style={{ gridColumn: "2 / 3", fontWeight: 700 }}>메뉴명</label>
      <input
        value={menuName}
        onChange={(e) => setMenuName(e.target.value)}
        style={{
          gridColumn: "3 / 4",
          height: 36,
          border: "1px solid #E5E5E5",
          borderRadius: 8,
          padding: "0 10px",
          outline: "none",
        }}
      />

      {/* 재료 및 수량 */}
      <label style={{ gridColumn: "2 / 3", fontWeight: 700, alignSelf: "start" }}>
        재료 및 수량
      </label>
      <textarea
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        rows={4}
        style={{
          gridColumn: "3 / 4",
          border: "1px solid #E5E5E5",
          borderRadius: 8,
          padding: 10,
          outline: "none",
          resize: "vertical",
        }}
      />
    </div>

    {/* 본문(내용): 전체 폭 */}
    <div style={{ gridColumn: "1 / -1" }}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={20}
        style={{
          width: "100%",
          border: "1px solid #E5E5E5",
          borderRadius: 8,
          padding: 10,
          outline: "none",
          resize: "vertical",
        }}
        placeholder="만드는 방법 및 순서를 입력하세요"
      />
    </div>

    {/* 버튼: 왼쪽 정렬, 필요하면 gridColumn 조절 */}
    <div style={{ gridColumn: "1 / 2" }}>
      <button
        type="submit"
        style={{
          background: "#FFE6AA",
          border: "none",
          height: 36,
          width: 160,
          borderRadius: 8,
          fontWeight: 700,
          cursor: "pointer",
          boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
        }}
      >
        글 등록하기
      </button>
    </div>
  </form>

        </div>
    )
}

export default Upload;