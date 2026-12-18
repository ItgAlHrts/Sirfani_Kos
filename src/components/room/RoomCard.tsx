import { useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import StatusBadge from "@/components/common/StatusBadge";
import RoomVisual from "@/components/room/RoomVisual";
import type { Room } from "@/types";
import { money } from "@/utils/format";

/** Displays clean summary details for a single room in catalog grids. */
export default function RoomCard({ room }: { room: Room }) {
  const navigate = useNavigate();

  const openDetail = () => {
    navigate(`/rooms/${room.id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <article className="room-card">
      <div className="room-image" onClick={openDetail}>
        <RoomVisual variant={room.variant} />
        <StatusBadge status={room.status} />
        <span className="room-floor-pill">Lt. {room.floor}</span>
      </div>
      <div className="room-body">
        <div className="room-title">
          <h3>Kamar {room.id}</h3>
          <span className="room-cooling">{room.facilities[0]}</span>
        </div>
        <div className="facility-row">
          {room.facilities.map((f) => (
            <span key={f}>
              <Icon name={f === "WiFi" ? "wifi" : f === "K. Mandi" ? "bath" : "air"} size={15} />
              {f}
            </span>
          ))}
        </div>
        <div className="room-bottom">
          <p>
            <strong>{money(room.price)}</strong>
            <span>/bulan</span>
          </p>
          <Button
            variant={room.status === "Tersedia" ? "primary" : "secondary"}
            onClick={openDetail}
          >
            Lihat detail <Icon name="chevron" size={15} />
          </Button>
        </div>
      </div>
    </article>
  );
}
