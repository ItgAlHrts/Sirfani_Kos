import Icon from "@/components/common/Icon";
import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import RoomVisual from "@/components/room/RoomVisual";
import { demoLease, useDemo } from "@/context/DemoContext";
import { money } from "@/utils/format";

/** Tenant active room and lease details page. */
export default function TenantRoomPage() {
  const { data } = useDemo();
  const { state, setState } = useDashboardState();
  const room = data.rooms.find((r) => r.id === 101)!;

  return (
    <>
      <DashHeading
        kicker="PORTAL PENGHUNI"
        title="Kamar Saya"
        copy="Informasi kamar dan masa sewa aktifmu."
        state={state}
        setState={setState}
      />
      <DataStateView state={state} label="kamar">
        <div className="profile-layout">
          <section className="dash-panel my-room-detail">
            <RoomVisual variant={room.variant} />
            <div>
              <span className="kicker">
                KAMAR {room.id} · LANTAI {room.floor}
              </span>
              <h2>Fasilitas kamar</h2>
              <div className="detail-facilities">
                {room.facilities.map((f) => (
                  <span key={f}>
                    <i>
                      <Icon name="check" size={15} />
                    </i>
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </section>
          <section className="dash-panel lease-card">
            <h2>Masa sewa</h2>
            <dl>
              <div>
                <dt>Mulai sewa</dt>
                <dd>{demoLease.start}</dd>
              </div>
              <div>
                <dt>Berakhir</dt>
                <dd>{demoLease.end}</dd>
              </div>
              <div>
                <dt>Harga sewa</dt>
                <dd>{money(room.price)} / bulan</dd>
              </div>
              <div>
                <dt>Deposit</dt>
                <dd>Rp500.000</dd>
              </div>
            </dl>
            <StatusBadge status="Aktif" />
          </section>
        </div>
      </DataStateView>
    </>
  );
}
