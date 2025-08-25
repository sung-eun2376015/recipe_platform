
import "dotenv/config";
import mongoose from "mongoose";
   

const connectdb=async()=>{
    try{    await mongoose.connect(process.env.MONGODB_URI)
            console.log("mongodb connected");}
    catch(err){
        console.error("MongoDB connection error",err.message);
        process.exit(1);

    }
}

export default connectdb;