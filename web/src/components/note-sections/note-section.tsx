import { Show, type JSXElement } from "solid-js";
import { cls } from "../../helpers/styles";
import { Icons } from "../icons";

interface NoteSectionProps {
  title?: string;
  children: JSXElement;
  class?: string;
}

export function NoteSection(props: NoteSectionProps) {
  return (
    <div class={cls("card", props.class)}>
      <Show when={props.title}>
        <p class="text-xs uppercase tracking-wider text-zinc-500">
          {props.title}
        </p>
      </Show>
      {props.children}
    </div>
  );
}

interface AddButtonProps {
  children: JSXElement;
}

export function AddButton(props: AddButtonProps) {
  return (
    <button class="p-1 flex items-center gap-1 text-sm text-zinc-500 hover:bg-zinc-500/5 rounded cursor-pointer transition-all">
      <Icons.Plus class="size-4" />
      {props.children}
    </button>
  );
}
