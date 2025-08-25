import img1 from "../img/img1.png";
import img2 from "../img/img2.png";
import img3 from "../img/img3.png";
import { useNavigate } from "react-router-dom";

const First = () => {
    const nav=useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff", // 흰색 배경만
      }}
    >
      <div
        style={{
          width: "90%",
          maxWidth: 980,
          padding: "48px 24px 64px",
          textAlign: "center",
        }}
      >
        {/* 제목 */}
        <div style={{ marginBottom: 28, lineHeight: 1.1 }}>
          <h1
            style={{
              margin: 0,
              fontSize: 56,
              fontFamily: "serif",
              fontWeight: 600,
            }}
          >
            recipe
          </h1>
          <h1
            style={{
              margin: 0,
              fontSize: 56,
              fontFamily: "serif",
              fontWeight: 600,
            }}
          >
            for all
          </h1>
        </div>

        {/* 이미지 묶음 */}
        <div
          style={{
            position: "relative",
            height: 280,
            maxWidth: 720,
            margin: "0 auto 32px",
          }}
        >
          {/* 왼쪽 작은 이미지 */}
          <img
            src={img1}
            alt="fruits top view"
            style={{
              position: "absolute",
              left: -20,
              top: 40,
              width: 220,
              height: 150,
              objectFit: "cover",
              borderRadius: 10,
              boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
            }}
          />

          {/* 가운데 큰 이미지 */}
          <img
            src={img2}
            alt="cooking"
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              top: 0,
              width: 420,
              height: 260,
              objectFit: "cover",
              borderRadius: 10,
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
              zIndex: 2,
            }}
          />

          {/* 오른쪽 작은 이미지 */}
          <img
            src={img3}
            alt="market"
            style={{
              position: "absolute",
              right: -20,
              top: 40,
              width: 230,
              height: 150,
              objectFit: "cover",
              borderRadius: 10,
              boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
            }}
          />
        </div>

        {/* 버튼 */}
        <button
          onClick={()=>nav("/home")}
          style={{
            padding: "10px 28px",
            border: "none",
            borderRadius: 8,
            background: "#f1d59e",
            cursor: "pointer",
            fontSize: 14,
          }}
        >
          시작하기
        </button>
      </div>
    </div>
  );
};

export default First;
