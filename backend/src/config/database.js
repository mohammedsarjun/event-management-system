import mongoose from "mongoose";
import { env } from "./env.js";

function connectDb() {
  mongoose
    .connect(env.MONGODB_URI)
    .then(() => console.log("Mongo DB Connected!"));
}

export default connectDb;
