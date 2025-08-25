import admin from "../config/firebaseAdmin.js";

// 토큰 검증 미들웨어 (원래 코드 그대로 포매팅만)
export function authRequired(req, res, next) {
  try {
    // 1) Authorization: Bearer <idToken> 우선
    const auth = req.headers.authorization || "";
    const match = auth.match(/^Bearer (.+)$/);
    const idToken = match?.[1] || req.cookies?.__session; // 2) 또는 쿠키 __session

    if (!idToken) {
      return res.status(401).json({ success: false, error: "Auth required" });
    }

    admin
      .auth()
      .verifyIdToken(idToken)
      .then((decoded) => {
        req.user = {
          uid: decoded.uid,
          email: decoded.email || null,
          name: decoded.name || null,
        };
        next();
      })
      .catch((err) => {
        console.error("verifyIdToken error:", err);
        res.status(401).json({ success: false, error: "Invalid token" });
      });
  } catch (e) {
    console.error("authRequired error:", e);
    res.status(401).json({ success: false, error: "Auth error" });
  }
}

/** 로그인 여부가 선택(있으면 req.user, 없어도 통과) */
export function optionalAuth(req, _res, next) {
  const auth = req.headers.authorization || "";
  const match = auth.match(/^Bearer (.+)$/);
  const idToken = match?.[1] || req.cookies?.__session;
  if (!idToken) return next();

  admin
    .auth()
    .verifyIdToken(idToken)
    .then((decoded) => {
      req.user = { uid: decoded.uid, email: decoded.email || null, name: decoded.name || null };
      next();
    })
    .catch((_err) => next()); // 실패해도 막지 않음
}

/** 역할/권한이 필요한 경우 (커스텀 클레임 사용 시) */
export function requireRole(role) {
  return (req, res, next) => {
    if (!req.user?.role || req.user.role !== role) {
      return res.status(403).json({ success: false, error: "Forbidden" });
    }
    next();
  };
}
