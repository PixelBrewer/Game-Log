import { useNavigate } from "react-router";
import GameFormComponent from "@/components/GameFormComponent";
import { createLogEntry } from "@/services/GameLogApi";
import type { LogEntryInput } from "@/types/LogEntry";

const EMPTY_GAME: LogEntryInput = { name: "", console: "", last_played: "" };

export default function AddGamePage() {
  const navigate = useNavigate();

  async function handleSubmit(values: LogEntryInput) {
    await createLogEntry(values);
    await navigate("/");
  }

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">Add a game</h1>
      <GameFormComponent
        initialValues={EMPTY_GAME}
        submitLabel="Add game"
        cancelTo="/"
        onSubmit={handleSubmit}
      />
    </div>
  );
}
