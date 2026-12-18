import { FormEvent, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import PropertyPhoto from "@/components/property/PropertyPhoto";
import RoomVisual from "@/components/room/RoomVisual";
import { useAuth } from "@/context/AuthContext";
import { useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import { dateLabel, field, money, toWhatsAppUrl } from "@/utils/format";

const facilityHighlights = [
  {
    icon: "wifi",
    title: "WiFi cepat",
    copy: "Koneksi stabil 24 jam untuk kuliah, meeting, dan kerja remote.",
  },
  {
    icon: "shield",
    title: "CCTV",
    copy: "Kamera keamanan aktif di area parkir, koridor, dan akses masuk utama.",
  },
  {
    icon: "users",
    title: "Dapur bersama",
    copy: "Area bersih lengkap untuk memasak dan menyimpan bahan makanan.",
  },
  {
    icon: "air",
    title: "Laundry",
    copy: "Area cuci & mesin pengering praktis tanpa perlu keluar lingkungan kos.",
  },
  {
    icon: "pin",
    title: "Parkir motor",
    copy: "Lahan parkir tertutup khusus penghuni dengan akses gerbang terpantau.",
  },
  {
    icon: "air",
    title: "Area jemur",
    copy: "Ruang jemur berventilasi baik, luas, dan terlindung dari hujan.",
  },
] as const;

const marqueeItems = [
  { icon: "shield", text: "Keamanan CCTV 24 Jam" },
  { icon: "wifi", text: "WiFi Cepat Setiap Lantai" },
  { icon: "pin", text: "5 Menit ke Kampus UNDIP" },
  { icon: "check", text: "Kamar Mandi Dalam & Full Furnished" },
  { icon: "users", text: "Dapur Bersama & Area Laundry" },
  { icon: "air", text: "Lingkungan Tenang & Bersih" },
] as const;

const residentProfiles = {
  mahasiswa: {
    title: "Fokus kuliah & nugas tanpa gangguan",
    summary: "Dekat area kampus dengan kamar yang sudah siap untuk belajar maupun beristirahat.",
    points: [
      "5 menit menuju kampus UNDIP Tembalang & jalur transportasi umum",
      "Sudah dilengkapi meja belajar, kursi, lemari, kasur, dan WiFi stabil",
      "Suasana lingkungan tenang, bersih, dan jauh dari bising jalan utama",
    ],
  },
  pekerja: {
    title: "Pulang kerja langsung istirahat tenang",
    summary: "Fasilitas harian lengkap supaya waktu istirahatmu di kos lebih nyaman dan praktis.",
    points: [
      "Akses gerbang 24 jam dengan parkir motor tertutup dan CCTV aktif",
      "Tersedia dapur bersama, area cuci, serta tempat jemur yang lega",
      "Pilihan kamar ber-AC dengan kamar mandi dalam yang bersih terawat",
    ],
  },
} as const;

const nearbyDistances = [
  ["5 menit", "Kampus UNDIP Tembalang & Politeknik Negeri Semarang"],
  ["3 menit", "Minimarket, apotek, dan kuliner Jl. Banjarsari – Sirojudin"],
  ["7 menit", "RS Nasional Diponegoro (RSND) & SPBU Tembalang"],
  ["10 menit", "Gerbang Tol Tembalang & pusat aktivitas Banyumanik"],
] as const;

const faqs = [
  {
    q: "Apakah ada biaya saat mengajukan booking?",
    a: "Tidak ada. Pengajuan booking bersifat gratis. Pembayaran sewa dan deposit dilakukan setelah pengajuan disetujui pengelola.",
  },
  {
    q: "Fasilitas apa saja yang sudah termasuk dalam harga sewa?",
    a: "Harga sewa bulanan sudah termasuk WiFi bersama, akses dapur umum, parkir motor, area jemur, serta keamanan CCTV 24 jam.",
  },
  {
    q: "Berapa minimal durasi sewa dan besaran deposit?",
    a: "Durasi sewa fleksibel mulai dari 3, 6, atau 12 bulan dengan deposit Rp500.000 yang dikembalikan penuh di akhir masa sewa.",
  },
  {
    q: "Bagaimana aturan jam malam dan kunjungan tamu di kos?",
    a: "Penghuni mendapat akses gerbang 24 jam. Tamu diperbolehkan berkunjung di area bersama hingga pukul 21.00 WIB dengan tetap menjaga ketenangan penghuni lain.",
  },
] as const;

/** Modern informational landing page with sliding hero showcase, marquee, interactive bento, and FAQ. */
export default function HomePage() {
  const { data, update } = useDemo();
  const { user } = useAuth();
  const { notify } = useToast();
  const { profile } = data;
  const navigate = useNavigate();
  const { hash } = useLocation();

  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [roleTab, setRoleTab] = useState<"mahasiswa" | "pekerja">("mahasiswa");
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);

  const activeRooms = data.rooms.filter((r) => !r.archived);
  const lowestPrice = activeRooms.length
    ? Math.min(...activeRooms.map((r) => r.price))
    : 1500000;
  const mapQuery = encodeURIComponent(profile.address);

  const heroSlides = [
    {
      key: "building",
      kicker: "BANGUNAN UTAMA",
      title: `${profile.name} · Lingkungan Tenang & Terawat`,
      render: <PropertyPhoto src={profile.photo} alt={`Bangunan ${profile.name}`} />,
    },
    {
      key: "room-ac",
      kicker: "TIPE KAMAR AC",
      title: "Kamar nyaman dengan pencahayaan alami & meja kerja",
      render: <RoomVisual variant={1} large />,
    },
    {
      key: "room-std",
      kicker: "TIPE KAMAR STANDAR",
      title: "Tata ruang rapi siap huni lengkap dengan kamar mandi dalam",
      render: <RoomVisual variant={2} large />,
    },
  ] as const;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, heroSlides.length]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  const goRooms = () => {
    navigate("/rooms");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const visibleFacilities = facilityHighlights.filter((item) =>
    profile.facilities.includes(item.title),
  );

  const activeProfile = residentProfiles[roleTab];
  const reviewerName =
    user?.id === "demo-tenant" ? data.tenant.name || user.fullName : user?.fullName ?? "";
  const activeStay = data.stays.find(
    (s) => s.status === "Aktif" && (user?.id === "demo-tenant" ? s.room === 101 : s.tenantName === reviewerName),
  );
  const reviewerRoleLabel = activeStay ? `Penghuni Kamar ${activeStay.room}` : "Penghuni Sirfani Kos";

  const avgRating = data.reviews.length
    ? (data.reviews.reduce((sum, item) => sum + item.rating, 0) / data.reviews.length).toFixed(1)
    : "5.0";

  const handleReviewSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || user.role !== "tenant") return;
    const form = new FormData(e.currentTarget);
    const comment = field(form, "comment");
    if (!reviewerName || !comment) return;

    update("reviews", (rows) => [
      {
        id: `rev-${crypto.randomUUID().slice(0, 8)}`,
        author: reviewerName,
        roleLabel: reviewerRoleLabel,
        rating: reviewRating,
        comment,
        date: dateLabel(),
      },
      ...rows,
    ]);
    e.currentTarget.reset();
    setReviewRating(5);
    setReviewOpen(false);
    notify("Terima kasih! Ulasanmu berhasil ditambahkan");
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span /> {profile.name} · Tembalang, Semarang
            </span>
            <h1>
              Hunian modern yang
              <br />
              <em>senyaman rumah.</em>
            </h1>
            <p>{profile.description}</p>

            <div className="hero-actions">
              <Button variant="cta" onClick={goRooms}>
                Lihat Kamar <Icon name="chevron" size={17} />
              </Button>
              <a
                className="btn btn-ghost-light"
                href={toWhatsAppUrl(
                  profile.phone,
                  `Halo pengelola ${profile.name}, saya ingin bertanya mengenai informasi kos.`,
                )}
                target="_blank"
                rel="noreferrer"
              >
                Tanya Pengelola
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <Icon name="check" size={15} /> Mulai {money(lowestPrice)}/bln
              </span>
              <span>
                <Icon name="shield" size={15} /> Tanpa DP awal
              </span>
              <span>
                <Icon name="wifi" size={15} /> WiFi &amp; CCTV 24 jam
              </span>
            </div>
          </div>

          <div
            className="hero-showcase"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="hero-carousel" aria-roledescription="carousel" aria-label="Galeri Sirfani Kos">
              <div
                className="hero-slides"
                style={{ transform: `translateX(-${slideIndex * 100}%)` }}
              >
                {heroSlides.map((slide) => (
                  <div className="hero-slide" key={slide.key}>
                    {slide.render}
                    <div className="hero-slide-caption">
                      <div>
                        <small>{slide.kicker}</small>
                        <strong>{slide.title}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="carousel-dots" role="tablist" aria-label="Pilih slide galeri">
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.key}
                    type="button"
                    aria-label={`Slide ${idx + 1}: ${slide.kicker}`}
                    aria-selected={slideIndex === idx}
                    className={slideIndex === idx ? "active" : ""}
                    onClick={() => setSlideIndex(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup}>
              {marqueeItems.map((item) => (
                <span key={`${dup}-${item.text}`}>
                  <Icon name={item.icon} size={15} /> {item.text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section reveal">
        <div className="container">
          <div className="center-head">
            <span className="kicker">KENAPA SIRFANI KOS</span>
            <h2>Nyaman ditinggali untuk kuliah maupun kerja</h2>
            <p>Suasana tenang, kamar siap huni, dan lokasi strategis di sekitar kampus UNDIP.</p>
          </div>

          <div className="bento-grid">
            <div className="bento-feature">
              <div>
                <div className="role-switch" role="tablist" aria-label="Pilih kebutuhan penghuni">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={roleTab === "mahasiswa"}
                    className={roleTab === "mahasiswa" ? "active" : ""}
                    onClick={() => setRoleTab("mahasiswa")}
                  >
                    Untuk Mahasiswa
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={roleTab === "pekerja"}
                    className={roleTab === "pekerja" ? "active" : ""}
                    onClick={() => setRoleTab("pekerja")}
                  >
                    Untuk Pekerja
                  </button>
                </div>
                <h3>{activeProfile.title}</h3>
                <p>{activeProfile.summary}</p>
              </div>

              <div className="role-panel" key={roleTab}>
                <ul>
                  {activeProfile.points.map((point) => (
                    <li key={point}>
                      <Icon name="check" size={16} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bento-side">
              <article className="bento-card">
                <div className="bento-icon">
                  <Icon name="bed" />
                </div>
                <h3>Kamar Siap Huni</h3>
                <p>Sudah tersedia kasur, lemari, meja belajar, kursi, serta kamar mandi dalam.</p>
              </article>
              <article className="bento-card">
                <div className="bento-icon">
                  <Icon name="shield" />
                </div>
                <h3>Aman &amp; Terawat</h3>
                <p>Area bersama dibersihkan rutin dan dipantau pengelola yang responsif.</p>
              </article>
              <article className="bento-card wide">
                <div className="bento-icon">
                  <Icon name="pin" />
                </div>
                <div>
                  <h3>Lingkungan Strategis &amp; Bebas Ribet</h3>
                  <p>
                    Dekat minimarket, tempat makan, RSND, dan area perkuliahan UNDIP Tembalang
                    sehingga aktivitas harian lebih hemat waktu.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section facilities-section reveal" id="fasilitas">
        <div className="container">
          <div className="center-head">
            <span className="kicker">FASILITAS BERSAMA</span>
            <h2>Semua yang kamu butuhkan, sudah tersedia</h2>
            <p>Tinggal bawa koper — seluruh fasilitas pendukung harian siap dipakai bersama.</p>
          </div>

          <div className="facilities-grid">
            {visibleFacilities.map((item) => (
              <div className="facility-card" key={item.title}>
                <span className="facility-icon">
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section location-section reveal" id="lokasi">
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

      <section className="section reviews-section reveal" id="ulasan">
        <div className="container">
          <div className="reviews-header">
            <div>
              <span className="kicker">ULASAN PENGHUNI</span>
              <h2>Rating &amp; komentar dari penghuni</h2>
              <p>Pengalaman langsung mahasiswa dan pekerja yang tinggal di Sirfani Kos.</p>
            </div>
            <div className="reviews-score-box">
              <div className="reviews-score-num">{avgRating}</div>
              <div>
                <div className="reviews-stars" aria-label={`Rata-rata ${avgRating} dari 5 bintang`}>
                  ★★★★★
                </div>
                <div className="reviews-score-meta">
                  Dari <b>{data.reviews.length}</b> ulasan penghuni
                </div>
              </div>
              {user?.role === "tenant" && (
                <Button
                  variant={reviewOpen ? "secondary" : "primary"}
                  onClick={() => setReviewOpen((prev) => !prev)}
                >
                  {reviewOpen ? "Tutup" : "+ Tulis Ulasan"}
                </Button>
              )}
            </div>
          </div>

          {reviewOpen && user?.role === "tenant" && (
            <form className="review-form-card" onSubmit={handleReviewSubmit}>
              <div className="review-reviewer-bar">
                <span className="avatar">
                  {reviewerName
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()}
                </span>
                <div>
                  <strong>Mengulas sebagai {reviewerName}</strong>
                  <small>{reviewerRoleLabel}</small>
                </div>
              </div>
              <label>
                Komentar
                <textarea
                  name="comment"
                  required
                  rows={3}
                  maxLength={400}
                  placeholder="Bagikan pengalamanmu tinggal di Sirfani Kos…"
                />
              </label>
              <div className="review-form-foot">
                <div>
                  <span className="mr-3 text-xs font-bold text-slate-600">Pilih rating:</span>
                  <div className="star-picker" role="group" aria-label="Pilih jumlah bintang">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        aria-label={`${star} bintang`}
                        aria-pressed={reviewRating >= star}
                        className={reviewRating >= star ? "filled" : ""}
                        onClick={() => setReviewRating(star)}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <Button variant="cta" type="submit">
                  Kirim Ulasan
                </Button>
              </div>
            </form>
          )}

          <div className="reviews-grid">
            {data.reviews.map((item) => (
              <article className="review-card" key={item.id}>
                <div>
                  <div className="review-card-top">
                    <div
                      className="reviews-stars"
                      aria-label={`Rating ${item.rating} dari 5 bintang`}
                    >
                      {"★".repeat(item.rating)}
                      <span className="text-slate-300">{"★".repeat(5 - item.rating)}</span>
                    </div>
                    <small>{item.date}</small>
                  </div>
                  <p className="review-comment mt-3">“{item.comment}”</p>
                </div>
                <div className="review-author">
                  <span className="avatar">
                    {item.author
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div>
                    <strong>{item.author}</strong>
                    <small>{item.roleLabel}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section reveal" id="faq">
        <div className="container">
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
    </>
  );
}
