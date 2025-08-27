import {Router} from "express";
import {upload} from "../config/upload.js";
import Post from "../models/Post.js";
import mongoose from "mongoose";
import { authRequired } from "../middlewares/auth.js"; 
import User from "../models/User.js";
import { uploadAvatar } from "../config/upload.js";



const router=Router();


router.post("/posts",authRequired, upload.single("image"),
  async(req,res)=>{
    try{  const { category, name, ingredients, content } = req.body;
      if (!category || !name) {
          return res.status(400).json({ error: "category와 name은 필수입니다." });
        }

        // 파일이 있으면 URL 구성
        let imgUrl = null;
        if (req.file) {
          // 서버 기준 정적 경로와 매칭 (app.use('/uploads', ...))
          imgUrl = `/uploads/${req.file.filename}`;
        }

        const doc = await Post.create({
          category,
          name,
          ingredients: ingredients || "",
          content: content || "",
          imgUrl,
          userId: req.user?.uid || null, 
        });

        return res.status(201).json({ success: true, post: doc });}
        catch(err){
          console.error(err);
        return res.status(500).json({ success: false, error: "서버 오류" });
        }
  })

router.get("/posts/:id",async(req,res,next)=>{
  try{const {id}=req.params;

  if(!mongoose.Types.ObjectId.isValid(id)){
    return res.status(400).json({ success: false, error: "잘못된 id 형식" });
  }

  const doc = await Post.findById(id).lean();
   if (!doc) {
      return res.status(404).json({ success: false, error: "게시글 없음" });
    }

  const user = doc.userId
      ? await User.findOne({ uid: doc.userId }).lean()
      : null;


  return res.json({ success: true, post: {...doc,authorName: user?.displayName || null} });}
  catch(err){
    next(err);
  }

})

router.get("/posts", async (req, res, next) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, posts }); // 👈 배열 반환
  } catch (e) {
    next(e);
  }
});

router.get('/me', authRequired, async (req, res, next) => {
  try {
    const update = {
      $setOnInsert: {
        uid: req.user.uid,
        email: req.user.email,
        photoUrl: null,
      },
    };
    // DB에 이름이 없으면 이번 기회에 채워 넣기
    if (req.user.name?.trim()) {
      update.$set = { displayName: req.user.name.trim() };
    }

    const user = await User.findOneAndUpdate(
      { uid: req.user.uid },
      update,
      { new: true, upsert: true }
    ).select('displayName email photoUrl').lean();

    return res.json({
      name: user.displayName || req.user.name || "",
      id: user.email || req.user.email || "",
      photoUrl: user.photoUrl || req.user.picture || ""
    });
  } catch (e) {
    next(e);
  }
});

router.patch("/me", authRequired, uploadAvatar.single("image"), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: "파일이 없습니다." });
    }
    const photoUrl = `/uploads/avatars/${req.file.filename}`;

    // DB 갱신
    await User.findOneAndUpdate(
      { uid: req.user.uid },
      { $set: { photoUrl } },
      { new: true, upsert: true }
    );

    // ✅ 프런트 기대 형태: { photoUrl }
    return res.json({ photoUrl });
  } catch (e) {
    next(e);
  }
});

// routes/profile.js
router.post("/register", authRequired, async (req, res) => {
  await User.findOneAndUpdate(
    { email: req.user.email },
    {
      $setOnInsert: {
        uid: req.user.uid,
        email: req.user.email,
        displayName: req.user.name,
        photoUrl: null,
      },
    },
    { new: true, upsert: true }
  );
  res.json({ success: true });
});

router.get("/myposts",authRequired,async(req,res,next)=>{
  try{
  const uid=req.user.uid;
  const posts=await Post.find({userId:uid})
    .select("_id name imgUrl")
    .sort({createdAt:-1})
    .lean();

  res.json({success:true,posts});}
  catch(e){
    next(e);
  }
})


router.put('/posts/:id', authRequired, upload.single('image'), async (req, res, next) => {
  try {
    const { id } = req.params;

    // 1) ObjectId 유효성 체크
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, error: '잘못된 id 형식' });
    }

    // 2) 기존 글 조회
    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ success: false, error: '게시글 없음' });

    // 3) 권한 체크: 본인 글만 수정
    if (post.userId !== req.user.uid) {
      return res.status(403).json({ success: false, error: '권한 없음' });
    }

    // 4) 바디 값 파싱(FormData)
    const { category, name, ingredients, content } = req.body;

    // 5) 업데이트 객체 구성(비어있지 않은 값만 반영)
    const update = {};
    if (typeof category === 'string' && category.trim()) update.category = category.trim();
    if (typeof name === 'string' && name.trim()) update.name = name.trim();
    if (typeof ingredients === 'string') update.ingredients = ingredients; // 빈 문자열 허용
    if (typeof content === 'string') update.content = content;             // 빈 문자열 허용

    // 6) 이미지 교체(새 파일이 온 경우에만)
    if (req.file) {
      // 실제로는 S3/Cloudinary 업로드 후 URL 저장하는 걸 추천.
      // 여기서는 로컬로 저장한 파일 경로를 사용.
      update.imgUrl = `/uploads/${req.file.filename}`;
    }
    // 새 파일이 없으면 imgUrl은 그대로 유지됩니다.

    // 7) DB 반영
    const updated = await Post.findByIdAndUpdate(id, update, { new: true }).lean();

    return res.json({ success: true, post: updated });
  } catch (e) {
    next(e);
  }
});

router.delete('/posts/:id', authRequired, async (req, res, next) => {
  try {
    const { id } = req.params;

    // 1) ObjectId 형식 검증
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, error: '잘못된 id 형식' });
    }

    // 2) 문서 조회
    const post = await Post.findById(id);
    if (!post) return res.status(404).json({ success: false, error: '게시글 없음' });

    // 3) 권한 체크 (작성자만)
    if (post.userId !== req.user.uid) {
      return res.status(403).json({ success: false, error: '권한 없음' });
    }

    // 4) 삭제
    await Post.findByIdAndDelete(id);

    // (선택) 이미지 파일/클라우드 삭제 로직이 있다면 여기서 처리

    return res.json({ success: true });
  } catch (e) {
    next(e);
  }
});


export default router;