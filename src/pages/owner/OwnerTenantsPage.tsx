import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import { demoLease, demoTenants, tenantName, useDemo } from "@/context/DemoContext";

/** Owner active tenant directory showing room assignment and stay dates. */
export default function OwnerTenantsPage() {
  const { data } = useDemo();
  const { state, setState } = useDashboardState();

  return (
    <>
      <DashHeading
        title="Penyewa"
        copy="Daftar penghuni aktif dan masa sewanya."
        state={state}
        setState={setState}
      />
      <DataStateView state={state} label="penyewa">
        <div className="tenant-cards">
          {demoTenants.map(({ room }) => {
            const name = tenantName(data, room);
            return (
              <article className="tenant-card" key={room}>
                <span className="avatar large">
                  {name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  <h3>{name}</h3>
                  <p>Kamar {room}</p>
                </div>
                <StatusBadge status="Aktif" />
                <dl>
                  <div>
                    <dt>Mulai sewa</dt>
                    <dd>{demoLease.start}</dd>
                  </div>
                  <div>
                    <dt>Berakhir</dt>
                    <dd>{demoLease.end}</dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      </DataStateView>
    </>
  );
}
