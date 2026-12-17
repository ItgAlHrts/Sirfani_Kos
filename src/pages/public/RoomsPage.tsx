import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import RoomCard from "@/components/room/RoomCard";
import { useDemo } from "@/context/DemoContext";

const PAGE_SIZE = 9;

/** Public room catalog with keyword search, filters, sorting, and pagination. */
export default function RoomsPage() {
  const { data } = useDemo();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Semua");
  const [floor, setFloor] = useState("Semua");
  const [price, setPrice] = useState(() => searchParams.get("price") ?? "Semua");
  const [facility, setFacility] = useState(() => searchParams.get("facility") ?? "Semua");
  const [sortBy, setSortBy] = useState<"number" | "price-asc" | "price-desc">("number");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const paramPrice = searchParams.get("price");
    const paramFacility = searchParams.get("facility");
    if (paramPrice) setPrice(paramPrice);
    if (paramFacility) setFacility(paramFacility);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const list = data.rooms.filter((room) => {
      if (room.archived) return false;
      if (status !== "Semua" && room.status !== status) return false;
      if (floor !== "Semua" && String(room.floor) !== floor) return false;
      if (
        price !== "Semua" &&
        !(price === "< 1,75 jt"
          ? room.price < 1750000
          : price === "1,75–2 jt"
            ? room.price >= 1750000 && room.price <= 2000000
            : room.price > 2000000)
      ) {
        return false;
      }
      if (facility !== "Semua" && !room.facilities.includes(facility)) return false;
      if (keyword) {
        const matchesId = String(room.id).includes(keyword);
        const matchesFacility = room.facilities.some((f) => f.toLowerCase().includes(keyword));
        if (!matchesId && !matchesFacility) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price || a.id - b.id;
      if (sortBy === "price-desc") return b.price - a.price || a.id - b.id;
      return a.id - b.id;
    });
  }, [data.rooms, query, status, floor, price, facility, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleRooms = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const updateFilter = (setter: (v: string) => void, value: string) => {
    setter(value);
    setPage(1);
  };

  const reset = () => {
    setQuery("");
    setStatus("Semua");
    setFloor("Semua");
    setPrice("Semua");
    setFacility("Semua");
    setSortBy("number");
    setPage(1);
    if (searchParams.size > 0) setSearchParams({}, { replace: true });
    setLoading(true);
    setTimeout(() => setLoading(false), 350);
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
            Cari kamar / fasilitas
            <input
              type="search"
              placeholder="Contoh: 105 atau AC…"
              value={query}
              onChange={(e) => updateFilter(setQuery, e.target.value)}
            />
          </label>
          <label>
            Status
            <select value={status} onChange={(e) => updateFilter(setStatus, e.target.value)}>
              <option>Semua</option>
              <option>Tersedia</option>
              <option>Dipesan</option>
              <option>Terisi</option>
              <option>Perbaikan</option>
            </select>
          </label>
          <label>
            Lantai
            <select value={floor} onChange={(e) => updateFilter(setFloor, e.target.value)}>
              <option value="Semua">Semua lantai</option>
              <option value="1">Lantai 1</option>
              <option value="2">Lantai 2</option>
            </select>
          </label>
          <label>
            Rentang harga
            <select value={price} onChange={(e) => updateFilter(setPrice, e.target.value)}>
              <option>Semua</option>
              <option>&lt; 1,75 jt</option>
              <option>1,75–2 jt</option>
              <option>&gt; 2 jt</option>
            </select>
          </label>
          <label>
            Fasilitas
            <select value={facility} onChange={(e) => updateFilter(setFacility, e.target.value)}>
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
            <label className="sort-inline">
              Urutkan
              <select
                aria-label="Urutkan kamar"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as "number" | "price-asc" | "price-desc");
                  setPage(1);
                }}
              >
                <option value="number">Nomor kamar</option>
                <option value="price-asc">Harga terendah</option>
                <option value="price-desc">Harga tertinggi</option>
              </select>
            </label>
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
          ) : visibleRooms.length ? (
            <>
              <div className="room-grid">
                {visibleRooms.map((r) => (
                  <RoomCard room={r} key={r.id} />
                ))}
              </div>
              {totalPages > 1 && (
                <nav className="pagination" aria-label="Navigasi halaman kamar">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setPage(currentPage - 1)}
                  >
                    Sebelumnya
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      aria-current={pageNum === currentPage ? "page" : undefined}
                      className={pageNum === currentPage ? "active" : ""}
                      onClick={() => {
                        setPage(pageNum);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                    >
                      {pageNum}
                    </button>
                  ))}
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setPage(currentPage + 1)}
                  >
                    Berikutnya
                  </button>
                </nav>
              )}
            </>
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
