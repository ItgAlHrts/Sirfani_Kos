import type { BadgeStatus } from "@/types";

/** Renders a status pill with semantic color styling and dot indicator. */
export default function StatusBadge({ status }: { status: BadgeStatus }) {
  return (
    <span className={`badge badge-${status.toLowerCase().replaceAll(" ", "-")}`}>
      <span className="badge-dot" />
      {status}
    </span>
  );
}
