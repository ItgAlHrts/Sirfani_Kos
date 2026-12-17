import { useNavigate } from "react-router-dom";
import Icon from "@/components/common/Icon";
import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import StatCard from "@/components/dashboard/StatCard";
import { useDemo } from "@/context/DemoContext";
import type { RoomStatus } from "@/types";

/** Owner dashboard summary view with interactive room board and actionable alerts. */
export default function OwnerOverviewPage() {
  const { data } = useDemo();
  const { state, setState } = useDashboardState();
  const navigate = useNavigate();

  const activeRooms = data.rooms.filter((r) => !r.archived);
  const roomCount = (status: RoomStatus) => activeRooms.filter((r) => r.status === status).length;
  const pending = data.bookings.filter((b) => b.status === "Menunggu");
  const overdue = data.bills.filter((b) => b.status === "Terlambat").length;
  const activeComplaints = data.complaints.filter((c) => c.status !== "Selesai").length;

  const stats = [
    ["Total kamar", activeRooms.length, "blue", "bed"],
    ["Tersedia", roomCount("Tersedia"), "green", "check"],
    ["Dipesan", roomCount("Dipesan"), "orange", "calendar"],
    ["Terisi", roomCount("Terisi"), "slate", "users"],
    ["Perbaikan", roomCount("Perbaikan"), "purple", "air"],
    ["Booking menunggu", pending.length, "orange", "calendar"],
    ["Tagihan terlambat", overdue, "red", "check"],
    ["Keluhan aktif", activeComplaints, "purple", "shield"],
  ] as const;

  return (
    <>
      <DashHeading
        kicker="PANEL PENGELOLA"
        title="Ringkasan Kos"
        copy="Pantau ketersediaan, booking, tagihan, dan keluhan dalam satu tempat."
        state={state}
        setState={setState}
      />
      <DataStateView state={state} label="ringkasan">
        <div className="stat-grid">
          {stats.map(([label, value, tone, icon]) => (
            <StatCard key={label} label={label} value={value} tone={tone} icon={icon} />
          ))}
        </div>
        <section className="dash-panel room-board">
          <div className="panel-title">
            <div>
              <h2>Papan Status Kamar</h2>
              <p>{activeRooms.length} kamar aktif tersedia dalam daftar kelola</p>
            </div>
            <button className="min-h-11 !text-sm" onClick={() => navigate("/owner/rooms")}>
              Kelola kamar <Icon name="chevron" size={15} />
            </button>
          </div>
          <div className="status-board !grid-cols-[repeat(auto-fit,minmax(82px,1fr))] [&_.badge]:!text-xs">
            {activeRooms.map((room) => (
              <button
                aria-label={`Kelola kamar ${room.id}, ${room.status}`}
                onClick={() => navigate(`/owner/rooms?q=${room.id}`)}
                key={room.id}
              >
                <span className={`room-status-line status-${room.status.toLowerCase()}`} />
                <strong>{room.id}</strong>
                <StatusBadge status={room.status} />
              </button>
            ))}
          </div>
        </section>
        <div className="overview-bottom">
          <section className="dash-panel">
            <div className="panel-title">
              <div>
                <h2>Booking terbaru</h2>
                <p>Pengajuan yang perlu ditinjau</p>
              </div>
              <button className="min-h-11 !text-sm" onClick={() => navigate("/owner/bookings")}>
                Lihat semua <Icon name="chevron" size={15} />
              </button>
            </div>
            {pending.length ? (
              pending.slice(0, 2).map((b) => (
                <div className="mini-list" key={b.id}>
                  <span className="avatar">
                    {b.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <div>
                    <strong className="!text-sm">{b.name}</strong>
                    <small className="!text-sm">
                      Kamar {b.room} · {b.date}
                    </small>
                  </div>
                  <StatusBadge status="Menunggu" />
                </div>
              ))
            ) : (
              <p className="mt-4 text-sm">Tidak ada booking menunggu.</p>
            )}
          </section>
          <section className="dash-panel">
            <div className="panel-title">
              <div>
                <h2>Perlu perhatian</h2>
                <p>Klik untuk langsung menindaklanjuti</p>
              </div>
            </div>
            <div className="attention">
              <button
                type="button"
                className="attention-btn red"
                onClick={() => navigate("/owner/bills")}
              >
                <b className="!text-sm">{overdue} tagihan terlambat</b>
                <small>Buka menu tagihan →</small>
              </button>
              <button
                type="button"
                className="attention-btn purple"
                onClick={() => navigate("/owner/complaints")}
              >
                <b className="!text-sm">{activeComplaints} keluhan aktif</b>
                <small>Buka menu keluhan →</small>
              </button>
            </div>
          </section>
        </div>
      </DataStateView>
    </>
  );
}
