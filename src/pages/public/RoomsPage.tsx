import { useMemo, useState } from "react";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import RoomCard from "@/components/room/RoomCard";
import { useDemo } from "@/context/DemoContext";

/** Public room catalog with status, price range, and facility filters. */
export default function RoomsPage() {
  const { data } = useDemo();
  const [status, setStatus] = useState("Semua");
  const [price, setPrice] = useState("Semua");
  const [facility, setFacility] = useState("Semua");
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(
    () =>
      data.rooms
        .filter(
          (room) =>
            !room.archived &&
            (status === "Semua" || room.status === status) &&
            (price === "Semua" ||
              (price === "< 1,75 jt"
                ? room.price < 1750000
                : price === "1,75–2 jt"
                  ? room.price >= 1750000 && room.price <= 2000000
                  : room.price > 2000000)) &&
            (facility === "Semua" || room.facilities.includes(facility)),
        )
        .sort((a, b) => a.id - b.id),
    [data.rooms, status, price, facility],
  );

  const reset = () => {
    setStatus("Semua");
    setPrice("Semua");
    setFacility("Semua");
    setLoading(true);
    setTimeout(() => setLoading(false), 550);
  };

  return (
    <main className="page">
      <div className="page-title container">
        <span className="kicker">
          {data.rooms.filter((r) => !r.archived).length} KAMAR AKTIF
        </span>
        <h1>Pilih kamar yang paling cocok untukmu</h1>
        <p>Bandingkan fasilitas, harga, dan ketersediaan secara transparan.</p>
      </div>
      <div className="container room-layout">
        <aside className="filter-card">
          <div className="filter-heading">
            <h3>Filter kamar</h3>
            <button onClick={reset}>Atur ulang</button>
          </div>
          <label>
            Status
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>Semua</option>
              <option>Tersedia</option>
              <option>Dipesan</option>
              <option>Terisi</option>
              <option>Perbaikan</option>
            </select>
          </label>
          <label>
            Rentang harga
            <select value={price} onChange={(e) => setPrice(e.target.value)}>
              <option>Semua</option>
              <option>&lt; 1,75 jt</option>
              <option>1,75–2 jt</option>
              <option>&gt; 2 jt</option>
            </select>
          </label>
          <label>
            Fasilitas
            <select value={facility} onChange={(e) => setFacility(e.target.value)}>
              <option>Semua</option>
              <option>AC</option>
              <option>Kipas</option>
              <option>WiFi</option>
              <option>K. Mandi</option>
            </select>
          </label>
          <div className="filter-note">
            <Icon name="shield" />
            <p>
              <strong>Data selalu diperbarui</strong>
              <br />
              Ketersediaan kamar secara waktu nyata.
            </p>
          </div>
        </aside>
        <section className="rooms-content">
          <div className="result-bar">
            <p>
              <strong>{filtered.length}</strong> kamar ditemukan
            </p>
            <span>
              Urutkan: <b>Nomor kamar</b>
            </span>
          </div>
          {loading ? (
            <div className="room-grid">
              {Array.from({ length: 6 }).map((_, i) => (
                <div className="skeleton-card" key={i}>
                  <div />
                  <span />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          ) : filtered.length ? (
            <div className="room-grid">
              {filtered.map((r) => (
                <RoomCard room={r} key={r.id} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>
                <Icon name="bed" size={32} />
              </span>
              <h3>Belum ada kamar yang cocok</h3>
              <p>Coba ubah atau hapus beberapa filter untuk melihat pilihan lain.</p>
              <Button variant="primary" onClick={reset}>
                Atur ulang filter
              </Button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
