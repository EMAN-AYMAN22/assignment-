import connectionDB from "./DB/connection.js"
import { authRouter, messageRouter, userRouter } from "./Modules/index.js"
import { BadRequestExcetion, globalHandler } from "./Utils/response/error.response.js"
import successResponse from "./Utils/response/success.response.js"

const bootstrap= async (app,express)=>{

   await connectionDB()

    app.use(express.json())
    app.use("/api/v1/auth",authRouter)
    app.use("/api/v1/user",userRouter)
    app.use("/api/v1/message",messageRouter)

    app.get("/",(req,res)=>{
        successResponse({res,message:"Welcome to Sara7a API"})
    })



    app.all("/*dummy",(req,res)=>{
       throw BadRequestExcetion({message:"Not fount the Handler"})
        
    })

 app.use(globalHandler)
}

export default bootstrap