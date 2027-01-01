import { randomUUID } from "node:crypto";
import { WebSocketServer } from "ws";
import { db } from "@repo/db";

const server = new WebSocketServer({
  port: 3001,
});

server.on("connection", async (socket) => {
  const username = randomUUID();

  try {
    await db.orm.public.User.create({
      username,
      email: `${username}@example.test`,
    });
  } catch (error) {
    console.error("Failed to create user for WebSocket connection:", error);
    socket.close(1011, "Could not create user");
    return;
  }

  socket.send("Hi there you are connected to the server");
});