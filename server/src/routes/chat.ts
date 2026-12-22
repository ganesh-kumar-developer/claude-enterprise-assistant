import { Router } from "express";
import Anthropic from "@anthropic-ai/sdk";

const router = Router();
const client = new Anthropic();

router.post("/chat", async (req, res) => {
  const r = await client.messages.create({
    model: "claude-sonnet-5-5",
    max_tokens: 1024,
    system: "You are a banking-support assistant. Answer in two sentences.",
    messages: req.body.messages,
  });
  res.json({
    text: r.content.filter((b) => b.type === "text").map((b) => b.text).join(""),
    stop_reason: r.stop_reason,
  });
});

export default router;
