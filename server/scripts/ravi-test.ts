import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from env
const MODEL = "claude-sonnet-5-5";

// Join all text blocks of a reply into one string
function textOf(content: Anthropic.ContentBlock[]): string {
  return content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
}

async function main() {
  // Turn 1: tell Claude the name
  const first = await client.messages.create({
    model: MODEL,
    max_tokens: 200,
    messages: [{ role: "user", content: "My name is Ravi." }],
  });
  const firstText = textOf(first.content);
  console.log("Turn 1 reply:", firstText);
  console.log("Turn 1 stop_reason:", first.stop_reason);

  // Test B: history NOT sent (stateless, Claude should not know the name)
  const b = await client.messages.create({
    model: MODEL,
    max_tokens: 200,
    messages: [{ role: "user", content: "What is my name?" }],
  });
  console.log("\nB (no history):", textOf(b.content));
  console.log("B stop_reason:", b.stop_reason);

  // Test A: history sent (Claude should answer Ravi)
  const a = await client.messages.create({
    model: MODEL,
    max_tokens: 200,
    messages: [
      { role: "user", content: "My name is Ravi." },
      { role: "assistant", content: firstText },
      { role: "user", content: "What is my name?" },
    ],
  });
  console.log("\nA (with history):", textOf(a.content));
  console.log("A stop_reason:", a.stop_reason);
  console.log("A usage:", a.usage);
}

main().catch((err) => {
  console.error("Request failed:", err);
  process.exit(1);
});