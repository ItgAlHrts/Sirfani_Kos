import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import StatusBadge from "@/components/common/StatusBadge";
import RoomVisual from "@/components/room/RoomVisual";
import { useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import { money } from "@/utils/format";

/** Public room detail view with interactive gallery, cost breakdown, and booking trigger. */
export default function RoomDetailPage() {
  const { roomId } = useParams();
  const { data } = useDemo();
  const { notify } = useToast();
  const navigate = useNavigate();

  const room =
    data.rooms.find((r) => r.id === Number(roomId) && !r.archived) ?? data.rooms[0];

  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [
    room.variant,
    (room.variant + 1) % 4,
    (room.variant + 2) % 4,
    (room.variant + 3) % 4,
  ];

  const shareRoom = async () => {
    try {
      await navigator.clipboard?.writeText(window.location.href);
      notify(`Link Kamar ${room.id} disalin`);
    } catch {
      notify("Salin URL dari address bar browser");
    }
  };

  return (
    <main className="page detail-page">
      <div className="container">
        <button className="back-link" onClick={() => navigate("/rooms")}>
          <Icon name="arrow" size={17} /> Kembali ke daftar kamar
        </button>
        <div className="detail-grid">
          <div className="detail-gallery">
            <RoomVisual variant={slides[activeSlide]} large />
            <div className="thumbs" role="group" aria-label="Galeri tampilan kamar">
              {slides.slice(1).map((variant, idx) => {
                const targetIndex = idx + 1;
                return (
                  <button
                    key={targetIndex}
                    type="button"
                    aria-label={`Lihat sudut kamar ${targetIndex + 1}`}
                    aria-pressed={activeSlide === targetIndex}
                    className={`thumb-btn ${activeSlide === targetIndex ? "active" : ""}`}
                    onClick={() => setActiveSlide(activeSlide === targetIndex ? 0 : targetIndex)}
                  >
                    <RoomVisual variant={variant} />
                  </button>
                );
              })}
            </div>
          </div>
          <aside className="detail-card">
            <div className="detail-top">
              <div>
                <span>KAMAR</span>
                <h1>{room.id}</h1>
                <p>Lantai {room.floor} · 3 × 4 meter</p>
              </div>
              <StatusBadge status={room.status} />
            </div>
            <div className="price-block">
              <span>Harga sewa</span>
              <p>
                <strong>{money(room.price)}</strong> / bulan
              </p>
              <small>Deposit Rp500.000 · dikembalikan di akhir sewa</small>
            </div>
            <h3>Fasilitas kamar</h3>
            <div className="detail-facilities">
              {[
                "WiFi cepat",
                room.facilities[0],
                "Kamar mandi dalam",
                "Meja & kursi",
                "Lemari pakaian",
                "Kasur & bantal",
              ].map((f) => (
                <span key={f}>
                  <i>
                    <Icon name="check" size={15} />
                  </i>
                  {f}
                </span>
              ))}
            </div>
            <Button
              variant="cta"
              disabled={room.status !== "Tersedia"}
              onClick={() => navigate(`/booking/${room.id}`)}
              className="full"
            >
              {room.status === "Tersedia" ? "Ajukan Booking" : "Kamar Tidak Tersedia"}
              <Icon name="chevron" />
            </Button>
            {room.status !== "Tersedia" && (
              <p className="decision-hint">
                Kamar ini sedang berstatus <b>{room.status}</b>. Silakan pilih kamar lain yang
                masih tersedia.
              </p>
            )}
            <Button variant="secondary" onClick={shareRoom} className="full detail-share">
              Salin link kamar
            </Button>
            <p className="detail-hint">
              <Icon name="shield" size={16} /> Tidak ada biaya sebelum booking disetujui.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
