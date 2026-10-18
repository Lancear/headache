import { twMerge } from "tailwind-merge";
import { notNullish } from "./nullish";

export function cls(...classNames: unknown[]) {
  return twMerge(classNames.filter(notNullish).join(" "));
}
