/** Tiny className combiner — keeps JSX tidy without extra deps. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
