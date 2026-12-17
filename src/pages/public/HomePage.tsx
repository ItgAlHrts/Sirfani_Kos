import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import PropertyPhoto from "@/components/property/PropertyPhoto";
import RoomCard from "@/components/room/RoomCard";
import { useDemo } from "@/context/DemoContext";
import { money, toWhatsAppUrl } from "@/utils/format";

const sharedFacilitiesCopy = [
  ["wifi", "WiFi cepat", "Koneksi stabil 24 jam untuk kuliah dan kerja remote."],
  ["shield", "CCTV", "Kamera keamanan aktif di area parkir, koridor, dan akses masuk."],
  ["users", "Dapur bersama", "Area bersih lengkap untuk memasak dan menyimpan bahan makanan."],
  ["air", "Laundry", "Area cuci & mesin pengering praktis tanpa perlu keluar kos."],
  ["pin", "Parkir motor", "Lahan parkir tertutup khusus penghuni dengan akses terpantau."],
  ["air", "Area jemur", "Ruang jemur berventilasi baik dan terlindung dari hujan."],
] as const;

const bookingSteps = [
  {
    num: "01",
    title: "Pilih kamar transparan",
    copy: "Bandingkan harga per bulan, lantai, foto, dan status ketersediaan secara langsung.",
  },
  {
    num: "02",
    title: "Ajukan booking gratis",
    copy: "Tentukan tanggal masuk dan durasi sewa tanpa perlu transfer uang di awal.",
  },
  {
    num: "03",
    title: "Check-in & kelola hunian",
    copy: "Pantau tagihan, pengumuman kos, hingga kirim keluhan langsung dari portal penghuni.",
  },
] as const;

const nearbyDistances = [
  ["5 menit", "Kampus UGM & area perkuliahan Jakal"],
  ["3 menit", "Minimarket, apotek, dan kuliner Jl. Kaliurang"],
  ["6 menit", "RSUP Dr. Sardjito & halte TransJogja"],
  ["10 menit", "Stasiun Tugu & pusat kota Yogyakarta"],
] as const;

const testimonials = [
  {
    quote:
      "Lingkungannya tenang buat kuliah dan ngerjain tugas. Pengelolanya juga cepat tanggap kalau ada kendala di kamar.",
    name: "Nadia Putri",
    meta: "Penghuni Kamar 101 · Mahasiswi",
  },
  {
    quote:
      "WiFi stabil buat meeting kerja remote, area dapur dan parkir selalu bersih terawat setiap minggu.",
    name: "Bagas Adi",
    meta: "Penghuni Kamar 106 · Karyawan",
  },
  {
    quote:
      "Informasi harga dan ketersediaan kamarnya jelas dari awal, proses booking sampai masuk juga gampang.",
    name: "Salsa Kirana",
    meta: "Penghuni Kamar 113 · Mahasiswi",
  },
] as const;

const faqs = [
  {
    q: "Apakah ada biaya saat mengajukan booking?",
    a: "Tidak ada. Pengajuan booking bersifat gratis sebagai tanda minat. Pembayaran sewa dan deposit baru dilakukan setelah pengajuan disetujui pengelola.",
  },
  {
    q: "Fasilitas apa saja yang sudah termasuk dalam harga sewa?",
    a: "Harga sewa bulanan sudah termasuk WiFi bersama, akses dapur umum, parkir motor, area jemur, serta keamanan CCTV 24 jam.",
  },
  {
    q: "Berapa minimal durasi sewa dan besaran deposit?",
    a: "Durasi sewa fleksibel mulai dari 3, 6, atau 12 bulan dengan deposit Rp500.000 yang dikembalikan penuh di akhir masa sewa sesuai ketentuan.",
  },
  {
    q: "Apakah penghuni bisa melapor keluhan secara online?",
    a: "Bisa. Setelah resmi menghuni kamar, kamu mendapat akses Dasbor Penghuni untuk melihat tagihan, pengumuman kos, dan mengirim laporan keluhan langsung ke pengelola.",
  },
] as const;

