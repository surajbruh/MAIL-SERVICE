import "dotenv/config";
import { app } from "./app.js";
import mongoose from "mongoose";
import connectDB from "./config/dbConfig.js";

const port = process.env.NODE_PORT || 5000;
let server;

// starts the server
(async (params) => {
  try {
    await connectDB();
    server = app.listen(port, () => {
      console.log(`SERVER IS RUNNING AT PORT ${port}`);
    });
  } catch (error) {
    console.error("SERVER ERROR: ", error.message);
  }
})();

const shutdown = async () => {
  console.log("SHUTTING DOWN SERVER...");
  server.close(async () => {
    console.log("SERVER CLOSED");
    try {
      if (mongoose.connection.readyState === 1) {
        await mongoose.connection.close();
        console.log("DATABASE DISCONNECTED");
      }

      process.exit(0);
    } catch (error) {
      console.error("ERROR DURING SHUTDOWN:", error.message);
      process.exit(1);
    }
  });
};

// Graceful shutdown
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
