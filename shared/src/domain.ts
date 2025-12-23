export interface Note {
  id: string;
  title: string;
  content?: string;
  /** ISO Date */
  createdAt: string;
  /** ISO Date */
  updatedAt: string;
  /** ISO Date */
  viewedAt: string;
  /** ISO Date */
  archivedAt?: string;
}

export interface Field {
  id: string;
  name: string;
  /** ISO Date */
  createdAt: string;
  /** ISO Date */
  archivedAt?: string;
}

export interface FieldValue {
  id: string;
  fieldId: string;
  /** JSON */
  value: string;
}

export interface NoteField {
  noteId: string;
  fieldValueId: string;
}

export interface NoteLink {
  id: string;
  startNoteId: string;
  endNoteId: string;
  relation: string;
}

export interface ChangeEvent {
  id: string;
  noteId: string;
  /** JSON */
  oldValue: string;
  /** JSON */
  newValue: string;
  /** ISO Date */
  timestamp: string;
}

export function toIsoDate(date: Date) {
  return date.toISOString();
}

export function fromIsoDate(str: string) {
  return new Date(str);
}

export function toJson(value: unknown) {
  return JSON.stringify(value);
}

export function fromJson<T>(str: string) {
  return JSON.parse(str) as T;
}
