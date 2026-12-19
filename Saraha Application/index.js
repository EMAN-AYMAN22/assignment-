import { PORT } from "./Config/config.service.js";
import bootstrap  from "./src/app.controller.js";
import express from "express"
const app=express()

await bootstrap(app,express)

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
    
}) 
