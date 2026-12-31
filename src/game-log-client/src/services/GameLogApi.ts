import type { LogEntry, LogEntryInput } from "@/types/LogEntry";

const BASE_URL = "/api/logentries";

async function request(action: string, url: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(url, init);
  if (!response.ok) {
    throw new Error(`Failed to ${action} (status code ${response.status})`);
  }
  return response;
}

function jsonBody(method: "POST" | "PUT", input: LogEntryInput): RequestInit {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  };
}

export async function getLogEntries(signal?: AbortSignal): Promise<LogEntry[]> {
  const response = await request("load games", BASE_URL, { signal });
  return (await response.json()) as LogEntry[];
}

export async function getLogEntry(id: number, signal?: AbortSignal): Promise<LogEntry> {
  const response = await request("load game", `${BASE_URL}/${id}`, { signal });
  return (await response.json()) as LogEntry;
}

export async function createLogEntry(input: LogEntryInput): Promise<LogEntry> {
  const response = await request("add game", BASE_URL, jsonBody("POST", input));
  return (await response.json()) as LogEntry;
}

export async function updateLogEntry(id: number, input: LogEntryInput): Promise<LogEntry> {
  const response = await request("save game", `${BASE_URL}/${id}`, jsonBody("PUT", input));
  return (await response.json()) as LogEntry;
}

export async function deleteLogEntry(id: number): Promise<void> {
  await request("delete game", `${BASE_URL}/${id}`, { method: "DELETE" });
}
