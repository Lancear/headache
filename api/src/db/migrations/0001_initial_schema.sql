-- Migration number: 0001 	 2025-12-19T23:53:18.330Z

CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL,
  viewedAt TEXT NOT NULL,
  archivedAt TEXT
);

CREATE TABLE IF NOT EXISTS fields (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  createdAt TEXT NOT NULL,
  archivedAt TEXT
);

CREATE TABLE IF NOT EXISTS field_values (
  id TEXT PRIMARY KEY,
  fieldId TEXT NOT NULL,
  value TEXT NOT NULL, -- JSON
  FOREIGN KEY (fieldId) REFERENCES fields(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS note_fields (
  noteId TEXT NOT NULL,
  fieldValueId TEXT NOT NULL,
  PRIMARY KEY (noteId, fieldValueId),
  FOREIGN KEY (noteId) REFERENCES notes(id) ON DELETE CASCADE,
  FOREIGN KEY (fieldValueId) REFERENCES field_values(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS note_links (
  id TEXT PRIMARY KEY,
  startNoteId TEXT NOT NULL,
  endNoteId TEXT NOT NULL,
  relation TEXT NOT NULL,
  FOREIGN KEY (startNoteId) REFERENCES notes(id) ON DELETE CASCADE,
  FOREIGN KEY (endNoteId) REFERENCES notes(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS change_events (
  id TEXT PRIMARY KEY,
  noteId TEXT NOT NULL,
  oldValue TEXT NOT NULL, -- JSON
  newValue TEXT NOT NULL, -- JSON
  changedAt TEXT NOT NULL,
  FOREIGN KEY (noteId) REFERENCES notes(id) ON DELETE CASCADE
);


CREATE INDEX IF NOT EXISTS idx_notes_archived ON notes(archivedAt);
CREATE INDEX IF NOT EXISTS idx_field_values_field ON field_values(fieldId);
CREATE INDEX IF NOT EXISTS idx_note_fields_note ON note_fields(noteId);
CREATE INDEX IF NOT EXISTS idx_note_links_start ON note_links(startNoteId);
CREATE INDEX IF NOT EXISTS idx_note_links_end ON note_links(endNoteId);
CREATE INDEX IF NOT EXISTS idx_change_events_note ON change_events(noteId);
CREATE INDEX IF NOT EXISTS idx_change_events_changed ON change_events(changedAt);
