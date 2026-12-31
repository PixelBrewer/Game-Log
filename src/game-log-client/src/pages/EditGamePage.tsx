import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import GameFormComponent from "@/components/GameFormComponent";
import { getLogEntry, updateLogEntry } from "@/services/GameLogApi";
import type { LogEntry, LogEntryInput } from "@/types/LogEntry";

export default function EditGamePage() {
  const id = Number(useParams().id);
  const navigate = useNavigate();
  // Set by the Edit link so we return to the same filtered list; absent if the URL was opened directly.
  const backTo = (useLocation().state as { backTo?: string } | null)?.backTo ?? "/";
  const [game, setGame] = useState<LogEntry | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setGame(null);
    setError(null);

    getLogEntry(id, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setGame(data);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "An unknown error occurred");
      });
    return () => controller.abort();
  }, [id]);

  async function handleSubmit(values: LogEntryInput) {
    await updateLogEntry(id, values);
    await navigate(backTo);
  }

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Edit game</h1>
      {error && <p role="alert" className="alert">{error}</p>}
      {!game && !error && <p className="text-muted">Loading game...</p>}
      {game && (
        <GameFormComponent
          initialValues={{
            name: game.name,
            console: game.console,
            last_played: game.last_played,
          }}
          submitLabel="Save changes"
          cancelTo={backTo}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
