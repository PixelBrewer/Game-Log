import type { LogEntry } from "../types/LogEntry";

const BaseUrl = "/api/logentries";
export async function GetLogEntries(signal?: AbortSignal): Promise<LogEntry>[] {
  await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' }
  });
}
