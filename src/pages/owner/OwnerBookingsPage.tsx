import { useState } from "react";
import Button from "@/components/common/Button";
import SimpleModal from "@/components/common/SimpleModal";
import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import FilterTabs from "@/components/dashboard/FilterTabs";
import { useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";

/** Owner booking review and approval/rejection master-detail page. */
export default function OwnerBookingsPage() {
  const { data, update } = useDemo();
  const { state, setState } = useDashboardState();
  const { notify } = useToast();

  const [filter, setFilter] = useState("Semua");
  const [selectedId, setSelectedId] = useState("");
  const [decision, setDecision] = useState<"Setujui" | "Tolak" | null>(null);

  const shown = data.bookings.filter((b) => filter === "Semua" || b.status === filter);
  const selectedBooking = shown.find((b) => b.id === selectedId) ?? shown[0];
  const canApprove = data.rooms.some(
    (r) => r.id === selectedBooking?.room && !r.archived && r.status === "Tersedia",
  );

  return (
    <>
      <DashHeading
        title="Booking"
        copy="Tinjau dan kelola seluruh pengajuan sewa kamar."
        state={state}
        setState={setState}
      />
      <DataStateView state={state} label="booking">
        <div className="master-detail">
          <section className="dash-panel table-panel">
            <FilterTabs
              options={["Semua", "Menunggu", "Disetujui", "Ditolak"]}
              filter={filter}
              setFilter={setFilter}
            />
            {shown.length ? (
              <div className="data-table-wrap">
                <table className="data-table clickable">
                  <thead>
                    <tr>
                      <th>Pemohon</th>
                      <th>Kamar</th>
                      <th>Diajukan</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shown.map((b) => (
                      <tr
                        className={selectedBooking?.id === b.id ? "selected" : ""}
                        key={b.id}
                      >
                        <td>
                          <button
                            className="min-h-11 text-left font-semibold text-blue-700"
                            onClick={() => setSelectedId(b.id)}
                          >
                            {b.name}
                            <small className="block text-sm text-slate-600">{b.id}</small>
                          </button>
                        </td>
                        <td>{b.room}</td>
                        <td>{b.date}</td>
                        <td>
                          <StatusBadge
                            status={b.status as "Menunggu" | "Disetujui" | "Ditolak"}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <DataStateView state="empty" label="booking dengan status tersebut" />
            )}
          </section>
          {selectedBooking && (
            <aside className="dash-panel detail-panel">
              <span className="kicker">DETAIL PENGAJUAN</span>
              <h2>{selectedBooking.name}</h2>
              <StatusBadge
                status={selectedBooking.status as "Menunggu" | "Disetujui" | "Ditolak"}
              />
              <dl>
                {[
                  ["Nomor booking", selectedBooking.id],
                  ["Kamar", selectedBooking.room],
                  ["Mulai sewa", selectedBooking.start],
                  ["Durasi", selectedBooking.duration && `${selectedBooking.duration} bulan`],
                  ["WhatsApp", selectedBooking.phone],
                  ["Email", selectedBooking.email],
                  ["Catatan", selectedBooking.note],
                ]
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div key={String(label)}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
              </dl>
              {selectedBooking.status === "Menunggu" && (
                <div className="decision-actions">
                  <Button variant="danger" onClick={() => setDecision("Tolak")}>
                    Tolak
                  </Button>
                  <Button disabled={!canApprove} onClick={() => setDecision("Setujui")}>
                    Setujui
                  </Button>
                </div>
              )}
            </aside>
          )}
        </div>
      </DataStateView>
      {decision && selectedBooking && (
        <SimpleModal
          title={`${decision} booking ini?`}
          copy={
            decision === "Setujui"
              ? "Status booking menjadi Disetujui dan kamar menjadi Dipesan."
              : "Status booking menjadi Ditolak. Status kamar tidak berubah."
          }
          close={() => setDecision(null)}
          confirm={() => {
            update("bookings", (rows) =>
              rows.map((b) =>
                b.id === selectedBooking.id
                  ? { ...b, status: decision === "Setujui" ? "Disetujui" : "Ditolak" }
                  : b,
              ),
            );
            if (decision === "Setujui") {
              update("rooms", (rows) =>
                rows.map((r) =>
                  r.id === selectedBooking.room ? { ...r, status: "Dipesan" } : r,
                ),
              );
            }
            notify("Keputusan booking disimpan");
            setDecision(null);
          }}
          confirmLabel={`Ya, ${decision.toLowerCase()}`}
        />
      )}
    </>
  );
}
