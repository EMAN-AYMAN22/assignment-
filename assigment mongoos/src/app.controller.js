import { connectDB } from "./DB/connection.js";
import { globalMiddlewareError } from "./Middleware/error.middleware.js";
import { noteRouter, userRouter } from "./Modules/index.js";


export const bootstrap = async (app,express) => {
    app.use(express.json());
    await connectDB();

    app.use("/api/v1", userRouter)
    app.use("/api/v1", noteRouter)


    app.all("/*dummy", (req, res) => {
        res.status(404).json({
            status: "Fail",
            message: "Dummy route is wrong",
        });
    });

     app.use(globalMiddlewareError)
}









