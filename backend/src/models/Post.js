import mongoose from "mongoose";

const postSchema=new mongoose.Schema({
    category:{type:String,required:true},
    name:{type:String,required:true},
    ingredients:{type:String,default:""},
    content:{type:String,default:""},
    imgUrl:{type:String,default:null},
    userId:{type:String,default:null},

},{ timestamps: true })

export default mongoose.model("Post", postSchema);