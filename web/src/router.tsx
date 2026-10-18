import { Navigate, Route, Router } from "@solidjs/router";
import { NotePage } from "./pages/note-page";
import { NotesPage } from "./pages/notes-page";

export function Routes() {
  return (
    <Router>
      <Route path="" component={() => <Navigate href="/notes" />} />
      <Route path="/notes" component={NotesPage} />
      <Route path="/notes/:noteId" component={NotePage} />
    </Router>
  );
}