/** Modern public landing page with quick room finder, 3-step booking flow, facilities, map, and CTA. */
export default function HomePage() {
  const { data } = useDemo();
  const { profile } = data;
  const navigate = useNavigate();

  const [priceFilter, setPriceFilter] = useState("Semua");
  const [facilityFilter, setFacilityFilter] = useState("Semua");

  const activeRooms = data.rooms.filter((r) => !r.archived);
  const available = activeRooms.filter((r) => r.status === "Tersedia");
  const lowestPrice = activeRooms.length
    ? Math.min(...activeRooms.map((r) => r.price))
    : 1500000;
  const mapQuery = encodeURIComponent(profile.address);

  const goRooms = () => {
    navigate("/rooms");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleQuickFind = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (priceFilter !== "Semua") params.set("price", priceFilter);
    if (facilityFilter !== "Semua") params.set("facility", facilityFilter);
    const qs = params.toString();
    navigate(qs ? `/rooms?${qs}` : "/rooms");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow-pill">
              <span className="eyebrow-dot" /> {available.length} kamar siap huni · Jl. Kaliurang KM 5
            </span>
            <h1>
              Hunian modern yang
              <br />
              <em>senyaman rumah.</em>
            </h1>
            <p>{profile.description}</p>

            <form className="hero-finder" onSubmit={handleQuickFind}>
              <label>
                Anggaran / bulan
                <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
                  <option value="Semua">Semua harga</option>
                  <option value="< 1,75 jt">&lt; Rp1,75 jt</option>
                  <option value="1,75–2 jt">Rp1,75 – 2 jt</option>
                  <option value="> 2 jt">&gt; Rp2 jt</option>
                </select>
              </label>
              <label>
                Tipe pendingin
                <select
                  value={facilityFilter}
                  onChange={(e) => setFacilityFilter(e.target.value)}
                >
                  <option value="Semua">AC atau Kipas</option>
                  <option value="AC">Kamar ber-AC</option>
                  <option value="Kipas">Kamar Kipas</option>
                </select>
              </label>
              <Button variant="cta" type="submit">
                Cari Kamar <Icon name="chevron" size={17} />
              </Button>
            </form>

            <div className="hero-metrics">
              <span>
                <Icon name="check" size={16} /> Mulai <b>{money(lowestPrice)}</b>/bln
              </span>
              <span>
                <Icon name="shield" size={16} /> Tanpa biaya booking awal
              </span>
              <span>
                <Icon name="users" size={16} /> Dikelola langsung pemilik
              </span>
            </div>
          </div>

          <div className="hero-showcase">
            <div className="hero-image">
              <PropertyPhoto src={profile.photo} alt={`Bangunan ${profile.name}`} />
              <div className="hero-rating-pill">
                <b>★ 4.9</b> Penghuni puas
              </div>
              <div className="availability-float">
                <div className="availability-stat">
                  <strong>{available.length}</strong>
                  <span>
                    kamar tersedia
                    <br />
                    dari {activeRooms.length} kamar aktif
                  </span>
                </div>
                <span className="availability-tag">Update real-time</span>
              </div>
            </div>
          </div>
        </div>

        <div className="trust-strip">
          <div className="container trust-row">
            <span>
              <Icon name="shield" /> Keamanan CCTV 24 jam
            </span>
            <span>
              <Icon name="wifi" /> WiFi cepat &amp; stabil
            </span>
            <span>
              <Icon name="pin" /> 5 menit ke area UGM
            </span>
            <span>
              <Icon name="users" /> Portal penghuni online
            </span>
          </div>
        </div>
      </section>

      <section className="steps-section">
        <div className="container">
          <div className="steps-grid">
            {bookingSteps.map((step) => (
              <article className="step-card" key={step.num}>
                <span className="step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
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
            <p>Tinggal bawa koper — seluruh fasilitas pendukung harian siap dipakai bersama.</p>
          </div>
          <div className="facilities-grid">
            {sharedFacilitiesCopy
              .filter(([, title]) => profile.facilities.includes(title))
              .map(([icon, title, copy]) => (
                <div className="facility-card" key={title}>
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
          <div className="map-embed">
            <iframe
              title={`Peta lokasi ${profile.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            />
          </div>
          <div className="location-copy">
            <span className="kicker">LOKASI STRATEGIS</span>
            <h2>Dekat ke kampus &amp; pusat aktivitas</h2>
            <p className="address">
              <Icon name="pin" /> {profile.address}
            </p>
            <div className="distance-list">
              {nearbyDistances.map(([time, place]) => (
                <span key={place}>
                  <b>{time}</b> {place}
                </span>
              ))}
            </div>
            <a
              className="btn btn-primary"
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
            >
              Buka di Google Maps <Icon name="chevron" />
            </a>
          </div>
        </div>
      </section>

      <section className="section testimonials-section" id="faq">
        <div className="container">
          <div className="center-head">
            <span className="kicker">CERITA PENGHUNI</span>
            <h2>Nyaman ditinggali dalam jangka panjang</h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article className="testimonial-card" key={item.name}>
                <div>
                  <div className="testimonial-stars" aria-label="Rating 5 dari 5">
                    ★★★★★
                  </div>
                  <p>“{item.quote}”</p>
                </div>
                <div className="testimonial-author">
                  <span className="avatar">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div>
                    <strong>{item.name}</strong>
                    <small>{item.meta}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="faq-wrap">
            <div className="center-head">
              <span className="kicker">PERTANYAAN UMUM</span>
              <h2>Hal yang sering ditanyakan</h2>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details className="faq-item" key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner-section">
        <div className="container">
          <div className="cta-banner">
            <div>
              <span className="cta-banner-kicker">SIAP PINDAH KE JOGJA?</span>
              <h2>Amankan kamar favoritmu sebelum penuh</h2>
              <p>
                Saat ini tersisa {available.length} kamar tersedia. Cek detailnya sekarang atau
                tanyakan langsung kepada pengelola.
              </p>
            </div>
            <div className="cta-banner-actions">
              <Button variant="cta" onClick={goRooms}>
                Pilih Kamar Sekarang <Icon name="chevron" />
              </Button>
              <a
                className="btn btn-ghost-light"
                href={toWhatsAppUrl(
                  profile.phone,
                  `Halo pengelola ${profile.name}, saya tertarik untuk survey/booking kamar.`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                Tanya via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
