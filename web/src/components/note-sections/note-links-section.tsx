import { AddButton, NoteSection } from "./note-section";

interface NoteLinksSectionProps {}

export function NoteLinksSection(props: NoteLinksSectionProps) {
  return (
    <NoteSection title="Linked Notes" class="flex flex-col gap-1">
      <AddButton>Add Link</AddButton>
    </NoteSection>
  );
}
