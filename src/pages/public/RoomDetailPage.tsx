import { useNavigate, useParams } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import StatusBadge from "@/components/common/StatusBadge";
import RoomVisual from "@/components/room/RoomVisual";
import { useDemo } from "@/context/DemoContext";
import { money } from "@/utils/format";

/** Public room detail view showing gallery, price, facilities, and booking trigger. */
export default function RoomDetailPage() {
  const { roomId } = useParams();
  const { data } = useDemo();
  const navigate = useNavigate();

  const room =
    data.rooms.find((r) => r.id === Number(roomId) && !r.archived) ?? data.rooms[0];

  return (
    <main className="page detail-page">
      <div className="container">
        <button className="back-link" onClick={() => navigate("/rooms")}>
          <Icon name="arrow" size={17} /> Kembali ke daftar kamar
        </button>
        <div className="detail-grid">
          <div className="detail-gallery">
            <RoomVisual variant={room.variant} large />
            <div className="thumbs">
              <RoomVisual variant={(room.variant + 1) % 4} />
              <RoomVisual variant={(room.variant + 2) % 4} />
              <RoomVisual variant={(room.variant + 3) % 4} />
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
            <p className="detail-hint">
              <Icon name="shield" size={16} /> Tidak ada biaya sebelum booking disetujui.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
