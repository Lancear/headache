import { NoteField } from "../note-field";
import { AddButton, NoteSection } from "./note-section";

interface NoteFieldsSectionProps { }

export function NoteFieldsSection(props: NoteFieldsSectionProps) {
  return (
    <NoteSection title="Fields" class="w-72 flex flex-col gap-1">
      <NoteField field={{ name: "Diaxatis", value: "How-To" }} />
      <NoteField field={{ name: "Diaxatis", value: "How-To" }} />
      <NoteField field={{ name: "Diaxatis", value: "How-To" }} />
      <NoteField field={{ name: "Diaxatis", value: "How-To" }} />
      <AddButton>Add Field</AddButton>
    </NoteSection>
  );
}
