import express from "express";
import { db } from "@repo/db";

const app = express();
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Hi Aditya Dalle");
});

app.post("/signup", async (req, res) => {
  const { username, email } = req.body;
  const user = await db.orm.public.User.create({ username, email });

  res.status(201).json({
    message: "Signup successful",
    id: user.id,
  });
});

app.listen(3002, () => {
  console.log("HTTP server listening on http://localhost:3002");
});