import mongoose from "mongoose";
import ENV from "./env.js";

export default function connectToDb() {
  try {
    mongoose.connect(ENV.MONGO_URI);
  } catch (error) {
    console.error("error on connecting db")
  }
}
