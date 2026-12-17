import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import type { DataState } from "@/types";

type DashboardStateContextValue = {
  state: DataState;
  setState: (state: DataState) => void;
};

const DashboardStateContext = createContext<DashboardStateContextValue>({
  state: "normal",
  setState: () => {},
});

/** Provides simulated loading/empty/error UI state and resets it on route changes. */
export function DashboardStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DataState>("normal");
  const { pathname } = useLocation();

  useEffect(() => {
    setState("normal");
  }, [pathname]);

  return (
    <DashboardStateContext.Provider value={{ state, setState }}>
      {children}
    </DashboardStateContext.Provider>
  );
}

export const useDashboardState = () => useContext(DashboardStateContext);

export function DataStatePicker({
  value,
  onChange,
}: {
  value: DataState;
  onChange: (state: DataState) => void;
}) {
  return (
    <label className="state-picker">
      Tampilan data
      <select value={value} onChange={(e) => onChange(e.target.value as DataState)}>
        <option value="normal">Data aktif</option>
        <option value="loading">Memuat</option>
        <option value="empty">Data kosong</option>
        <option value="error">Terjadi kesalahan</option>
      </select>
    </label>
  );
}

/** Renders skeleton, empty, error, or active content based on the current DataState. */
export default function DataStateView({
  state,
  children,
  label = "data",
}: {
  state: DataState;
  children?: ReactNode;
  label?: string;
}) {
  const { setState } = useDashboardState();

  if (state === "loading") {
    return (
      <div role="status" className="dashboard-skeleton">
        <span className="sr-only">Memuat {label}…</span>
        {Array.from({ length: 5 }).map((_, i) => (
          <div aria-hidden="true" key={i}>
            <span />
            <span />
            <span />
          </div>
        ))}
      </div>
    );
  }

  if (state === "empty") {
    return (
      <div className="dash-empty">
        <span>
          <Icon name="bed" size={28} />
        </span>
        <h3>Belum ada {label}</h3>
        <p>Data yang tersedia akan muncul di area ini.</p>
      </div>
    );
  }

  if (state === "error") {
    return (
      <div className="dash-error" role="alert">
        <span>!</span>
        <div>
          <h3>Data tidak dapat dimuat</h3>
          <p>Ini simulasi kesalahan pada data demo.</p>
        </div>
        <Button variant="secondary" onClick={() => setState("normal")}>
          Coba lagi
        </Button>
      </div>
    );
  }

  return <>{children}</>;
}
