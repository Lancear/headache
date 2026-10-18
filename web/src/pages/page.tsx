import type { JSXElement } from "solid-js";
import { Icons } from "../components/icons";

interface PageProps {
  children: JSXElement;
}

export function Page(props: PageProps) {
  return <div class="h-screen w-full flex gap-1 bg-zinc-700">
    <Sidebar />
    <div class="grow py-1 pr-1">
      {props.children}
    </div>
  </div>;
}

function Sidebar() {
  return <nav class="shrink-0 card w-48 flex flex-col justify-between">
    <div class="flex flex-col gap-2">
      <div class="p-2 flex gap-2 items-center uppercase tracking-wider text-xs text-zinc-500 rounded hover:bg-zinc-500/5 transition-all cursor-pointer">
        <Icons.LayoutGrid size={16} />
        <span>Grid</span>
      </div>
      <div class="p-2 flex gap-2 items-center uppercase tracking-wider text-xs text-zinc-500 rounded hover:bg-zinc-500/5 transition-all cursor-pointer">
        <Icons.StretchVertical size={16} />
        <span>Columns</span>
      </div>
      <div class="p-2 flex gap-2 items-center uppercase tracking-wider text-xs text-zinc-500 rounded hover:bg-zinc-500/5 transition-all cursor-pointer">
        <Icons.ListTreeIcon size={16} />
        <span>List</span>
      </div>
      <div class="p-2 flex gap-2 items-center uppercase tracking-wider text-xs text-zinc-500 rounded hover:bg-zinc-500/5 transition-all cursor-pointer">
        <Icons.CalendarRange size={16} />
        <span>Timeline</span>
      </div>
      <div class="p-2 flex gap-2 items-center uppercase tracking-wider text-xs text-zinc-500 rounded hover:bg-zinc-500/5 transition-all cursor-pointer">
        <Icons.Waypoints size={16} />
        <span>Graph</span>
      </div>
      <div class="p-2 flex gap-2 items-center uppercase tracking-wider text-xs text-zinc-500 rounded hover:bg-zinc-500/5 transition-all cursor-pointer">
        <Icons.Network size={16} />
        <span>Hierarchy</span>
      </div>
      <div class="p-2 flex gap-2 items-center uppercase tracking-wider text-xs text-zinc-500 rounded hover:bg-zinc-500/5 transition-all cursor-pointer">
        <Icons.Link size={16} />
        <span>References</span>
      </div>
    </div>
    <div class="p-2 flex gap-2 items-center uppercase tracking-wider text-xs text-zinc-500 rounded hover:bg-zinc-500/5 transition-all cursor-pointer">
      <Icons.SlidersHorizontal size={16} />
      <span>Settings</span>
    </div>
  </nav>
}
