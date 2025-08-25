import Navbar from "../components/navbar";
import {useEffect,useMemo, useState} from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom";
const Home=()=>{
    const [posts,setPosts] = useState([]);
    const [selected,onSelect]=useState(null);
    const [query,setQuery]=useState("");
    const nav=useNavigate();

    useEffect(() => {
        
        const ac=new AbortController();
        (async()=>{
            try{
                const {data}=await axios.get('/api/posts',{signal:ac.signal});
                setPosts(data?.posts || []);
            }catch(e){
                if(e.name !== 'CanceledError' && e.name !== 'AbortError') console.error(e);}
            })();

        return ()=> ac.abort();
        }, []);

    const filtered=useMemo(()=>{
        const q=query.trim().toLowerCase();
        return posts.filter((p)=>{
            //선택된 카테고리,검색어와 일치하는것만 랜더링
            //선택된게 없거나 검색된게 없으면 그냥 true를 반환(전체랜더링)
            const okCat= !selected || p.category ===selected;
            const okText= !q ||p.name.toLowerCase().includes(q);
            return okCat && okText;
        })
    },[posts,selected,query])

    return(
        <div style={{ maxWidth: 1000, margin: "0 auto",display:"flex",flexDirection:"column",alignItems:"center"}}>

            <Navbar selected={selected} onSelect={onSelect}/>

            <div style={{ padding: "40px 16px", width:"70%"}}>
                <input type="search" placeholder="원하는 메뉴를 입력하세요" 
                value={query} onChange={(e)=>setQuery(e.target.value)}
                style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: "1px solid #e5e5e5",
                    borderRadius: 8,
                }}/>
            </div>

            <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",gap: 16, padding: "0 16px 24px",}}>
                {filtered.map((p) => (
                <article
                    onClick={()=>nav(`/detail/${p._id}`)}
                    key={p._id}
                    style={{
                    border: "1px solid #f0f0f0",
                    borderRadius: 12,
                    padding: 8,
                    background: "#fff",
                    cursor:"pointer"
                    }}
                >
                    {/* 이미지 래퍼: 오직 이미지 전용 */}
                    <div
                    style={{
                        width: "100%",
                        aspectRatio: "1 / 1",
                        overflow: "hidden",
                        borderRadius: 8
                    }}
                    >
                    <img
                        src={p.imgUrl}
                        alt={p.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => (e.currentTarget.src = "/placeholder.png")}
                    />
                    </div>

                    {/* 제목은 래퍼 밖에 */}
                    <h3 style={{ fontSize: 16, margin: "8px 4px 0" }}>{p.name}</h3>
                </article>
                ))}

            </div>

            {filtered.length === 0 && (
            <p style={{ textAlign: "center", opacity: 0.6, marginBottom: 24 }}>
                결과가 없습니다.
            </p>)}
        </div>
    )
}

export default Home;