import { useState } from "react";
import Button from "@/components/common/Button";
import SimpleModal from "@/components/common/SimpleModal";
import BillTable from "@/components/dashboard/BillTable";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import FilterTabs from "@/components/dashboard/FilterTabs";
import { tenantName, useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import type { Bill } from "@/types";
import { dateLabel, field, money, periodLabel } from "@/utils/format";

/** Owner billing overview, bill creation, and manual payment recording page. */
export default function OwnerBillsPage() {
  const { data, update } = useDemo();
  const { state, setState } = useDashboardState();
  const { notify } = useToast();

  const [filter, setFilter] = useState("Semua");
  const [pay, setPay] = useState<Bill | null>(null);
  const [createOpen, setCreateOpen] = useState(false);

  const activeStays = data.stays.filter((s) => s.status === "Aktif");

  return (
    <>
      <DashHeading
        kicker="PANEL PENGELOLA"
        title="Tagihan"
        copy="Pantau tagihan sewa, buat tagihan baru, dan catat pembayaran penghuni."
        state={state}
        setState={setState}
        action={
          <Button
            variant="cta"
            disabled={!activeStays.length}
            onClick={() => setCreateOpen(true)}
          >
            + Buat tagihan
          </Button>
        }
      />
      <DataStateView state={state} label="tagihan">
        <div className="dash-panel table-panel">
          <FilterTabs
            options={["Semua", "Lunas", "Belum dibayar", "Terlambat"]}
            filter={filter}
            setFilter={setFilter}
          />
          <BillTable
            rows={data.bills.filter((b) => filter === "Semua" || b.status === filter)}
            pay={setPay}
          />
        </div>
      </DataStateView>
      {createOpen && (
        <SimpleModal
          title="Buat tagihan baru"
          copy="Tagihan baru akan muncul pada daftar pemilik dan dasbor penghuni terkait."
          close={() => setCreateOpen(false)}
          confirm={(form) => {
            const roomNum = Number(field(form, "room"));
            const stay = activeStays.find((s) => s.room === roomNum);
            const amount = Number(field(form, "amount"));
            const dueRaw = field(form, "due");
            if (!stay || amount <= 0 || !dueRaw) return;
            const newBill: Bill = {
              id: `INV-${roomNum}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`,
              tenant: stay.room === 101 ? tenantName(data, 101) : stay.tenantName,
              room: roomNum,
              period: field(form, "period"),
              amount,
              due: dateLabel(new Date(`${dueRaw}T12:00:00`)),
              status: "Belum dibayar",
              payment: "",
            };
            update("bills", (rows) => [newBill, ...rows]);
            setCreateOpen(false);
            notify(`Tagihan Kamar ${roomNum} dibuat`);
          }}
          confirmLabel="Simpan tagihan"
        >
          <div className="modal-form">
            <label>
              Penyewa / Kamar aktif
              <select name="room" required>
                {activeStays.map((s) => (
                  <option key={s.id} value={s.room}>
                    Kamar {s.room} — {s.room === 101 ? tenantName(data, 101) : s.tenantName}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Periode tagihan
              <input name="period" required defaultValue={periodLabel(new Date())} />
            </label>
            <label>
              Nominal (Rp)
              <input
                name="amount"
                type="number"
                min="1"
                required
                defaultValue={data.rooms.find((r) => r.id === activeStays[0]?.room)?.price ?? 1500000}
              />
            </label>
            <label>
              Tanggal jatuh tempo
              <input name="due" type="date" required />
            </label>
          </div>
        </SimpleModal>
      )}
      {pay && (
        <SimpleModal
          title="Catat pembayaran"
          copy={`${tenantName(data, pay.room)} · ${pay.period} · ${money(pay.amount)}`}
          close={() => setPay(null)}
          confirm={(form) => {
            const payment = `${field(form, "method")} · ${dateLabel(
              new Date(`${field(form, "date")}T12:00:00`),
            )}`;
            update("bills", (rows) =>
              rows.map((b) => (b.id === pay.id ? { ...b, status: "Lunas", payment } : b)),
            );
            setPay(null);
            notify("Pembayaran berhasil dicatat");
          }}
          confirmLabel="Simpan pembayaran"
        >
          <div className="modal-form">
            <label>
              Jumlah diterima
              <input readOnly value={money(pay.amount)} />
            </label>
            <label>
              Tanggal pembayaran
              <input type="date" name="date" required />
            </label>
            <label>
              Metode
              <select name="method">
                <option>Transfer bank</option>
                <option>Tunai</option>
                <option>QRIS</option>
              </select>
            </label>
          </div>
        </SimpleModal>
      )}
    </>
  );
}
