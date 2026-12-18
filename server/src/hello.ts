import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from env automatically

const response = await client.messages.create({
  model: "claude-haiku-5-5",   // cheapest model, good enough for dev work
  max_tokens: 1,
  messages: [{ role: "user", content: "In one sentence, what is an MCP server?" }],
});

console.log(JSON.stringify(response, null, 2)); 