import { useNavigate } from "react-router-dom";
import Icon from "@/components/common/Icon";
import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import StatCard from "@/components/dashboard/StatCard";
import { useDemo } from "@/context/DemoContext";
import type { RoomStatus } from "@/types";

/** Owner dashboard summary view with occupancy breakdown, interactive room board, and shortcuts. */
export default function OwnerOverviewPage() {
  const { data } = useDemo();
  const { state } = useDashboardState();
  const navigate = useNavigate();

  const activeRooms = data.rooms.filter((r) => !r.archived);
  const totalActive = activeRooms.length;
  const roomCount = (status: RoomStatus) => activeRooms.filter((r) => r.status === status).length;

  const availableCount = roomCount("Tersedia");
  const reservedCount = roomCount("Dipesan");
  const occupiedCount = roomCount("Terisi");
  const maintenanceCount = roomCount("Perbaikan");
  const occupancyPct = totalActive ? Math.round((occupiedCount / totalActive) * 100) : 0;

  const pending = data.bookings.filter((b) => b.status === "Menunggu");
  const overdue = data.bills.filter((b) => b.status === "Terlambat").length;
  const activeComplaints = data.complaints.filter((c) => c.status !== "Selesai").length;

  const stats = [
    ["Total kamar", totalActive, "blue", "bed", "/owner/rooms"],
    ["Tersedia", availableCount, "green", "check", "/owner/rooms"],
    ["Dipesan", reservedCount, "orange", "calendar", "/owner/rooms"],
    ["Terisi", occupiedCount, "slate", "users", "/owner/tenants"],
    ["Perbaikan", maintenanceCount, "purple", "air", "/owner/rooms"],
    ["Booking menunggu", pending.length, "orange", "calendar", "/owner/bookings"],
    ["Tagihan terlambat", overdue, "red", "check", "/owner/bills"],
    ["Keluhan aktif", activeComplaints, "purple", "shield", "/owner/complaints"],
  ] as const;

  const pct = (count: number) => (totalActive ? `${(count / totalActive) * 100}%` : "0%");

  return (
    <>
      <DashHeading
        kicker="PANEL PENGELOLA"
        title="Ringkasan Kos"
        copy="Pantau tingkat hunian, booking masuk, tagihan, dan keluhan dalam satu tempat."
      />
      <DataStateView state={state} label="ringkasan">
        <div className="stat-grid">
          {stats.map(([label, value, tone, icon, route]) => (
            <StatCard
              key={label}
              label={label}
              value={value}
              tone={tone}
              icon={icon}
              onClick={() => navigate(route)}
            />
          ))}
        </div>

        <section className="dash-panel room-board">
          <div className="panel-title">
            <div>
              <h2>Papan Status Kamar</h2>
              <p>
                Tingkat hunian saat ini <b>{occupancyPct}%</b> ({occupiedCount} dari {totalActive}{" "}
                kamar aktif terisi)
              </p>
            </div>
            <button className="min-h-11 !text-sm" onClick={() => navigate("/owner/rooms")}>
              Kelola kamar <Icon name="chevron" size={15} />
            </button>
          </div>

          <div className="occupancy-bar" aria-label="Proporsi status kamar">
            <span className="status-terisi" style={{ width: pct(occupiedCount) }} />
            <span className="status-dipesan" style={{ width: pct(reservedCount) }} />
            <span className="status-tersedia" style={{ width: pct(availableCount) }} />
            <span className="status-perbaikan" style={{ width: pct(maintenanceCount) }} />
          </div>

          <div className="occupancy-legend">
            <span>
              <i className="status-terisi" /> Terisi ({occupiedCount})
            </span>
            <span>
              <i className="status-dipesan" /> Dipesan ({reservedCount})
            </span>
            <span>
              <i className="status-tersedia" /> Tersedia ({availableCount})
            </span>
            <span>
              <i className="status-perbaikan" /> Perbaikan ({maintenanceCount})
            </span>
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
                <p>Pengajuan yang menunggu persetujuan</p>
              </div>
              <button className="min-h-11 !text-sm" onClick={() => navigate("/owner/bookings")}>
                Lihat semua <Icon name="chevron" size={15} />
              </button>
            </div>
            {pending.length ? (
              <div className="mt-3 grid gap-2">
                {pending.slice(0, 3).map((b) => (
                  <button
                    type="button"
                    className="mini-list-btn"
                    key={b.id}
                    onClick={() => navigate("/owner/bookings")}
                  >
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
                  </button>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-500">Tidak ada booking menunggu.</p>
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
