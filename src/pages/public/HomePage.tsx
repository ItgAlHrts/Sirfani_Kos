import { useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import PropertyPhoto from "@/components/property/PropertyPhoto";
import RoomCard from "@/components/room/RoomCard";
import { useDemo } from "@/context/DemoContext";

const sharedFacilitiesCopy = [
  ["wifi", "WiFi cepat", "Koneksi untuk kebutuhan sehari-hari."],
  ["shield", "CCTV", "Kamera keamanan di area bersama."],
  ["users", "Dapur bersama", "Area untuk memasak dan menyiapkan makanan."],
  ["air", "Laundry", "Fasilitas mencuci pakaian."],
  ["pin", "Parkir motor", "Area parkir bagi penghuni."],
  ["air", "Area jemur", "Ruang untuk menjemur pakaian."],
] as const;

/** Public landing page showcasing Sirfani Kos, featured rooms, facilities, and location. */
export default function HomePage() {
  const { data } = useDemo();
  const { profile } = data;
  const navigate = useNavigate();

  const activeRooms = data.rooms.filter((r) => !r.archived);
  const available = activeRooms.filter((r) => r.status === "Tersedia");

  const goRooms = () => {
    navigate("/rooms");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span /> {profile.name}
            </span>
            <h1>
              Tempat pulang yang
              <br />
              <em>senyaman rumah.</em>
            </h1>
            <p>{profile.description}</p>
            <div className="hero-actions">
              <Button variant="cta" onClick={goRooms}>
                Lihat Kamar <Icon name="chevron" />
              </Button>
              <span>
                <Icon name="shield" /> Dikelola langsung oleh pemilik
              </span>
            </div>
          </div>
          <div className="hero-image">
            <PropertyPhoto src={profile.photo} alt={`Bangunan ${profile.name}`} />
            <div className="availability-float">
              <strong>{available.length}</strong>
              <span>
                kamar tersedia
                <br />
                dari {activeRooms.length} kamar aktif
              </span>
            </div>
          </div>
        </div>
        <div className="container trust-row">
          <span>
            <Icon name="shield" /> Lingkungan aman
          </span>
          <span>
            <Icon name="wifi" /> WiFi cepat
          </span>
          <span>
            <Icon name="pin" /> Lokasi strategis
          </span>
          <span>
            <Icon name="users" /> Pengelola responsif
          </span>
        </div>
      </section>

      <section className="section" id="kamar">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="kicker">KAMAR PILIHAN</span>
              <h2>Temukan kamar yang pas untukmu</h2>
              <p>Setiap kamar dirancang untuk istirahat dan produktivitas yang maksimal.</p>
            </div>
            <button className="text-link" onClick={goRooms}>
              Lihat semua kamar aktif <Icon name="chevron" size={17} />
            </button>
          </div>
          <div className="featured-grid">
            {available.slice(0, 3).map((r) => (
              <RoomCard room={r} key={r.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section facilities-section" id="fasilitas">
        <div className="container">
          <div className="center-head">
            <span className="kicker">FASILITAS BERSAMA</span>
            <h2>Semua yang kamu butuhkan, sudah tersedia</h2>
          </div>
          <div className="facilities-grid">
            {sharedFacilitiesCopy
              .filter(([, title]) => profile.facilities.includes(title))
              .map(([icon, title, copy]) => (
                <div className="facility-card bg-[var(--bg)] border-[var(--blue)]" key={title}>
                  <span className="facility-icon">
                    <Icon name={icon} />
                  </span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section className="section location-section" id="lokasi">
        <div className="container location-grid">
          <div className="map-card">
            <div className="map-road road-a" />
            <div className="map-road road-b" />
            <div className="map-pin">
              <Icon name="pin" />
              <span>
                SIRFANI
                <br />
                KOS
              </span>
            </div>
          </div>
          <div className="location-copy">
            <span className="kicker">LOKASI STRATEGIS</span>
            <h2>Dekat ke mana saja</h2>
            <p className="address">
              <Icon name="pin" /> {profile.address}
            </p>
            <a
              className="btn btn-primary"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.address)}`}
              target="_blank"
              rel="noreferrer"
            >
              Buka di Google Maps <Icon name="chevron" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
