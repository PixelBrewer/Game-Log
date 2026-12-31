import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import DeleteGameDialog from "@/components/DeleteGameDialog";
import { getLogEntries } from "@/services/GameLogApi";
import type { LogEntry } from "@/types/LogEntry";

// The API sends "YYYY-MM-DD". new Date("YYYY-MM-DD") would read that as UTC and
// can show the previous day, so build the date from its parts in local time.
function formatDate(value: string): string {
  const [year = 0, month = 1, day = 1] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, { dateStyle: "medium" });
}

export default function GameListComponent() {
  const [entries, setEntries] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [gameToDelete, setGameToDelete] = useState<LogEntry | null>(null);

  // The filter lives in the URL (/?console=PS5) so it survives refresh and the back button.
  const [searchParams, setSearchParams] = useSearchParams();
  const { search } = useLocation();
  const selectedConsole = searchParams.get("console") ?? "";

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = await getLogEntries(controller.signal);
        if (controller.signal.aborted) return;
        setEntries(data);
        setLoading(false);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "An unknown error occurred");
        setLoading(false);
      }
    }

    void load();
    return () => controller.abort();
  }, []);

  if (loading) return <p className="text-muted">Loading games...</p>;
  if (error) return <p role="alert" className="alert">{error}</p>;

  const consoleNames = new Set(entries.map((entry) => entry.console));
  // Keep the active filter listed even after its last game is deleted.
  if (selectedConsole) consoleNames.add(selectedConsole);
  const consoles = [...consoleNames].sort((a, b) => a.localeCompare(b));

  const visibleEntries = selectedConsole
    ? entries.filter((entry) => entry.console === selectedConsole)
    : entries;

  function handleDeleted(id: number) {
    setEntries((current) => current.filter((entry) => entry.id !== id));
    setGameToDelete(null);
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Your games</h1>
          <p className="mt-1 text-muted">
            {visibleEntries.length} {visibleEntries.length === 1 ? "game" : "games"}
            {selectedConsole && ` on ${selectedConsole}`}
          </p>
        </div>

        <label className="w-full sm:w-56">
          <span className="field-label">Console</span>
          <select
            className="field"
            value={selectedConsole}
            onChange={(event) => {
              const value = event.target.value;
              setSearchParams(value ? { console: value } : {}, { replace: true });
            }}
          >
            <option value="">All consoles</option>
            {consoles.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {visibleEntries.length === 0 ? (
        <div className="panel px-6 py-14 text-center">
          <p className="text-muted">
            {selectedConsole ? `No games logged on ${selectedConsole}.` : "No games logged yet."}
          </p>
          <Link to="/games/new" className="btn btn-primary mt-5">
            Add a game
          </Link>
        </div>
      ) : (
        <ul className="panel divide-y divide-line">
          {visibleEntries.map((entry) => (
            <li
              key={entry.id}
              className="flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-raised sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="font-medium wrap-break-word">{entry.name}</p>
                <p className="mt-0.5 text-sm text-muted">
                  <span className="text-accent">{entry.console}</span>
                  {" · "}Last played {formatDate(entry.last_played)}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Link
                  to={`/games/${entry.id}/edit`}
                  state={{ backTo: `/${search}` }}
                  className="btn btn-secondary"
                  aria-label={`Edit ${entry.name}`}
                >
                  Edit
                </Link>
                <button
                  type="button"
                  className="btn btn-danger"
                  aria-label={`Delete ${entry.name}`}
                  onClick={() => setGameToDelete(entry)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {gameToDelete && (
        <DeleteGameDialog
          game={gameToDelete}
          onCancel={() => setGameToDelete(null)}
          onDeleted={handleDeleted}
        />
      )}
    </>
  );
}
