import { ReactNode } from "react";
import { DataStatePicker } from "@/components/dashboard/DataStateView";
import type { DataState } from "@/types";

type DashHeadingProps = {
  title: string;
  copy: string;
  state: DataState;
  setState: (state: DataState) => void;
  action?: ReactNode;
  kicker?: string;
};

/** Standardized dashboard page header with optional CTA and dev-only state picker. */
export default function DashHeading({
  title,
  copy,
  state,
  setState,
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
      <div className="dash-heading-actions flex-wrap">
        {action}
        {import.meta.env.DEV && <DataStatePicker value={state} onChange={setState} />}
      </div>
    </div>
  );
}
