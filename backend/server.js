import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authroutes.js";
import todoRoutes from "./routes/todoroutes.js";

const app = express();

dotenv.config();
connectDB();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

const PORT = 5050;
app.listen(PORT, () => {
  console.log(`Server is live on PORT: ${PORT}`);
});

export default app;
