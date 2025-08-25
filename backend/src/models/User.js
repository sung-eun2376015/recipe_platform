import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    uid: { type: String, unique: true, index: true, required: true }, // Firebase UID
    email: { type: String, default: null },
    displayName: { type: String, default: null },
    photoUrl: { type: String, default: null }, // 아바타 URL
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);