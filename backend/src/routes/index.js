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
    console.log(req.headers.authorization)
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

export default router;