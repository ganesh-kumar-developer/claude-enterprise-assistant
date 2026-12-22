import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

const stream = await client.messages.create({
  model: "claude-sonnet-5-5",
  max_tokens: 200,
  stream: true,
  messages: [{ role: "user", content: "Explain SSE in two sentences." }],
});

for await (const event of stream) {
  if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
    console.log(event.type, "→", JSON.stringify(event.delta.text));
  } else if (event.type === "message_delta") {
    console.log(event.type, "→ stop_reason:", event.delta.stop_reason, "| usage:", event.usage);
  } else {
    console.log(event.type);
  }
}