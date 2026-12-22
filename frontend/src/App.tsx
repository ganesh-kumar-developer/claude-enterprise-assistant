
import { useState } from "react";
import { checkBackend } from "./services/healthService";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // in your React component
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);

  async function send(text: string) {
    const next = [...messages, { role: "user", content: text }];
    const r = await fetch("http://localhost:3001/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: next }),
    }).then((x) => x.json());
    setMessages([...next, { role: "assistant", content: r.text }]);
  }

  async function handleCheck() {
    setLoading(true);

    try {
      const result = await checkBackend();
      setMessage(result.message);
    } catch {
      setMessage("Unable to connect to backend");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: "40px" }}>
      <h1>Claude Enterprise Assistant</h1>

      <button onClick={handleCheck} disabled={loading}>
        {loading ? "Checking..." : "Check Backend"}
      </button>

      <button onClick={() => send("What is an MCP server?")} >
        Send Test
      </button>

      <p>{message}</p>
      <p>{messages.map((msg, i) => (
        <div key={i}>
          <strong>{msg.role}:</strong> {msg.content}
        </div>
      ))}</p>
    </main>
  );
}

export default App;
