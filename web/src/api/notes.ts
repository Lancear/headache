import type { Note } from "../../../shared/src/domain";

export async function listNotes() {
  const res = await fetch("/api/notes");
  const notes: Note[] = await res.json();

  //   const notes: Note[] = [
  //     {
  //       id: "1",
  //       title: "First note",
  //       content: `On the Santa Fe, they stopped waiting for quarterly reviews.
  // They created daily, real-time feedback — peer-to-peer, up and down.
  // Example:
  // After drills, sailors would say:
  // > “One thing you did well… One thing to improve…”
  // No hierarchy. Just growth.`,
  //       createdAt: new Date().toISOString(),
  //       updatedAt: new Date().toISOString(),
  //       viewedAt: new Date().toISOString(),
  //     },
  //     {
  //       id: "1",
  //       title: "First note",
  //       content: `On the Santa Fe, they stopped waiting for quarterly reviews.
  // They created daily, real-time feedback — peer-to-peer, up and down.
  // Example:
  // After drills, sailors would say:
  // > “One thing you did well… One thing to improve…”
  // No hierarchy. Just growth.`,
  //       createdAt: new Date().toISOString(),
  //       updatedAt: new Date().toISOString(),
  //       viewedAt: new Date().toISOString(),
  //     },
  //     {
  //       id: "1",
  //       title: "First note",
  //       content: `On the Santa Fe, they stopped waiting for quarterly reviews.
  // They created daily, real-time feedback — peer-to-peer, up and down.
  // Example:
  // After drills, sailors would say:
  // > “One thing you did well… One thing to improve…”
  // No hierarchy. Just growth.`,
  //       createdAt: new Date().toISOString(),
  //       updatedAt: new Date().toISOString(),
  //       viewedAt: new Date().toISOString(),
  //     },
  //     {
  //       id: "1",
  //       title: "First note",
  //       content: `On the Santa Fe, they stopped waiting for quarterly reviews.
  // They created daily, real-time feedback — peer-to-peer, up and down.
  // Example:
  // After drills, sailors would say:
  // > “One thing you did well… One thing to improve…”
  // No hierarchy. Just growth.`,
  //       createdAt: new Date().toISOString(),
  //       updatedAt: new Date().toISOString(),
  //       viewedAt: new Date().toISOString(),
  //     },
  //   ];

  return notes;
}

export async function createNote(note: Partial<Note>) {
  const res = await fetch("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note),
  });
  const createdNote: Note = await res.json();
  return createdNote;
}

export async function getNote(noteId: string) {
  const res = await fetch("/api/notes/" + noteId);
  const note: Note = await res.json();
  return note;
}
