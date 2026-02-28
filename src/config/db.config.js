import "dotenv/config";
import mongoose from "mongoose";

const URI = process.env.MONGO_URI;

export default async function connectDB() {
  try {
    mongoose.connect(URI);
    console.log("DATABASE CONNECTED");
  } catch (error) {
    console.error("MongoDB Error", error.message);
  }
}
