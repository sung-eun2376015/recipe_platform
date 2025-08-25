import "dotenv/config";  
import connectdb from "./db.js"; 
import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import routes from "./routes/index.js";
import path from "path";


const app=express();
const PORT=process.env.PORT || 4000;
const ORIGIN=process.env.FRONTEND_URL

app.use(morgan("dev"));
app.use(express.json());
app.use(cookieParser());

app.use(
    cors({
        origin:ORIGIN,
        credentials:true
    })
)

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use("/api", routes);


connectdb().then(()=>{
  app.listen(PORT,()=>console.log(`server on ${PORT}`))
})
