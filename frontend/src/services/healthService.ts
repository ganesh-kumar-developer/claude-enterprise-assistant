
export interface HealthResponse {
  status: string;
  message: string;
}

export async function checkBackend(): Promise<HealthResponse> {
  const response = await fetch(
    "http://localhost:8080/api/health"
  );

  if (!response.ok) {
    throw new Error("Backend connection failed");
  }

  return response.json();
}
