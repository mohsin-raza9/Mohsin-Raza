import type { ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/cn";

const dot: Record<ProjectStatus, string> = {
  Live: "bg-mint",
  Completed: "bg-cobalt",
  "In progress": "bg-marigold",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3 py-1 text-xs font-semibold text-ink">
      <span aria-hidden className={cn("size-2 rounded-full ring-1 ring-ink/20", dot[status])} />
      {status}
    </span>
  );
}
