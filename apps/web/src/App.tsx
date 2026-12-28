import { useEffect, useState } from "react";
import type { ApiResponse, HealthStatus } from "@expense/shared";

function App() {
  const [message, setMessage] = useState("Checking API...");

  useEffect(() => {
    fetch("/api/v1/health")
      .then((res) => res.json() as Promise<ApiResponse<HealthStatus>>)
      .then((body) => {
        // `body.data` is only reachable after checking `body.ok`
        setMessage(
          body.ok
            ? `API is ${body.data.status} (uptime ${body.data.uptimeSeconds}s)`
            : `API error: ${body.error.message}`
        );
      })
      .catch(() => setMessage("API is unreachable"));
  }, []);

  return (
    <main>
      <h1>Expense Tracker</h1>
      <p>{message}</p>
    </main>
  );
}

export default App;
