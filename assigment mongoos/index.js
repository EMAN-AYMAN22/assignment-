import express from "express";
import { PORT } from "./src/Config/config.js";
import { bootstrap } from "./src/app.controller.js";
const app = express();

bootstrap(app,express);





app.listen(PORT , () => {
  console.log(`Server is running on port ${process.env.PORT}`);
})