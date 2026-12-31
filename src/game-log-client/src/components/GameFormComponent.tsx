import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { getLogEntries } from "@/services/GameLogApi";
import type { LogEntryInput } from "@/types/LogEntry";

type Props = {
  initialValues: LogEntryInput;
  submitLabel: string;
  cancelTo: string;
  /** Saves the game. If it throws, the form shows the error and stays open. */
  onSubmit: (values: LogEntryInput) => Promise<void>;
};

export default function GameFormComponent({ initialValues, submitLabel, cancelTo, onSubmit }: Props) {
  const [values, setValues] = useState(initialValues);
  const [consoles, setConsoles] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Suggest consoles already in the log, so "PS5" doesn't also end up as "Playstation 5".
  useEffect(() => {
    const controller = new AbortController();
    getLogEntries(controller.signal)
      .then((entries) => setConsoles([...new Set(entries.map((entry) => entry.console))].sort()))
      .catch(() => {
        // Suggestions are optional; the form works without them.
      });
    return () => controller.abort();
  }, []);

  function setField(field: keyof LogEntryInput, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = { ...values, name: values.name.trim(), console: values.console.trim() };
    if (!trimmed.name || !trimmed.console) {
      setError("Enter a name and a console.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await onSubmit(trimmed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="panel space-y-5 p-6">
      <label className="block">
        <span className="field-label">Name</span>
        <input
          className="field"
          value={values.name}
          onChange={(event) => setField("name", event.target.value)}
          autoComplete="off"
          required
        />
      </label>

      <label className="block">
        <span className="field-label">Console</span>
        <input
          className="field"
          list="console-suggestions"
          value={values.console}
          onChange={(event) => setField("console", event.target.value)}
          autoComplete="off"
          required
        />
      </label>
      <datalist id="console-suggestions">
        {consoles.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>

      <label className="block">
        <span className="field-label">Last played</span>
        <input
          type="date"
          className="field"
          value={values.last_played}
          onChange={(event) => setField("last_played", event.target.value)}
          required
        />
      </label>

      {error && <p role="alert" className="alert">{error}</p>}

      <div className="flex justify-end gap-2 pt-1">
        <Link to={cancelTo} className="btn btn-secondary">
          Cancel
        </Link>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
