import express from "express";
import dotenv from "dotenv";
import dbtodo from "./db/database.js";
import router from "./routes/user.js";



const server = express();
dotenv.config();
dbtodo();
server.use("/api/v1/user",router)
const port = process.env.PORT;

server.listen(port,()=>{
    console.log(`server listen at port ${port}`);
    
})