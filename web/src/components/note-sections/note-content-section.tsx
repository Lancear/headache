import { NoteSection } from "./note-section";

interface NoteContentSectionProps {
  title?: string;
  content?: string;
  onTitleChange(newValue: string): void;
  onContentChange(newValue: string): void;
}

export function NoteContentSection(props: NoteContentSectionProps) {
  return (
    <NoteSection class="flex flex-col gap-1">
      <input type="text" placeholder="Title" class="w-full title-input" />
      <textarea placeholder="Content" rows={10} class="w-full input" />
    </NoteSection>
  );
}
