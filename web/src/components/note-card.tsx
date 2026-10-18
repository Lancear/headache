import * as Icons from "lucide-solid";
import type { Note } from "../../../shared/src/domain";

interface NoteCardProps {
  note: Note;
}

export function NoteCard(props: NoteCardProps) {
  return (
    <div class="p-2 bg-zinc-800 text-zinc-400 rounded">
      <div class="flex justify-between items-start">
        <p class="text-zinc-300 mb-0.5">{props.note.title}</p>
        <button>
          <Icons.Trash2 class="size-4 text-zinc-600" />
        </button>
      </div>
      <p class="text-sm line-clamp-4">{props.note.content}</p>
    </div>
  );
}
