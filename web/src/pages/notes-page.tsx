import { createResource, For, Show } from "solid-js";
import { listNotes } from "../api/notes";
import { NoteCard } from "../components/note-card";
import { Page } from "./page";

export function NotesPage() {
  const [notes] = createResource(listNotes);

  return (
    <Page>
      <Show when={notes.loading}>
        <div>
          <p>Loading notes...</p>
        </div>
      </Show>

      <Show when={(notes()?.length ?? 0) > 0}>
        <div class="grid grid-cols-[repeat(auto-fit,minmax(400px,1fr))] gap-2">
          <For each={notes()}>{(note) => <NoteCard note={note} />}</For>
        </div>
      </Show>
    </Page>
  );
}
