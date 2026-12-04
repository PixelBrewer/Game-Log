import type { LogEntry } from "../types/LogEntry";

const BaseUrl = "/api/logentries";
export async function GetLogEntries(signal?: AbortSignal): Promise<LogEntry[]> {
  const response = await fetch(BaseUrl, { headers:{}, signal: signal});
  if (!response) {
   throw new Error(`Failed to get log entries.`);
  }
  return (await response.json()) as LogEntry[];
}
