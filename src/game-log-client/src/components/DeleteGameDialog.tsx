import { useEffect, useRef, useState } from "react";
import { deleteLogEntry } from "@/services/GameLogApi";
import type { LogEntry } from "@/types/LogEntry";

type Props = {
  game: LogEntry;
  onCancel: () => void;
  onDeleted: (id: number) => void;
};

export default function DeleteGameDialog({ game, onCancel, onDeleted }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // showModal() gives us the backdrop, focus trapping, and Escape to close.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  async function handleDelete() {
    setDeleting(true);
    setError(null);
    try {
      await deleteLogEntry(game.id);
      onDeleted(game.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred");
      setDeleting(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-title"
      className="panel m-auto w-[calc(100%-2.5rem)] max-w-md p-6 text-ink backdrop:bg-black/70"
      onCancel={(event) => {
        event.preventDefault();
        if (!deleting) onCancel();
      }}
    >
      <h2 id="delete-title" className="text-lg font-semibold wrap-break-word">
        Delete {game.name}?
      </h2>
      <p className="mt-2 text-muted">This removes it from your log permanently.</p>
      {error && <p role="alert" className="alert mt-4">{error}</p>}
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={deleting}>
          Cancel
        </button>
        <button type="button" className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
          {deleting ? "Deleting..." : "Delete game"}
        </button>
      </div>
    </dialog>
  );
}
