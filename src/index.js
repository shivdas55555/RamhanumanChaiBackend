import dotenv from "dotenv";
import express from "express";
import connectDB from "./db/index.js";

const app=express();
dotenv.config({path:'./.env'})
connectDB();

// ;( async ()=>{
//    try{ 
//     await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)
//   app.on("error",(err)=>{
//    console.log("error",err);
//    throw err;
//   });
//   app.listen(process.env.PORT,()=>{
//     console.log(`Server is Running On ${PORT}`);
//   })
//   }
//   catch(err){
//    console.log(`ERROR:${err}`);
//    throw err;
//   }
// })()