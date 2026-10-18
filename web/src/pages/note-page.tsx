import { NoteContentSection } from "../components/note-sections/note-content-section";
import { NoteFieldsSection } from "../components/note-sections/note-fields-section";
import { NoteLinksSection } from "../components/note-sections/note-links-section";
import { Page } from "./page";

// Grid, Kanban, List, Timeline, Hierarchy, References, Graph, Settings

export function NotePage() {
  return (
    <Page>
      <NoteScreen />
    </Page>
  );
}

interface NoteScreenProps { }

export function NoteScreen(props: NoteScreenProps) {
  return (
    <div class="flex gap-0.5 items-stretch">
      <div class="flex-auto flex flex-col gap-0.5">
        <NoteContentSection />
        <NoteLinksSection />
      </div>
      <NoteFieldsSection />
    </div>
  );
}
