import { useState } from "react";
import SimpleModal from "@/components/common/SimpleModal";
import BillTable from "@/components/dashboard/BillTable";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import FilterTabs from "@/components/dashboard/FilterTabs";
import { tenantName, useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import type { Bill } from "@/types";
import { dateLabel, field, money } from "@/utils/format";

/** Owner billing overview and manual payment recording page. */
export default function OwnerBillsPage() {
  const { data, update } = useDemo();
  const { state, setState } = useDashboardState();
  const { notify } = useToast();

  const [filter, setFilter] = useState("Semua");
  const [pay, setPay] = useState<Bill | null>(null);

  return (
    <>
      <DashHeading
        title="Tagihan"
        copy="Pantau tagihan sewa dan catat pembayaran penghuni."
        state={state}
        setState={setState}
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
