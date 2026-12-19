/** Shared soft, rounded control styling used by the header actions. */
export const pillClass =
  "action quiet";

/** Focus ring for custom interactive surfaces. */
export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
