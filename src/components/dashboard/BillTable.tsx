import StatusBadge from "@/components/common/StatusBadge";
import DataStateView from "@/components/dashboard/DataStateView";
import { tenantName, useDemo } from "@/context/DemoContext";
import type { Bill } from "@/types";
import { money } from "@/utils/format";

/** Renders billing records for either owner management or tenant history views. */
export default function BillTable({
  rows,
  pay,
}: {
  rows: Bill[];
  pay?: (bill: Bill) => void;
}) {
  const { data } = useDemo();

  if (!rows.length) {
    return <DataStateView state="empty" label="tagihan dengan status tersebut" />;
  }

  return (
    <div className="data-table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {pay && <th>Penyewa</th>}
            <th>Periode</th>
            <th>Jumlah</th>
            <th>Jatuh tempo</th>
            <th>Status</th>
            <th>{pay ? "Aksi" : "Pembayaran"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((b) => (
            <tr key={b.id}>
              {pay && (
                <td>
                  {tenantName(data, b.room)}
                  <small>Kamar {b.room}</small>
                </td>
              )}
              <td>
                <b>{b.period}</b>
                <small>{b.id}</small>
              </td>
              <td>{money(b.amount)}</td>
              <td>{b.due}</td>
              <td>
                <StatusBadge status={b.status as "Lunas" | "Belum dibayar" | "Terlambat"} />
              </td>
              <td>
                {b.status !== "Lunas" && pay ? (
                  <button className="action-link" onClick={() => pay(b)}>
                    Catat pembayaran
                  </button>
                ) : (
                  b.payment || "—"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
