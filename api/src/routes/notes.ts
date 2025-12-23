import { toIsoDate, type Note } from "../../../shared/src/domain";
import { db } from "../db/operations";
import { JsonResponse, Router } from "../router";
import { obj, str } from "../validator";

export const notesRouter = new Router()
  .get("", async (_req, env) => {
    const allNotes = await db.list(env.DB, "notes");
    return new JsonResponse(allNotes);
  })
  .get("/:noteId", async (_req, env, url) => {
    const note = await db.get(env.DB, "notes", url.pathname.groups.noteId);
    return new JsonResponse(note, { status: note ? 200 : 404 });
  })
  .post("", async (req, env) => {
    const noteBody = obj({
      title: str(),
      content: str(),
    }).validate(await req.json());

    const now = new Date();
    const note: Note = {
      ...noteBody,
      id: crypto.randomUUID(),
      createdAt: toIsoDate(now),
      updatedAt: toIsoDate(now),
      viewedAt: toIsoDate(now),
    };

    const createdNote = await db.insert(env.DB, "notes", note);
    return new JsonResponse(createdNote, { status: 201 });
  })
  .patch("/:noteId", async (req, env, url) => {
    const updatesBody = obj({
      title: str().opt(),
      content: str().opt(),
    }).validate(await req.json());

    if (Object.keys(updatesBody).length === 0) {
      return new JsonResponse({ message: "Update is empty" }, { status: 400 });
    }

    const now = new Date();
    const updates: Partial<Note> = {
      ...updatesBody,
      updatedAt: toIsoDate(now),
    };

    const updatedNote = await db.update(
      env.DB,
      "notes",
      url.pathname.groups.noteId,
      updates
    );

    return new JsonResponse(updatedNote);
  })
  .delete("/:noteId", async (_req, env, url) => {
    const now = new Date();
    const archivedNote = await db.update(
      env.DB,
      "notes",
      url.pathname.groups.noteId,
      { archivedAt: toIsoDate(now) }
    );

    return new JsonResponse(archivedNote);
  });
