import { useState } from "react";
import Button from "@/components/common/Button";
import SimpleModal from "@/components/common/SimpleModal";
import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import { tenantName, useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import type { Stay } from "@/types";

/** Owner active tenant directory with stay checkout action. */
export default function OwnerTenantsPage() {
  const { data, update } = useDemo();
  const { state, setState } = useDashboardState();
  const { notify } = useToast();
  const [checkoutTarget, setCheckoutTarget] = useState<Stay | null>(null);

  const activeStays = data.stays.filter((s) => s.status === "Aktif");

  return (
    <>
      <DashHeading
        kicker="PANEL PENGELOLA"
        title="Penyewa"
        copy="Daftar penghuni aktif, masa sewa, dan proses check-out."
        state={state}
        setState={setState}
      />
      <DataStateView
        state={state === "normal" && !activeStays.length ? "empty" : state}
        label="penyewa aktif"
      >
        <div className="tenant-cards">
          {activeStays.map((stay) => {
            const name = stay.room === 101 ? tenantName(data, 101) : stay.tenantName;
            return (
              <article className="tenant-card" key={stay.id}>
                <span className="avatar large">
                  {name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  <h3>{name}</h3>
                  <p>Kamar {stay.room}</p>
                </div>
                <StatusBadge status="Aktif" />
                <dl>
                  <div>
                    <dt>Mulai sewa</dt>
                    <dd>{stay.start}</dd>
                  </div>
                  <div>
                    <dt>Berakhir</dt>
                    <dd>{stay.end}</dd>
                  </div>
                </dl>
                <Button variant="secondary" onClick={() => setCheckoutTarget(stay)}>
                  Check-out / Akhiri sewa
                </Button>
              </article>
            );
          })}
        </div>
      </DataStateView>
      {checkoutTarget && (
        <SimpleModal
          title={`Akhiri masa sewa ${checkoutTarget.tenantName}?`}
          copy={`Kamar ${checkoutTarget.room} akan kembali berstatus Tersedia setelah proses check-out dikonfirmasi.`}
          close={() => setCheckoutTarget(null)}
          confirm={() => {
            update("stays", (rows) =>
              rows.map((s) => (s.id === checkoutTarget.id ? { ...s, status: "Selesai" } : s)),
            );
            update("rooms", (rows) =>
              rows.map((r) =>
                r.id === checkoutTarget.room ? { ...r, status: "Tersedia" } : r,
              ),
            );
            setCheckoutTarget(null);
            notify(`Check-out Kamar ${checkoutTarget.room} selesai`);
          }}
          confirmLabel="Ya, akhiri sewa"
        />
      )}
    </>
  );
}
