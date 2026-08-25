import { useState } from "react";
import { Check, Pencil, X } from "lucide-react";
import { useApp } from "@/lib/app-state";
import { cn } from "@/lib/utils";

/**
 * Editable text. When Edit Mode is on (toggle in the top bar or Settings),
 * any Editable value can be changed inline with Save / Cancel. Values persist
 * locally so content can be tweaked without rebuilding the app.
 */
export function Editable({
  id,
  children,
  as: As = "span",
  className,
  multiline,
}: {
  id: string;
  children: string;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  multiline?: boolean;
}) {
  const { content, setContent, editMode } = useApp();
  const value = content[id] ?? children;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  if (!editMode) return <As className={className}>{value}</As>;

  if (!editing) {
    return (
      <As className={cn("relative", className)}>
        {value}
        <button
          type="button"
          aria-label={`Edit ${id}`}
          onClick={() => {
            setDraft(value);
            setEditing(true);
          }}
          className="ml-1 inline-flex size-5 translate-y-[2px] items-center justify-center rounded-full bg-primary/15 text-primary transition hover:bg-primary/25"
        >
          <Pencil className="size-3" />
        </button>
      </As>
    );
  }

  const Field = multiline ? "textarea" : "input";
  return (
    <span className="flex flex-wrap items-center gap-1.5 align-middle">
      <Field
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        aria-label={`Edit ${id}`}
        value={draft}
        onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) =>
          setDraft(e.target.value)
        }
        className="min-w-40 flex-1 rounded-lg border border-primary/40 bg-card px-2 py-1 text-sm text-foreground outline-none ring-2 ring-primary/20"
      />
      <button
        type="button"
        aria-label="Save"
        onClick={() => {
          setContent(id, draft);
          setEditing(false);
        }}
        className="inline-flex size-7 items-center justify-center rounded-full bg-success/20 text-success"
      >
        <Check className="size-4" />
      </button>
      <button
        type="button"
        aria-label="Cancel"
        onClick={() => setEditing(false)}
        className="inline-flex size-7 items-center justify-center rounded-full bg-destructive/15 text-destructive"
      >
        <X className="size-4" />
      </button>
    </span>
  );
}
