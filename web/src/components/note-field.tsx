import { Icons } from "./icons";

interface NoteFieldProps {
  field: {
    name: string;
    value: string;
  };
}

export function NoteField(props: NoteFieldProps) {
  return (
    <div class="group flex items-center justify-between rounded text-sm">
      <span>{props.field.name}</span>
      <div class="flex gap-1 items-center">
        <span class="px-2 p-1 bg-zinc-400/5 rounded">{props.field.value}</span>
        <div class="invisible group-hover:visible scale-0 group-hover:scale-100 transition-all">
          <button class="p-1">
            <Icons.X class="size-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
