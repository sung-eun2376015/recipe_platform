import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar2 from "../components/navbar2";
import {auth} from "../firebase.js";
import { onAuthStateChanged } from "firebase/auth";

const MyPosts=()=>{
    const [posts,setPosts]=useState([]);
    const [query,setQuery]=useState("");
    const nav=useNavigate();

    useEffect(() => {
        const ac = new AbortController();
        const unsub = onAuthStateChanged(auth, async (user) => {
            if (!user) return; // 로그인 전엔 호출 X
            try {
            const idToken = await user.getIdToken();
            const { data } = await axios.get("/api/myposts", {
                signal: ac.signal,
                headers: { Authorization: `Bearer ${idToken}` },
                withCredentials: true,
            });
            setPosts(data?.posts || []);
            } catch (e) {
            // 개발 중 초기 401은 무시하고, 진짜 에러만 로그
            if (e.response?.status !== 401) console.error(e);
            }
        });
        return () => { ac.abort(); unsub(); };
    }, []);

    const filtered=useMemo(()=>{
        const q=query.trim().toLowerCase();
        if(!q) return posts;
        return posts.filter((p)=>p.name?.toLowerCase().includes(q));
    },[posts,query])

    return (
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Navbar2 />

      <div style={{ width: "100%", padding: "32px 16px" }}>
        <h2 style={{ margin: "0 0 12px 8px" }}>내가 쓴 글</h2>
        <input
          type="search"
          placeholder="제목 검색"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ width: "70%", padding: "10px 12px", border: "1px solid #e5e5e5", borderRadius: 8 }}
        />
      </div>

      <div
        style={{
          width: "100%",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
          gap: 16,
          padding: "0 16px 24px",
        }}
      >
        {filtered.map((p) => (
          <article
            key={p._id}
            onClick={() => nav(`/detail/${p._id}`)}
            style={{
              border: "1px solid #f0f0f0",
              borderRadius: 12,
              padding: 8,
              background: "#fff",
              cursor: "pointer",
            }}
          >
            <div style={{ width: "100%", aspectRatio: "1 / 1", overflow: "hidden", borderRadius: 8 }}>
              <img
                src={p.imgUrl}
                alt={p.name}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                loading="lazy"
                decoding="async"
                onError={(e) => (e.currentTarget.src = "/placeholder.png")}
              />
            </div>
            <h3 style={{ fontSize: 16, margin: "8px 4px 0" }}>{p.name}</h3>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ textAlign: "center", opacity: 0.6, marginBottom: 24 }}>작성한 글이 없습니다.</p>
      )}
    </div>
    )
}

export default MyPosts;