import { BrowserRouter, Link, Route, Routes } from "react-router";
import GameListComponent from "@/components/GameListComponent";
import AddGamePage from "@/pages/AddGamePage";
import EditGamePage from "@/pages/EditGamePage";
import "@/index.css";

export function App() {
  return (
    <BrowserRouter>
      <header className="border-b border-line">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-5">
          <Link to="/" className="text-lg font-semibold tracking-tight">
            Game<span className="text-accent">Log</span>
          </Link>
          <Link to="/games/new" className="btn btn-primary">
            Add game
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-5 py-10">
        <Routes>
          <Route path="/" element={<GameListComponent />} />
          <Route path="/games/new" element={<AddGamePage />} />
          <Route path="/games/:id/edit" element={<EditGamePage />} />
          <Route path="*" element={<p className="text-muted">Page not found.</p>} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
