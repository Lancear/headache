import {
  Note,
  type ChangeEvent,
  type Field,
  type FieldValue,
  type NoteField,
  type NoteLink,
} from "../../../shared/src/domain";

export type TableName = keyof Schema;
export type Schema = {
  notes: Note;
  fields: Field;
  field_values: FieldValue;
  note_links: NoteLink;
  note_fields: NoteField;
  change_events: ChangeEvent;
};

export const SCHEMA = {
  notes: [
    "id",
    "title",
    "content",
    "createdAt",
    "updatedAt",
    "viewedAt",
    "archivedAt",
  ] satisfies (keyof Schema["notes"])[],
  fields: [
    "id",
    "name",
    "createdAt",
    "archivedAt",
  ] satisfies (keyof Schema["fields"])[],
  field_values: [
    "id",
    "fieldId",
    "value",
  ] satisfies (keyof Schema["field_values"])[],
  note_fields: [
    "noteId",
    "fieldValueId",
  ] satisfies (keyof Schema["note_fields"])[],
  note_links: [
    "id",
    "startNoteId",
    "endNoteId",
    "relation",
  ] satisfies (keyof Schema["note_links"])[],
  change_events: [
    "id",
    "noteId",
    "oldValue",
    "newValue",
    "timestamp",
  ] satisfies (keyof Schema["change_events"])[],
} as Record<TableName, string[]>;

export const TABLE_NAMES = Object.keys(SCHEMA);

export function validTable(table: string) {
  if (!TABLE_NAMES.includes(table)) throw new Error("Invalid Table");

  return table as TableName;
}

export function validTableField(table: string, field: string) {
  if (!SCHEMA[validTable(table)].includes(field)) {
    throw new Error("Invalid Table Field");
  }

  return field;
}
