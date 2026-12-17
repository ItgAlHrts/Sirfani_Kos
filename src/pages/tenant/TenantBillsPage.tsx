import BillTable from "@/components/dashboard/BillTable";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import { useDemo } from "@/context/DemoContext";

/** Tenant billing and payment history page. */
export default function TenantBillsPage() {
  const { data } = useDemo();
  const { state, setState } = useDashboardState();

  return (
    <>
      <DashHeading
        kicker="PORTAL PENGHUNI"
        title="Tagihan Saya"
        copy="Lihat status dan riwayat pembayaran sewa."
        state={state}
        setState={setState}
      />
      <DataStateView state={state} label="tagihan">
        <div className="dash-panel table-panel">
          <BillTable rows={data.bills.filter((b) => b.room === 101)} />
        </div>
      </DataStateView>
    </>
  );
}
