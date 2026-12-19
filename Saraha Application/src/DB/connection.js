import mongoose from "mongoose";
import { DB_URI } from "../../Config/config.service.js";

/**
 * Establishes a connection to MongoDB using Mongoose.
 * Registers a connection listener and applies a server selection timeout.
 */
const connectionDB = async () => {
  try {
    // Log a message once Mongoose establishes an active connection
    mongoose.connection.on("connected", () => {
      console.log("mongoose connected successfully❤️😍");
    });

    // Initiate connection to the database using the configured URI
    mongoose.connect(DB_URI, {
      serverSelectionTimeoutMS: 5000, // Fail after 5 seconds if no server is available
    });
  } catch (error) {
    // Log any synchronous errors caught during setup
    console.log("Error when connecting mongooseDB❗❓", error);
  }
};

export default connectionDB;