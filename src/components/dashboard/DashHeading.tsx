import { ReactNode } from "react";
import type { DataState } from "@/types";

type DashHeadingProps = {
  title: string;
  copy: string;
  state?: DataState;
  setState?: (state: DataState) => void;
  action?: ReactNode;
  kicker?: string;
};

/** Standardized dashboard page header with optional primary action. */
export default function DashHeading({
  title,
  copy,
  action,
  kicker = "SIRFANI KOS",
}: DashHeadingProps) {
  return (
    <div className="dash-heading">
      <div>
        <span className="kicker">{kicker}</span>
        <h1 className="!mt-2 !text-[clamp(1.5rem,3vw,2.125rem)] !font-bold">{title}</h1>
        <p>{copy}</p>
      </div>
      {action && <div className="dash-heading-actions flex-wrap">{action}</div>}
    </div>
  );
}
