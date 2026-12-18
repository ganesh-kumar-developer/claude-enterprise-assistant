
import { useState } from "react";
import { checkBackend } from "./services/healthService";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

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

      <p>{message}</p>
    </main>
  );
}

export default App;
