import mongoose from "mongoose";
import { DB_NAME, MONGO_URI } from "../Config/config.js";

export const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      dbName:DB_NAME
    });
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};