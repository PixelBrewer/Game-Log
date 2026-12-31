export type LogEntry = {
  id: number;
  name: string;
  console: string;
  last_played: string;
};

/** The fields a user fills in; the database assigns the id. */
export type LogEntryInput = Omit<LogEntry, "id">;
