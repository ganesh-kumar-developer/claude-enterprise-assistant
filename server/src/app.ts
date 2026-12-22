// server/src/app.ts   (npm i express cors; run: npx tsx server/src/app.ts)
import express from "express";
import cors from "cors";
import chatRouter from "./routes/chat.js";

const app = express();
app.use(cors(), express.json());
app.use("/api", chatRouter);

app.listen(3001, () => console.log("server on 3001"));
