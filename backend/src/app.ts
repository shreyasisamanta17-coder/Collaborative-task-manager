import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";

import taskRoutes from "./routes/task.routes";




dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);

app.get("/health", (_, res) => {
  res.status(200).json({ message: "API is running" });
});

app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

export default app;
