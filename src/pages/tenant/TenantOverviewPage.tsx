import { useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import RoomVisual from "@/components/room/RoomVisual";
import { useDemo } from "@/context/DemoContext";
import { money } from "@/utils/format";

/** Tenant overview dashboard showing assigned room, active bill, and latest announcement. */
export default function TenantOverviewPage() {
  const { data } = useDemo();
  const { state, setState } = useDashboardState();
  const navigate = useNavigate();

  const room = data.rooms.find((r) => r.id === 101)!;
  const bill = data.bills.find((b) => b.room === 101 && b.status !== "Lunas");
  const news = data.announcements.find((a) => !a.archived);

  return (
    <>
      <DashHeading
        kicker="PORTAL PENGHUNI"
        title={`Halo, ${data.tenant.name.split(" ")[0]}`}
        copy={`Semoga harimu menyenangkan di ${data.profile.name}.`}
        state={state}
        setState={setState}
      />
      <DataStateView state={state} label="ringkasan hunian">
        <div className="tenant-overview">
          <section className="dash-panel my-room-hero">
            <div>
              <span className="kicker">KAMAR SAYA</span>
              <h2>Kamar {room.id}</h2>
              <p>
                Lantai {room.floor} · {room.facilities.join(" · ")}
              </p>
              <button onClick={() => navigate("/tenant/room")}>
                Lihat detail kamar <Icon name="chevron" size={15} />
              </button>
            </div>
            <RoomVisual variant={room.variant} />
          </section>
          <section className="dash-panel active-bill">
            <div className="panel-title">
              <div>
                <span className="kicker">TAGIHAN AKTIF</span>
                <h2>{bill?.period ?? "Tidak ada tagihan aktif"}</h2>
              </div>
              {bill && <StatusBadge status={bill.status as "Belum dibayar" | "Terlambat"} />}
            </div>
            {bill && (
              <>
                <strong>{money(bill.amount)}</strong>
                <p>Jatuh tempo {bill.due}</p>
              </>
            )}
            <Button variant="cta" className="mt-3" onClick={() => navigate("/tenant/bills")}>
              Lihat tagihan
            </Button>
          </section>
          <section className="dash-panel latest-news">
            <div className="panel-title">
              <div>
                <span className="kicker">PENGUMUMAN TERBARU</span>
                <h2>{news?.title ?? "Belum ada pengumuman"}</h2>
              </div>
            </div>
            {news && (
              <>
                <p>{news.body}</p>
                <small>{news.date}</small>
              </>
            )}
            <button onClick={() => navigate("/tenant/announcements")}>
              Baca semua pengumuman <Icon name="chevron" size={15} />
            </button>
          </section>
        </div>
      </DataStateView>
    </>
  );
}
