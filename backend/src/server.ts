import "dotenv/config";  // <<< add this as the very first line
import express from "express";
import http from "http";
import { Server } from "socket.io";
import app from "./app";

// rest of imports

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    credentials: true
  }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
