import { ApiError, apiFetch } from "@/lib/api-client";
import { cn } from "@/lib/utils";

type Health = {
  uptime: number;
  time: string;
  database: "connected" | "disconnected";
};

// Calls the API health endpoint and turns the result into plain data
const checkApi = async () => {
  try {
    const health = await apiFetch<Health>("/health");
    return { isConnected: true, detail: `database ${health.database}` };
  } catch (error) {
    const reason = error instanceof ApiError ? error.message : "Unknown error";
    return { isConnected: false, detail: reason };
  }
};

// Proves the web app can reach the API
export const ApiStatus = async () => {
  const { isConnected, detail } = await checkApi();

  return (
    <p className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-ink">
      <span className={cn("size-2 rounded-full", isConnected ? "bg-success" : "bg-danger")} />
      {isConnected ? "API connected" : "API not reachable"}
      <span className="text-muted-foreground">({detail})</span>
    </p>
  );
};
