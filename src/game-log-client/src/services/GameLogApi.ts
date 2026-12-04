import type { LogEntry } from "../types/LogEntry";

const BASE_URL = "/api/logentries";
export async function getLogEntries(signal?: AbortSignal): Promise<LogEntry[]> {
  const response = await fetch(BASE_URL, {signal});
  if (response.status != 200) {
   throw new Error(`Failed to get log entries.`);
  }
  return (await response.json()) as LogEntry[];
}
