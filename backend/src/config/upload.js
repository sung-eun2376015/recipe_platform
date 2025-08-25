import multer from "multer";
import path from "path";
import fs from "fs";

const uploadDir=path.join(process.cwd(),"uploads")
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);        // .png, .jpg ...
    const base = path.basename(file.originalname, ext); // 원래 파일명
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

function fileFilter(req,file,cb){
    if (/^image\/(png|jpe?g|gif|webp)$/.test(file.mimetype)) cb(null, true);
  else cb(new Error("이미지 형식만 업로드할 수 있습니다."));
}

export const upload=multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
})

const avatarDir=path.join(uploadDir,"avatars")
fs.mkdirSync(avatarDir,{recursive:true});

const avatarStorage=multer.diskStorage({
  destination:(req,file,cb)=>cb(null,avatarDir),
  filename:(req,file,cb)=>{
    const ts=Date.now();
    const safe=file.originalname.replace(/\s+/g, "_");
    cb(null,`${ts}-${safe}`);
  }
})

export const uploadAvatar=multer({
  storage:avatarStorage,
  limits:{ fileSize: 2 * 1024 * 1024 }
})