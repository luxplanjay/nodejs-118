import mongoose from "mongoose";
import { Student } from "../models/student.js";

export const connectMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB");

    await Student.syncIndexes();
    console.log("Indexes synced successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};
