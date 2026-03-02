import express from "express";
import dotenv from "dotenv";

import router from "./routes/indexRoutes.js";
import connectDB from "./config/db.config.js";

dotenv.config({});

const app = express();
const port = process.env.NODE_PORT;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", router);

async function startServer(params) {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`SERVER IS RUNNING AT PORT ${port}`);
    });
  } catch (error) {
    console.error("SERVER ERROR: ", error.message);
  }
}
startServer();
