import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import RoomCard from "@/components/room/RoomCard";
import { useDemo } from "@/context/DemoContext";

const PAGE_SIZE = 9;

/** Clean, single-bar room catalog with search, filters, sorting, and pagination. */
export default function RoomsPage() {
  const { data } = useDemo();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Semua");
  const [price, setPrice] = useState(() => searchParams.get("price") ?? "Semua");
  const [facility, setFacility] = useState(() => searchParams.get("facility") ?? "Semua");
  const [sortBy, setSortBy] = useState<"number" | "price-asc" | "price-desc">("number");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const paramPrice = searchParams.get("price");
    const paramFacility = searchParams.get("facility");
    if (paramPrice) setPrice(paramPrice);
    if (paramFacility) setFacility(paramFacility);
  }, [searchParams]);

  const activeRooms = useMemo(() => data.rooms.filter((r) => !r.archived), [data.rooms]);
  const availableCount = useMemo(
    () => activeRooms.filter((r) => r.status === "Tersedia").length,
    [activeRooms],
  );

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const list = activeRooms.filter((room) => {
      if (status !== "Semua" && room.status !== status) return false;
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
  }, [activeRooms, query, status, price, facility, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visibleRooms = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const hasActiveFilter =
    query.trim() !== "" ||
    status !== "Semua" ||
    price !== "Semua" ||
    facility !== "Semua" ||
    sortBy !== "number";

  const updateFilter = (setter: (v: string) => void, value: string) => {
    setter(value);
    setPage(1);
  };

  const reset = () => {
    setQuery("");
    setStatus("Semua");
    setPrice("Semua");
    setFacility("Semua");
    setSortBy("number");
    setPage(1);
    if (searchParams.size > 0) setSearchParams({}, { replace: true });
  };

  return (
    <main className="page catalog-page">
      <div className="container">
        <header className="catalog-head">
          <div>
            <h1>Daftar Kamar</h1>
            <p>
              {availableCount} kamar tersedia dari {activeRooms.length} unit aktif
            </p>
          </div>
          {hasActiveFilter && (
            <button type="button" className="reset-link" onClick={reset}>
              Atur ulang filter
            </button>
          )}
        </header>

        <section className="catalog-bar" aria-label="Filter dan pencarian kamar">
          <input
            type="search"
            aria-label="Cari nomor kamar atau fasilitas"
            placeholder="Cari kamar atau fasilitas (cth: 105, AC)…"
            value={query}
            onChange={(e) => updateFilter(setQuery, e.target.value)}
          />
          <select
            aria-label="Filter status kamar"
            value={status}
            onChange={(e) => updateFilter(setStatus, e.target.value)}
          >
            <option value="Semua">Semua status</option>
            <option value="Tersedia">Tersedia</option>
            <option value="Dipesan">Dipesan</option>
            <option value="Terisi">Terisi</option>
            <option value="Perbaikan">Perbaikan</option>
          </select>
          <select
            aria-label="Filter rentang harga"
            value={price}
            onChange={(e) => updateFilter(setPrice, e.target.value)}
          >
            <option value="Semua">Semua harga</option>
            <option value="< 1,75 jt">&lt; Rp1,75 jt</option>
            <option value="1,75–2 jt">Rp1,75 – 2 jt</option>
            <option value="> 2 jt">&gt; Rp2 jt</option>
          </select>
          <select
            aria-label="Filter tipe kamar"
            value={facility}
            onChange={(e) => updateFilter(setFacility, e.target.value)}
          >
            <option value="Semua">AC &amp; Kipas</option>
            <option value="AC">Kamar AC</option>
            <option value="Kipas">Kamar Kipas</option>
          </select>
          <select
            aria-label="Urutkan kamar"
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as "number" | "price-asc" | "price-desc");
              setPage(1);
            }}
          >
            <option value="number">Urutkan: Nomor</option>
            <option value="price-asc">Harga terendah</option>
            <option value="price-desc">Harga tertinggi</option>
          </select>
        </section>

        {visibleRooms.length ? (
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
                  onClick={() => {
                    setPage(currentPage - 1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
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
                  onClick={() => {
                    setPage(currentPage + 1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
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
      </div>
    </main>
  );
}
