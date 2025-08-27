// src/pages/Edit.jsx
import axios from "axios";
import Navbar2 from "../components/navbar2";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";


const CATEGORIES = ["한식", "양식", "일식", "중식", "기타"];

export default function Edit() {
  const { id } = useParams();            // 수정할 게시글 ID
  const nav = useNavigate();


  // 기존 Upload와 동일한 state들
  const [category, setCategory] = useState("한식");
  const [menuName, setMenuName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [content, setContent] = useState("");

  // 이미지: 새 파일/미리보기 + 기존 URL
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null); // 새 파일 미리보기
  const [existingImgUrl, setExistingImgUrl] = useState(null); // 기존 이미지

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // 최초 1회: 기존 글 불러오기
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await axios.get(`/api/posts/${id}`, { withCredentials: true });
        if (!data?.success || !data?.post) throw new Error(data?.error || "조회 실패");

        const p = data.post;
        if (!cancelled) {
          setCategory(p.category || "");
          setMenuName(p.name || "");
          setIngredients(p.ingredients || "");
          setContent(p.content || "");
          setExistingImgUrl(p.imgUrl || null);
          setLoading(false);
        }
      } catch (e) {
        console.error(e);
        alert("게시글을 불러오지 못했습니다.");
        nav(-1);
      }
    })();
    return () => { cancelled = true; };
  }, [id, nav]);

  // 파일 선택 핸들러 (Upload와 동일)
  const onFileChange = (e) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
    setPreviewUrl(f ? URL.createObjectURL(f) : null);
  };

  // 저장(수정) 핸들러
  const onUpdate = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);

      // 항상 FormData로 보내되, 새 파일 없으면 image 필드 생략
      const fd = new FormData();
      fd.append("category", category);
      fd.append("name", menuName);
      fd.append("ingredients", ingredients);
      fd.append("content", content);
      if (file) fd.append("image", file); // 새 이미지가 있을 때만

      const { data } = await axios.put(`/api/posts/${id}`, fd, {
        withCredentials: true,
      });

      if (!data?.success) throw new Error(data?.error || "수정 실패");
      alert("수정 완료!");
      nav(`/detail/${id}`);

    } catch (err) {
      console.error(err);
      alert("수정 중 오류가 발생했습니다.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{ padding: 24 }}>불러오는 중…</div>;

  return (
    <div style={{maxWidth:1000,margin:"0 auto"}}>
      <Navbar2 />
      <form
        onSubmit={onUpdate}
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
          {/* --- 사진 박스 --- */}
          <div
            style={{
              gridColumn: "1 / 2",
              gridRow: "1 / span 3",
              position: "relative",
              width: 320,
              height: 220,
            }}
          >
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
              {/* 새 파일 미리보기가 있으면 그걸, 아니면 기존 이미지를 보여줌 */}
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="미리보기"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              ) : existingImgUrl ? (
                <img
                  src={existingImgUrl}
                  alt="기존 이미지"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={(e) => (e.currentTarget.style.display = "none")}
                />
              ) : (
                "사진 등록"
              )}
            </div>

            {/* 파일 입력 */}
            <input
              type="file"
              accept="image/*"
              onChange={onFileChange}
              style={{
                position: "absolute",
                inset: 0,
                opacity: 0,
                cursor: "pointer",
                width: "100%",
                height: "100%",
              }}
              title=""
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

        {/* 본문(내용) */}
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

        {/* 버튼 */}
        <div style={{ gridColumn: "1 / 2", display: "flex", gap: 12 }}>
          <button
            type="submit"
            disabled={saving}
            style={{
              background: "#FFE6AA",
              border: "none",
              height: 36,
              width: 160,
              borderRadius: 8,
              fontWeight: 700,
              cursor: "pointer",
              opacity: saving ? 0.7 : 1,
              boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
            }}
          >
            {saving ? "저장 중..." : "수정 완료"}
          </button>
          <button
            type="button"
            onClick={() => nav(-1)}
            style={{
              background: "#EEE",
              border: "none",
              height: 36,
              width: 120,
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            취소
          </button>
        </div>
      </form>
    </div>
  );
}
