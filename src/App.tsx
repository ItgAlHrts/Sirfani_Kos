import { createContext, FormEvent, ReactNode, useContext, useEffect, useMemo, useRef, useState } from "react";

type View = "home" | "rooms" | "detail" | "login" | "register" | "booking" | "owner" | "tenant";
type RoomStatus = "Tersedia" | "Dipesan" | "Terisi" | "Perbaikan";

type Room = {
  id: number;
  price: number;
  status: RoomStatus;
  floor: number;
  facilities: string[];
  variant: number;
  archived?: boolean;
};

const rooms: Room[] = Array.from({ length: 20 }, (_, index) => {
  const statuses: RoomStatus[] = [
    "Tersedia",
    "Tersedia",
    "Terisi",
    "Dipesan",
    "Tersedia",
    "Terisi",
    "Tersedia",
    "Perbaikan",
    "Terisi",
    "Tersedia",
  ];
  return {
    id: 101 + index,
    price: index % 3 === 0 ? 1500000 : index % 3 === 1 ? 1750000 : 2000000,
    status: statuses[index % statuses.length],
    floor: index < 10 ? 1 : 2,
    facilities: index % 2 === 0 ? ["AC", "WiFi", "K. Mandi"] : ["Kipas", "WiFi", "K. Mandi"],
    variant: index % 4,
  };
});

const money = (value: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    bed: <><path d="M3 5v14M21 19v-7a3 3 0 0 0-3-3H8a3 3 0 0 0-3 3v7M3 16h18M7 9V6h5v3" /></>,
    wifi: <><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01" /></>,
    bath: <><path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-3ZM7 12V5a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2" /></>,
    air: <><path d="M4 8h10a2 2 0 1 0-2-2M4 12h16M4 16h10a2 2 0 1 1-2 2" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2.1Z" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    arrow: <><path d="M19 12H5M12 19l-7-7 7-7" /></>,
  };
  return <svg aria-hidden="true" className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Button({ children, variant = "primary", disabled, onClick, type = "button", className = "" }: {
  children: ReactNode; variant?: "primary" | "cta" | "secondary" | "danger"; disabled?: boolean;
  onClick?: () => void; type?: "button" | "submit"; className?: string;
}) {
  return <button className={`btn btn-${variant} ${className}`} disabled={disabled} onClick={onClick} type={type}>{children}</button>;
}

function StatusBadge({ status }: { status: RoomStatus | "Menunggu persetujuan" | "Menunggu" | "Disetujui" | "Ditolak" | "Lunas" | "Belum dibayar" | "Terlambat" | "Dikirim" | "Diproses" | "Selesai" | "Aktif" | "Diarsipkan" }) {
  return <span className={`badge badge-${status.toLowerCase().replaceAll(" ", "-")}`}><span className="badge-dot" />{status}</span>;
}

function Navbar({ view, go }: { view: View; go: (v: View) => void }) {
  const [open, setOpen] = useState(false);
  const navigate = (v: View) => { go(v); setOpen(false); };
  return <header className="nav-wrap">
    <nav className="navbar container">
      <button className="brand" onClick={() => navigate("home")} aria-label="Ke beranda">
        <span className="brand-mark">S</span><span>SIRFANI <b>KOS</b></span>
      </button>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Buka menu"><Icon name={open ? "close" : "menu"} /></button>
      <div className={`nav-links ${open ? "open" : ""}`}>
        <button className={view === "home" ? "active" : ""} onClick={() => navigate("home")}>Beranda</button>
        <button className={view === "rooms" || view === "detail" ? "active" : ""} onClick={() => navigate("rooms")}>Kamar</button>
        <button onClick={() => { navigate("home"); setTimeout(() => document.getElementById("fasilitas")?.scrollIntoView({ behavior: "smooth" }), 50); }}>Fasilitas</button>
        <button onClick={() => { navigate("home"); setTimeout(() => document.getElementById("lokasi")?.scrollIntoView({ behavior: "smooth" }), 50); }}>Lokasi</button>
        <Button variant="cta" onClick={() => navigate("login")}><Icon name="user" size={17} /> Masuk</Button>
      </div>
    </nav>
  </header>;
}

function Footer({ go }: { go: (v: View) => void }) {
  const { data: { profile } } = useDemo();
  return <footer className="footer">
    <div className="container footer-grid">
      <div><div className="brand footer-brand"><span className="brand-mark">S</span><span>SIRFANI <b>KOS</b></span></div><p>Hunian nyaman, aman, dan terasa seperti rumah di pusat Yogyakarta.</p></div>
      <div><h4>Navigasi</h4><button onClick={() => go("home")}>Beranda</button><button onClick={() => go("rooms")}>Daftar kamar</button><button onClick={() => go("login")}>Masuk penghuni</button></div>
      <div><h4>Hubungi kami</h4><p>{profile.address}</p><p>{profile.phone}</p></div>
      <div className="footer-cta"><h4>Masih ada pertanyaan?</h4><p>Kami siap membantu setiap hari.</p><Button variant="cta">Hubungi pengelola</Button></div>
    </div>
    <div className="container copyright">© 2025 Sirfani Kos. Semua hak dilindungi.</div>
  </footer>;
}

function RoomVisual({ variant = 0, large = false }: { variant?: number; large?: boolean }) {
  return <div className={`room-visual room-v${variant} ${large ? "large" : ""}`}>
    <div className="window" /><div className="bed"><span /></div><div className="desk" /><div className="lamp" />
  </div>;
}

function RoomCard({ room, select }: { room: Room; select: (room: Room) => void }) {
  return <article className="room-card">
    <div className="room-image"><RoomVisual variant={room.variant} /><StatusBadge status={room.status} /></div>
    <div className="room-body">
      <div className="room-title"><div><span>Kamar</span><h3>{room.id}</h3></div><span className="floor">Lantai {room.floor}</span></div>
      <div className="facility-row">{room.facilities.map((f) => <span key={f}><Icon name={f === "WiFi" ? "wifi" : f === "K. Mandi" ? "bath" : "air"} size={16} />{f}</span>)}</div>
      <div className="room-bottom"><p><strong>{money(room.price)}</strong><span>/bulan</span></p><Button variant="secondary" onClick={() => select(room)}>Lihat detail <Icon name="chevron" size={16} /></Button></div>
    </div>
  </article>;
}

function PropertyPhoto({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState("");
  return failed === src ? <div role="img" aria-label={`${alt}: foto tidak tersedia`} className="grid h-full min-h-36 place-items-center rounded-lg bg-blue-50 px-4 text-center text-sm font-semibold text-blue-900">Foto properti tidak tersedia</div> : <img src={src} alt={alt} onError={() => setFailed(src)} />;
}

function Home({ go, select }: { go: (v: View) => void; select: (r: Room) => void }) {
  const { data } = useDemo();
  const { profile } = data;
  const activeRooms = data.rooms.filter((r) => !r.archived);
  const available = activeRooms.filter((r) => r.status === "Tersedia");
  return <>
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy"><span className="eyebrow"><span /> {profile.name}</span><h1>Tempat pulang yang<br /><em>senyaman rumah.</em></h1><p>{profile.description}</p>
          <div className="hero-actions"><Button variant="cta" onClick={() => go("rooms")}>Lihat Kamar <Icon name="chevron" /></Button><span><Icon name="shield" /> Dikelola langsung oleh pemilik</span></div>
        </div>
        <div className="hero-image"><PropertyPhoto src={profile.photo} alt={`Bangunan ${profile.name}`} /><div className="availability-float"><strong>{available.length}</strong><span>kamar tersedia<br />dari {activeRooms.length} kamar aktif</span></div></div>
      </div>
      <div className="container trust-row"><span><Icon name="shield" /> Lingkungan aman</span><span><Icon name="wifi" /> WiFi cepat</span><span><Icon name="pin" /> Lokasi strategis</span><span><Icon name="users" /> Pengelola responsif</span></div>
    </section>

    <section className="section" id="kamar"><div className="container">
      <div className="section-head"><div><span className="kicker">KAMAR PILIHAN</span><h2>Temukan kamar yang pas untukmu</h2><p>Setiap kamar dirancang untuk istirahat dan produktivitas yang maksimal.</p></div><button className="text-link" onClick={() => go("rooms")}>Lihat semua kamar aktif <Icon name="chevron" size={17} /></button></div>
      <div className="featured-grid">{available.slice(0, 3).map((r) => <RoomCard room={r} select={select} key={r.id} />)}</div>
    </div></section>

    <section className="section facilities-section" id="fasilitas"><div className="container">
      <div className="center-head"><span className="kicker">FASILITAS BERSAMA</span><h2>Semua yang kamu butuhkan, sudah tersedia</h2></div>
      <div className="facilities-grid">
        {[
          ["wifi", "WiFi cepat", "Koneksi untuk kebutuhan sehari-hari."],
          ["shield", "CCTV", "Kamera keamanan di area bersama."],
          ["users", "Dapur bersama", "Area untuk memasak dan menyiapkan makanan."],
          ["air", "Laundry", "Fasilitas mencuci pakaian."],
          ["pin", "Parkir motor", "Area parkir bagi penghuni."],
          ["air", "Area jemur", "Ruang untuk menjemur pakaian."],
        ].filter(([, title]) => profile.facilities.includes(title)).map(([icon, title, copy]) => <div className="facility-card bg-[var(--bg)] border-[var(--blue)]" key={title}><span className="facility-icon"><Icon name={icon} /></span><h3>{title}</h3><p>{copy}</p></div>)}
      </div>
    </div></section>

    <section className="section location-section" id="lokasi"><div className="container location-grid">
      <div className="map-card"><div className="map-road road-a" /><div className="map-road road-b" /><div className="map-pin"><Icon name="pin" /><span>SIRFANI<br />KOS</span></div></div>
      <div className="location-copy"><span className="kicker">LOKASI STRATEGIS</span><h2>Dekat ke mana saja</h2><p className="address"><Icon name="pin" /> {profile.address}</p><a className="btn btn-primary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(profile.address)}`}>Buka di Google Maps <Icon name="chevron" /></a></div>
    </div></section>
  </>;
}

function Rooms({ select }: { select: (r: Room) => void }) {
  const { data } = useDemo();
  const [status, setStatus] = useState("Semua");
  const [price, setPrice] = useState("Semua");
  const [facility, setFacility] = useState("Semua");
  const [loading, setLoading] = useState(false);
  const filtered = useMemo(() => data.rooms.filter((room) => !room.archived &&
    (status === "Semua" || room.status === status) &&
    (price === "Semua" || (price === "< 1,75 jt" ? room.price < 1750000 : price === "1,75–2 jt" ? room.price >= 1750000 && room.price <= 2000000 : room.price > 2000000)) &&
    (facility === "Semua" || room.facilities.includes(facility))
  ).sort((a, b) => a.id - b.id), [data.rooms, status, price, facility]);
  const reset = () => { setStatus("Semua"); setPrice("Semua"); setFacility("Semua"); setLoading(true); setTimeout(() => setLoading(false), 550); };
  return <main className="page">
    <div className="page-title container"><span className="kicker">{data.rooms.filter((r) => !r.archived).length} KAMAR AKTIF</span><h1>Pilih kamar yang paling cocok untukmu</h1><p>Bandingkan fasilitas, harga, dan ketersediaan secara transparan.</p></div>
    <div className="container room-layout">
      <aside className="filter-card"><div className="filter-heading"><h3>Filter kamar</h3><button onClick={reset}>Atur ulang</button></div>
        <label>Status<select value={status} onChange={(e) => setStatus(e.target.value)}><option>Semua</option><option>Tersedia</option><option>Dipesan</option><option>Terisi</option><option>Perbaikan</option></select></label>
        <label>Rentang harga<select value={price} onChange={(e) => setPrice(e.target.value)}><option>Semua</option><option>&lt; 1,75 jt</option><option>1,75–2 jt</option><option>&gt; 2 jt</option></select></label>
        <label>Fasilitas<select value={facility} onChange={(e) => setFacility(e.target.value)}><option>Semua</option><option>AC</option><option>Kipas</option><option>WiFi</option><option>K. Mandi</option></select></label>
        <div className="filter-note"><Icon name="shield" /><p><strong>Data selalu diperbarui</strong><br />Ketersediaan kamar secara waktu nyata.</p></div>
      </aside>
      <section className="rooms-content"><div className="result-bar"><p><strong>{filtered.length}</strong> kamar ditemukan</p><span>Urutkan: <b>Nomor kamar</b></span></div>
        {loading ? <div className="room-grid">{Array.from({ length: 6 }).map((_, i) => <div className="skeleton-card" key={i}><div /><span /><span /><span /></div>)}</div>
          : filtered.length ? <div className="room-grid">{filtered.map((r) => <RoomCard room={r} select={select} key={r.id} />)}</div>
          : <div className="empty-state"><span><Icon name="bed" size={32} /></span><h3>Belum ada kamar yang cocok</h3><p>Coba ubah atau hapus beberapa filter untuk melihat pilihan lain.</p><Button variant="primary" onClick={reset}>Atur ulang filter</Button></div>}
      </section>
    </div>
  </main>;
}

function Detail({ room, go }: { room: Room; go: (v: View) => void }) {
  return <main className="page detail-page"><div className="container">
    <button className="back-link" onClick={() => go("rooms")}><Icon name="arrow" size={17} /> Kembali ke daftar kamar</button>
    <div className="detail-grid">
      <div className="detail-gallery"><RoomVisual variant={room.variant} large /><div className="thumbs"><RoomVisual variant={(room.variant + 1) % 4} /><RoomVisual variant={(room.variant + 2) % 4} /><RoomVisual variant={(room.variant + 3) % 4} /></div></div>
      <aside className="detail-card"><div className="detail-top"><div><span>KAMAR</span><h1>{room.id}</h1><p>Lantai {room.floor} · 3 × 4 meter</p></div><StatusBadge status={room.status} /></div>
        <div className="price-block"><span>Harga sewa</span><p><strong>{money(room.price)}</strong> / bulan</p><small>Deposit Rp500.000 · dikembalikan di akhir sewa</small></div>
        <h3>Fasilitas kamar</h3><div className="detail-facilities">{["WiFi cepat", room.facilities[0], "Kamar mandi dalam", "Meja & kursi", "Lemari pakaian", "Kasur & bantal"].map((f) => <span key={f}><i><Icon name="check" size={15} /></i>{f}</span>)}</div>
        <Button variant="cta" disabled={room.status !== "Tersedia"} onClick={() => go("booking")} className="full">{room.status === "Tersedia" ? "Ajukan Booking" : "Kamar Tidak Tersedia"}<Icon name="chevron" /></Button>
        <p className="detail-hint"><Icon name="shield" size={16} /> Tidak ada biaya sebelum booking disetujui.</p>
      </aside>
    </div>
  </div></main>;
}

function Auth({ mode, go }: { mode: "login" | "register"; go: (v: View) => void }) {
  const register = mode === "register";
  return <main className="auth-page"><div className="auth-aside"><div className="auth-quote"><span className="brand-mark">S</span><h2>Hunian yang tenang,<br />untuk hari yang lebih fokus.</h2><p>“Tinggal di Sirfani Kos rasanya aman dan nyaman. Pengelolanya sangat responsif.”</p><small>— Nadia, penghuni sejak 2023</small></div></div>
    <div className="auth-form"><button className="brand dark-brand" onClick={() => go("home")}><span className="brand-mark">S</span><span>SIRFANI <b>KOS</b></span></button><div className="auth-box"><span className="kicker">{register ? "DAFTAR AKUN BARU" : "SELAMAT DATANG KEMBALI"}</span><h1>{register ? "Mulai tinggal nyaman" : "Masuk ke akunmu"}</h1><p>{register ? "Buat akun untuk mengajukan booking kamar." : "Kelola booking dan pembayaranmu dengan mudah."}</p>
      <form onSubmit={(e) => { e.preventDefault(); go("tenant"); }}>{register && <label>Nama lengkap<input required placeholder="Masukkan nama lengkap" /></label>}<label>Nomor WhatsApp<input required placeholder="08xx xxxx xxxx" /></label>{register && <label>Email<input type="email" required placeholder="nama@email.com" /></label>}<label>Kata sandi<input type="password" required placeholder="Minimal 8 karakter" /></label><Button variant="primary" type="submit" className="full">{register ? "Daftar sekarang" : "Masuk sebagai penghuni"}</Button></form>
      {!register && <div className="owner-demo"><span>Pratinjau dasbor · perubahan hanya untuk sesi ini</span><Button variant="secondary" className="full" onClick={() => go("owner")}>Coba dasbor pemilik</Button><Button variant="secondary" className="full" onClick={() => go("tenant")}>Coba dasbor penghuni</Button></div>}
      <div className="auth-switch">{register ? "Sudah punya akun?" : "Belum punya akun?"} <button onClick={() => go(register ? "login" : "register")}>{register ? "Masuk" : "Daftar sekarang"}</button></div>
    </div></div>
  </main>;
}

function Booking({ room, go, notify }: { room: Room; go: (v: View) => void; notify: (s: string) => void }) {
  const { data, update } = useDemo();
  const [draft, setDraft] = useState<typeof bookings[number] | null>(null);
  const [success, setSuccess] = useState("");
  const [conflict, setConflict] = useState(false);
  const isAvailable = () => !room.archived && room.status === "Tersedia" && !data.bookings.some((b) => b.room === room.id && b.status === "Menunggu");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isAvailable()) return setConflict(true);
    const form = new FormData(e.currentTarget);
    setConflict(false);
    setDraft({ id: `BK-${crypto.randomUUID().slice(0, 8).toUpperCase()}`, name: field(form, "name"), room: room.id, date: dateLabel(), start: dateLabel(new Date(`${field(form, "start")}T12:00:00`)), status: "Menunggu", phone: field(form, "phone"), email: field(form, "email"), note: field(form, "note"), duration: field(form, "duration") });
  };
  if (success) return <main className="page"><div className="success-card"><span className="success-icon"><Icon name="check" size={34} /></span><StatusBadge status="Menunggu persetujuan" /><h1>Booking berhasil diajukan</h1><p>Pengajuan tersedia di dasbor pemilik dalam sesi demo ini. Tidak ada pesan yang dikirim.</p><div className="booking-code"><span>Nomor pengajuan</span><strong>{success}</strong></div><Button variant="primary" onClick={() => go("home")}>Kembali ke beranda</Button></div></main>;
  return <main className="page booking-page"><div className="container booking-wrap"><button className="back-link" onClick={() => go("detail")}><Icon name="arrow" size={17} /> Kembali ke detail kamar</button><div className="booking-grid">
    <form className="booking-form" onSubmit={submit}><span className="kicker">LANGKAH TERAKHIR</span><h1>Ajukan booking kamar</h1><p>Lengkapi data berikut. Kamu belum perlu melakukan pembayaran.</p>
      {conflict && <div className="error-alert"><strong>Kamar baru saja dipesan pengguna lain</strong><span>Silakan pilih kamar lain yang masih tersedia.</span></div>}
      <div className="form-section"><h3>Rencana sewa</h3><label>Tanggal mulai sewa<input name="start" required type="date" /></label><label>Durasi sewa<select name="duration" required defaultValue="6"><option value="3">3 bulan</option><option value="6">6 bulan</option><option value="12">12 bulan</option></select></label></div>
      <div className="form-section"><h3>Informasi kontak</h3><div className="form-two"><label>Nama lengkap<input name="name" required placeholder="Nama lengkapmu" /></label><label>Nomor WhatsApp<input name="phone" type="tel" required placeholder="08xx xxxx xxxx" /></label></div><label>Email<input name="email" required type="email" placeholder="nama@email.com" /></label></div>
      <div className="form-section"><label>Catatan (opsional)<textarea name="note" rows={4} placeholder="Ada hal yang ingin disampaikan kepada pengelola?" /></label></div>
      <label className="checkbox"><input required type="checkbox" /><span>Saya menyetujui tata tertib dan kebijakan booking Sirfani Kos.</span></label><Button variant="cta" type="submit" className="full">Kirim pengajuan booking <Icon name="chevron" /></Button>
    </form>
    <aside className="booking-summary"><h3>Ringkasan booking</h3><div className="summary-room"><RoomVisual variant={room.variant} /><div><span>KAMAR</span><strong>{room.id}</strong><small>Lantai {room.floor}</small></div></div><div className="summary-line"><span>Sewa per bulan</span><strong>{money(room.price)}</strong></div><div className="summary-line"><span>Deposit</span><strong>Rp500.000</strong></div><div className="summary-total"><span>Bayar setelah disetujui</span><strong>{money(room.price + 500000)}</strong></div><p><Icon name="shield" size={17} /> Pengajuan ini belum mengikat dan tidak memerlukan pembayaran.</p></aside>
  </div></div>
  {draft && <SimpleModal title="Kirim pengajuan booking?" copy="Pengajuan akan muncul di dasbor pemilik selama sesi demo ini." close={() => setDraft(null)} confirm={() => { if (!isAvailable()) { setDraft(null); setConflict(true); return; } update("bookings", (rows) => [draft, ...rows]); setSuccess(draft.id); setDraft(null); notify("Pengajuan booking berhasil dikirim"); }} confirmLabel="Ya, kirim pengajuan" />}
  </main>;
}

type DataState = "normal" | "loading" | "empty" | "error";

const ownerMenus = ["Ringkasan", "Kamar", "Booking", "Penyewa", "Tagihan", "Pengumuman", "Keluhan", "Profil Kos"];
const tenantMenus = ["Ringkasan Hunian", "Kamar Saya", "Tagihan", "Pengumuman", "Keluhan", "Profil"];
const roomStatuses: RoomStatus[] = ["Tersedia", "Dipesan", "Terisi", "Perbaikan"];
const dateLabel = (date = new Date()) => new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(date);
const year = new Date().getFullYear();
const lease = { start: dateLabel(new Date(year, 0, 1)), end: dateLabel(new Date(year, 11, 31)) };
const tenants = [{ name: "Nadia Putri", room: 101 }, { name: "Bagas Adi", room: 106 }, { name: "Salsa Kirana", room: 113 }, { name: "Dewi Lestari", room: 109 }, { name: "Rizky Ananda", room: 116 }];
const RetryContext = createContext(() => {});

function DataStatePicker({ value, onChange }: { value: DataState; onChange: (state: DataState) => void }) {
  return <label className="state-picker">Tampilan data
    <select value={value} onChange={(e) => onChange(e.target.value as DataState)}>
      <option value="normal">Data aktif</option><option value="loading">Memuat</option><option value="empty">Data kosong</option><option value="error">Terjadi kesalahan</option>
    </select>
  </label>;
}

function DataStateView({ state, children, label = "data" }: { state: DataState; children?: ReactNode; label?: string }) {
  const retry = useContext(RetryContext);
  if (state === "loading") return <div role="status" className="dashboard-skeleton"><span className="sr-only">Memuat {label}…</span>{Array.from({ length: 5 }).map((_, i) => <div aria-hidden="true" key={i}><span /><span /><span /></div>)}</div>;
  if (state === "empty") return <div className="dash-empty"><span><Icon name="bed" size={28} /></span><h3>Belum ada {label}</h3><p>Data yang tersedia akan muncul di area ini.</p></div>;
  if (state === "error") return <div className="dash-error" role="alert"><span>!</span><div><h3>Data tidak dapat dimuat</h3><p>Ini simulasi kesalahan pada data demo.</p></div><Button variant="secondary" onClick={retry}>Coba lagi</Button></div>;
  return <>{children}</>;
}

function DashboardShell({ role, active, setActive, go, children }: {
  role: "owner" | "tenant"; active: string; setActive: (menu: string) => void; go: (view: View) => void; children: ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const closeMenu = () => { setMobileOpen(false); menuButton.current?.focus(); };
  useEffect(() => { if (mobileOpen) closeButton.current?.focus(); }, [mobileOpen]);
  const menus = role === "owner" ? ownerMenus : tenantMenus;
  const title = role === "owner" ? "Dasbor Pemilik" : "Dasbor Penghuni";
  const { data } = useDemo();
  return <div className="dashboard-shell" onKeyDown={(e) => { if (mobileOpen && e.key === "Escape") closeMenu(); }}>
    {mobileOpen && <button className="sidebar-scrim" tabIndex={-1} onClick={closeMenu} aria-label="Tutup menu" />}
    <aside id="dashboard-sidebar" className={`dashboard-sidebar ${mobileOpen ? "mobile-open" : "max-[900px]:invisible"}`}>
      <div className="dash-brand"><span className="brand-mark">S</span><div>SIRFANI <b>KOS</b><small>{title}</small></div><button ref={closeButton} aria-label="Tutup menu dasbor" className="min-h-11 min-w-11" onClick={closeMenu}><Icon name="close" /></button></div>
      <nav aria-label={title}>{menus.map((menu, index) => <button key={menu} aria-current={active === menu ? "page" : undefined} className={`${active === menu ? "active" : ""} !text-sm focus-visible:!outline-yellow-300`} onClick={() => { setActive(menu); if (mobileOpen) closeMenu(); }}>
        <Icon name={["bed", "bed", "calendar", "users", "check", "menu", "shield", "pin"][index] || "user"} size={19} /><span>{menu}</span>
      </button>)}</nav>
      <div className="sidebar-user"><span>{role === "owner" ? "AS" : data.tenant.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}</span><div><strong className="!text-sm">{role === "owner" ? "Ahmad Sirfani" : data.tenant.name}</strong><small className="!text-sm">{role === "owner" ? "Pemilik kos" : "Kamar 101"}</small></div></div>
    </aside>
    <div className="dashboard-main">
      <header className="dashboard-topbar"><button ref={menuButton} className="dash-menu-button min-h-11 min-w-11" aria-label="Buka menu dasbor" aria-expanded={mobileOpen} aria-controls="dashboard-sidebar" onClick={() => setMobileOpen(true)}><Icon name="menu" /></button><div><span className="!text-sm">{dateLabel()}</span></div><div className="topbar-actions"><button className="!min-h-11 !text-sm" onClick={() => go("login")}>Ganti dasbor</button><button className="!min-h-11 !text-sm" onClick={() => go("home")}>Keluar</button></div></header>
      <main className="dashboard-content [overflow-wrap:anywhere] [&_p]:!text-sm [&_small]:!text-sm [&_label]:!text-sm [&_input]:!min-h-11 [&_input]:!text-sm [&_input[type=checkbox]]:!min-h-0 [&_select]:!min-h-11 [&_select]:!text-sm [&_textarea]:!text-sm [&_td]:!text-sm [&_th]:!text-sm [&_dt]:!text-sm [&_dd]:!text-sm [&_.badge]:!text-xs [&_.table-actions_button]:min-h-11 [&_.table-actions_button]:!text-sm [&_.action-link]:min-h-11 [&_.action-link]:!text-sm [&_.filter-tabs_button]:min-h-11 [&_.filter-tabs_button]:!text-sm [&_.panel-title_h2]:!text-base [&_.dash-panel_label]:!text-sm [&_.history-card_h3]:!text-sm [&_.complaint-list_strong]:!text-sm [&_.master-detail]:max-lg:grid-cols-1 [&_.tenant-cards]:max-[1100px]:grid-cols-2 [&_.tenant-cards]:max-sm:grid-cols-1">{children}</main>
    </div>
  </div>;
}

function DashHeading({ title, copy, state, setState, action }: {
  title: string; copy: string; state: DataState; setState: (state: DataState) => void; action?: ReactNode;
}) {
  return <div className="dash-heading"><div><span className="kicker">SIRFANI KOS · DEMO SESI</span><h1 className="!mt-2 !text-[clamp(1.5rem,3vw,2.125rem)] !font-bold">{title}</h1><p>{copy}</p></div><div className="dash-heading-actions flex-wrap">{action}<DataStatePicker value={state} onChange={setState} /></div></div>;
}

const billDate = (offset: number, day: number) => { const today = new Date(); return new Date(today.getFullYear(), today.getMonth() + offset, today.getDate() + day); };
const bookings: { id: string; name: string; room: number; date: string; start: string; status: string; phone?: string; email?: string; note?: string; duration?: string }[] = [
  { id: "BK-0182", name: "Rafi Pratama", room: 105, date: dateLabel(billDate(0, -2)), start: dateLabel(billDate(0, 6)), status: "Menunggu" },
  { id: "BK-0181", name: "Dinda Ayu", room: 111, date: dateLabel(billDate(0, -3)), start: dateLabel(billDate(0, 4)), status: "Disetujui" },
  { id: "BK-0179", name: "Farhan Akbar", room: 102, date: dateLabel(billDate(0, -5)), start: dateLabel(billDate(0, 7)), status: "Ditolak" },
];
const periodLabel = (date: Date) => date.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
const bills = [
  { id: "INV-101-A", tenant: "Nadia Putri", room: 101, period: periodLabel(billDate(0, 0)), amount: rooms[0].price, due: dateLabel(billDate(0, 7)), status: "Belum dibayar", payment: "" },
  { id: "INV-101-B", tenant: "Nadia Putri", room: 101, period: periodLabel(billDate(-1, 0)), amount: rooms[0].price, due: dateLabel(billDate(-1, 7)), status: "Lunas", payment: "" },
  { id: "INV-106", tenant: "Bagas Adi", room: 106, period: periodLabel(billDate(0, 0)), amount: rooms[5].price, due: dateLabel(billDate(0, 8)), status: "Belum dibayar", payment: "" },
  { id: "INV-113", tenant: "Salsa Kirana", room: 113, period: periodLabel(billDate(-1, 0)), amount: rooms[12].price, due: dateLabel(billDate(0, -4)), status: "Terlambat", payment: "" },
];

const sharedFacilities = ["WiFi cepat", "Dapur bersama", "CCTV", "Laundry", "Parkir motor", "Area jemur"];
const initialProfile = { name: "Sirfani Kos", phone: "0812 3456 7890", address: "Jl. Kaliurang KM 5, Sleman, Yogyakarta 55281", description: "Hunian nyaman, aman, dan terasa seperti rumah di pusat Yogyakarta.", photo: "/assets/sirfani-kos.png", facilities: sharedFacilities };
const initialTenant = { name: "Nadia Putri", phone: "0812 9876 5432", email: "nadia@email.com", emergency: "Budi Putra · 0813 1111 2222" };
const announcements = [
  { id: "wifi", title: "Pemeliharaan jaringan WiFi", date: "25 Agu 2025", body: "Jaringan WiFi akan menjalani pemeliharaan pada Rabu pukul 01.00–03.00 WIB.", archived: false, response: "" },
  { id: "kerja", title: "Jadwal kerja bakti bulanan", date: "20 Agu 2025", body: "Kerja bakti area bersama akan dilaksanakan hari Minggu pukul 08.00 WIB.", archived: false, response: "" },
  { id: "sewa", title: "Pengingat pembayaran sewa", date: "5 Agu 2025", body: "Mohon melakukan pembayaran sewa sesuai tanggal jatuh tempo di dasbor masing-masing.", archived: false, response: "" },
];

const initialComplaints = [
  { id: "air", room: 106, date: "25 Agu 2025", title: "Air kamar mandi kurang deras", status: "Diproses", description: "Aliran air lebih kecil dari biasanya.", response: "Teknisi akan memeriksa pompa air." },
  { id: "lampu", room: 113, date: "24 Agu 2025", title: "Lampu koridor lantai 2 mati", status: "Dikirim", description: "Lampu di dekat tangga lantai dua tidak menyala.", response: "" },
  { id: "ac", room: 101, date: "18 Agu 2025", title: "AC kurang dingin", status: "Selesai", description: "AC tidak mendinginkan kamar.", response: "AC sudah dibersihkan dan kembali dingin." },
];

const initialData = {
  rooms: rooms.map((r) => ({ ...r, status: (tenants.some((t) => t.room === r.id) ? "Terisi" : r.id === 111 ? "Dipesan" : r.status === "Terisi" ? "Tersedia" : r.status) as RoomStatus })),
  bookings, bills, announcements, complaints: initialComplaints, profile: initialProfile, tenant: initialTenant,
};
type DemoData = typeof initialData;
type UpdateData = <K extends keyof DemoData>(key: K, update: (current: DemoData[K]) => DemoData[K]) => void;
const DemoContext = createContext<{ data: DemoData; update: UpdateData }>({ data: initialData, update: () => {} });
const useDemo = () => useContext(DemoContext);
const field = (form: FormData, name: string) => String(form.get(name) ?? "").trim();
const tenantName = (data: DemoData, room: number) => room === 101 ? data.tenant.name : tenants.find((t) => t.room === room)?.name ?? "Penghuni";

function StatCard({ label, value, tone, icon }: { label: string; value: number; tone: string; icon: string }) {
  return <div className="stat-card"><span className={`stat-icon ${tone}`}><Icon name={icon} /></span><div><strong>{value}</strong><p>{label}</p></div></div>;
}

function OwnerOverview({ state, setState, setActive }: { state: DataState; setState: (s: DataState) => void; setActive: (s: string) => void }) {
  const { data } = useDemo();
  const activeRooms = data.rooms.filter((r) => !r.archived);
  const roomCount = (status: RoomStatus) => activeRooms.filter((r) => r.status === status).length;
  const pending = data.bookings.filter((b) => b.status === "Menunggu");
  const overdue = data.bills.filter((b) => b.status === "Terlambat").length;
  const activeComplaints = data.complaints.filter((c) => c.status !== "Selesai").length;
  const stats = [
    ["Total kamar", activeRooms.length, "blue", "bed"], ["Tersedia", roomCount("Tersedia"), "green", "check"], ["Dipesan", roomCount("Dipesan"), "orange", "calendar"], ["Terisi", roomCount("Terisi"), "slate", "users"],
    ["Perbaikan", roomCount("Perbaikan"), "purple", "air"], ["Booking menunggu", pending.length, "orange", "calendar"], ["Tagihan terlambat", overdue, "red", "check"], ["Keluhan aktif", activeComplaints, "purple", "shield"],
  ] as const;
  return <><DashHeading title="Ringkasan Kos" copy="Pantau ketersediaan, booking, tagihan, dan keluhan dalam satu tempat." state={state} setState={setState} />
    <DataStateView state={state} label="ringkasan">
      <div className="stat-grid">{stats.map(([label, value, tone, icon]) => <StatCard key={label} label={label} value={value} tone={tone} icon={icon} />)}</div>
      <section className="dash-panel room-board"><div className="panel-title"><div><h2>Papan Status Kamar</h2><p>{activeRooms.length} dari 20 kamar aktif</p></div><button className="min-h-11 !text-sm" onClick={() => setActive("Kamar")}>Kelola kamar <Icon name="chevron" size={15} /></button></div>
        <div className="status-board !grid-cols-[repeat(auto-fit,minmax(82px,1fr))] [&_.badge]:!text-xs">{activeRooms.map((room) => <button aria-label={`Kelola kamar ${room.id}, ${room.status}`} onClick={() => setActive(`Kamar:${room.id}`)} key={room.id}><span className={`room-status-line status-${room.status.toLowerCase()}`} /><strong>{room.id}</strong><StatusBadge status={room.status} /></button>)}</div>
      </section>
      <div className="overview-bottom"><section className="dash-panel"><div className="panel-title"><div><h2>Booking terbaru</h2><p>Pengajuan yang perlu ditinjau</p></div></div>{pending.length ? pending.slice(0, 2).map((b) => <div className="mini-list" key={b.id}><span className="avatar">{b.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</span><div><strong className="!text-sm">{b.name}</strong><small className="!text-sm">Kamar {b.room} · {b.date}</small></div><StatusBadge status="Menunggu" /></div>) : <p className="mt-4 text-sm">Tidak ada booking menunggu.</p>}</section>
        <section className="dash-panel"><div className="panel-title"><div><h2>Perlu perhatian</h2><p>Tindak lanjut hari ini</p></div></div><div className="attention"><span className="red"><b className="!text-sm">{overdue} tagihan terlambat</b></span><span className="purple"><b className="!text-sm">{activeComplaints} keluhan aktif</b></span></div></section>
      </div>
    </DataStateView>
  </>;
}

function RoomsManagement({ state, setState, notify, query = "" }: { state: DataState; setState: (s: DataState) => void; notify: (s: string) => void; query?: string }) {
  const { data, update } = useDemo();
  const [search, setSearch] = useState(query);
  const [edit, setEdit] = useState<Room | "new" | null>(null);
  const [archive, setArchive] = useState<Room | null>(null);
  const [error, setError] = useState("");
  const activeCount = data.rooms.filter((r) => !r.archived).length;
  const shown = data.rooms.filter((r) => String(r.id).includes(search.trim())).sort((a, b) => a.id - b.id);
  const updateRoom = (id: number, patch: Partial<Room>) => update("rooms", (rows) => rows.map((r) => r.id === id ? { ...r, ...patch } : r));
  const draft = edit === "new" ? null : edit;
  return <><DashHeading title="Kelola Kamar" copy={`${activeCount} dari 20 slot aktif. Arsipkan kamar sebelum menambah pengganti jika kapasitas penuh.`} state={state} setState={setState} action={<Button variant="cta" onClick={() => { setError(""); setEdit("new"); }}>+ Tambah kamar</Button>} />
    <DataStateView state={state} label="kamar"><div className="dash-panel table-panel"><div className="table-toolbar"><strong className="!text-sm">{shown.length} kamar</strong><input className="!min-h-11 !text-sm" aria-label="Cari nomor kamar" placeholder="Cari nomor kamar…" value={search} onChange={(e) => setSearch(e.target.value)} /></div>{shown.length ? <div className="data-table-wrap"><table className="data-table"><thead><tr><th>Kamar</th><th>Lantai</th><th>Harga / bulan</th><th>Fasilitas</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{shown.map((r) => <tr key={r.id}><td><b>{r.id}</b></td><td>Lantai {r.floor}</td><td>{money(r.price)}</td><td>{r.facilities.join(", ")}</td><td><StatusBadge status={r.archived ? "Diarsipkan" : r.status} /></td><td><div className="table-actions">{!r.archived ? <><button onClick={() => { setError(""); setEdit(r); }}>Edit</button><select aria-label={`Ubah status kamar ${r.id}`} value={r.status} onChange={(e) => updateRoom(r.id, { status: e.target.value as RoomStatus })}>{roomStatuses.map((s) => <option key={s}>{s}</option>)}</select><button className="danger-link" onClick={() => setArchive(r)}>Arsipkan</button></> : <button disabled={activeCount >= 20} className="disabled:!text-slate-500" onClick={() => updateRoom(r.id, { archived: false })}>Aktifkan kembali</button>}</div></td></tr>)}</tbody></table></div> : <DataStateView state="empty" label="kamar yang cocok" />}</div></DataStateView>
    {edit && <SimpleModal title={draft ? `Edit kamar ${draft.id}` : "Tambah kamar baru"} copy="Atur informasi dasar kamar." close={() => setEdit(null)} confirm={(form) => {
      const id = draft?.id ?? Number(field(form, "id"));
      if (!draft && activeCount >= 20) return setError("Kapasitas 20 kamar penuh. Arsipkan satu kamar untuk melanjutkan.");
      if (!draft && data.rooms.some((r) => r.id === id)) return setError("Nomor kamar sudah digunakan.");
      const room = { id, floor: Number(field(form, "floor")), price: Number(field(form, "price")), status: field(form, "status") as RoomStatus, facilities: field(form, "facilities").split(",").map((f) => f.trim()).filter(Boolean), variant: draft?.variant ?? id % 4 };
      if (draft) updateRoom(id, room); else update("rooms", (rows) => [...rows, room]);
      setEdit(null); setSearch(""); notify("Informasi kamar disimpan");
    }}><div className="modal-form">{!draft && <label>Nomor kamar<input name="id" type="number" min="1" required /></label>}<label>Lantai<input name="floor" type="number" min="1" defaultValue={draft?.floor ?? 1} required /></label><label>Harga per bulan (Rp)<input name="price" type="number" min="1" defaultValue={draft?.price} required /></label><label>Fasilitas (pisahkan dengan koma)<input name="facilities" defaultValue={draft?.facilities.join(", ") ?? "WiFi, K. Mandi"} /></label><label>Status<select name="status" defaultValue={draft?.status}>{roomStatuses.map((s) => <option key={s}>{s}</option>)}</select></label>{error && <p role="alert" className="!text-red-700">{error}</p>}</div></SimpleModal>}
    {archive && <SimpleModal title={`Arsipkan kamar ${archive.id}?`} copy="Kamar akan disembunyikan dari daftar publik dan tidak lagi dihitung sebagai kamar aktif." close={() => setArchive(null)} confirm={() => { updateRoom(archive.id, { archived: true }); setArchive(null); notify("Kamar diarsipkan"); }} confirmLabel="Arsipkan" />}
  </>;
}

function SimpleModal({ title, copy, close, confirm, children, confirmLabel = "Simpan" }: { title: string; copy: string; close: () => void; confirm: (form: FormData) => void; children?: ReactNode; confirmLabel?: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const dialog = ref.current; dialog?.showModal(); return () => dialog?.close(); }, []);
  return <dialog ref={ref} aria-label={title} className="modal left-modal m-auto max-h-[90dvh] w-[calc(100%-32px)] overflow-auto backdrop:bg-slate-950/65 [&_p]:!text-sm" onCancel={(e) => { e.preventDefault(); close(); }}><form onSubmit={(e) => { e.preventDefault(); confirm(new FormData(e.currentTarget)); }}><button type="button" aria-label="Tutup dialog" className="modal-close grid size-11 place-items-center" onClick={close}><Icon name="close" /></button><h2 className="pr-10 text-xl font-bold">{title}</h2><p>{copy}</p>{children}<div className="modal-actions"><Button variant="secondary" onClick={close}>Batal</Button><Button variant="cta" type="submit">{confirmLabel}</Button></div></form></dialog>;
}

function BookingManagement({ state, setState, notify }: { state: DataState; setState: (s: DataState) => void; notify: (s: string) => void }) {
  const { data, update } = useDemo();
  const [filter, setFilter] = useState("Semua");
  const [selectedId, setSelectedId] = useState("");
  const [decision, setDecision] = useState<"Setujui" | "Tolak" | null>(null);
  const shown = data.bookings.filter((b) => filter === "Semua" || b.status === filter);
  const selectedBooking = shown.find((b) => b.id === selectedId) ?? shown[0];
  const canApprove = data.rooms.some((r) => r.id === selectedBooking?.room && !r.archived && r.status === "Tersedia");
  return <><DashHeading title="Booking" copy="Tinjau dan kelola seluruh pengajuan sewa kamar." state={state} setState={setState} />
    <DataStateView state={state} label="booking"><div className="master-detail"><section className="dash-panel table-panel"><FilterTabs options={["Semua", "Menunggu", "Disetujui", "Ditolak"]} filter={filter} setFilter={setFilter} />{shown.length ? <div className="data-table-wrap"><table className="data-table clickable"><thead><tr><th>Pemohon</th><th>Kamar</th><th>Diajukan</th><th>Status</th></tr></thead><tbody>{shown.map((b) => <tr className={selectedBooking?.id === b.id ? "selected" : ""} key={b.id}><td><button className="min-h-11 text-left font-semibold text-blue-700" onClick={() => setSelectedId(b.id)}>{b.name}<small className="block text-sm text-slate-600">{b.id}</small></button></td><td>{b.room}</td><td>{b.date}</td><td><StatusBadge status={b.status as "Menunggu" | "Disetujui" | "Ditolak"} /></td></tr>)}</tbody></table></div> : <DataStateView state="empty" label="booking dengan status tersebut" />}</section>
      {selectedBooking && <aside className="dash-panel detail-panel"><span className="kicker">DETAIL PENGAJUAN</span><h2>{selectedBooking.name}</h2><StatusBadge status={selectedBooking.status as "Menunggu" | "Disetujui" | "Ditolak"} /><dl>{[["Nomor booking", selectedBooking.id], ["Kamar", selectedBooking.room], ["Mulai sewa", selectedBooking.start], ["Durasi", selectedBooking.duration && `${selectedBooking.duration} bulan`], ["WhatsApp", selectedBooking.phone], ["Email", selectedBooking.email], ["Catatan", selectedBooking.note]].filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>{selectedBooking.status === "Menunggu" && <><div className="decision-actions"><Button variant="danger" onClick={() => setDecision("Tolak")}>Tolak</Button><Button disabled={!canApprove} onClick={() => setDecision("Setujui")}>Setujui</Button></div>{!canApprove && <p className="mt-3 text-sm">Kamar tidak tersedia untuk disetujui.</p>}</>}</aside>}</div></DataStateView>
    {decision && selectedBooking && <SimpleModal title={`${decision} booking ini?`} copy={decision === "Setujui" ? "Status booking menjadi Disetujui dan kamar menjadi Dipesan." : "Status booking menjadi Ditolak. Status kamar tidak berubah."} close={() => setDecision(null)} confirm={() => {
      update("bookings", (rows) => rows.map((b) => b.id === selectedBooking.id ? { ...b, status: decision === "Setujui" ? "Disetujui" : "Ditolak" } : b));
      if (decision === "Setujui") update("rooms", (rows) => rows.map((r) => r.id === selectedBooking.room ? { ...r, status: "Dipesan" } : r));
      notify("Keputusan booking disimpan"); setDecision(null);
    }} confirmLabel={`Ya, ${decision.toLowerCase()}`} />}
  </>;
}

function TenantList({ state, setState }: { state: DataState; setState: (s: DataState) => void }) {
  const { data } = useDemo();
  return <><DashHeading title="Penyewa" copy="Daftar penghuni aktif dan masa sewanya." state={state} setState={setState} />
    <DataStateView state={state} label="penyewa"><div className="tenant-cards">{tenants.map(({ room }) => { const name = tenantName(data, room); return <article className="tenant-card" key={room}><span className="avatar large">{name.split(" ").map((n) => n[0]).slice(0, 2).join("")}</span><div><h3>{name}</h3><p>Kamar {room}</p></div><StatusBadge status="Aktif" /><dl><div><dt>Mulai sewa</dt><dd>{lease.start}</dd></div><div><dt>Berakhir</dt><dd>{lease.end}</dd></div></dl></article>; })}</div></DataStateView>
  </>;
}

function FilterTabs({ options, filter, setFilter }: { options: string[]; filter: string; setFilter: (filter: string) => void }) {
  return <div className="filter-tabs" role="group" aria-label="Filter status">{options.map((option) => <button key={option} aria-pressed={filter === option} className={filter === option ? "active" : ""} onClick={() => setFilter(option)}>{option}</button>)}</div>;
}

function BillingManagement({ state, setState, notify }: { state: DataState; setState: (s: DataState) => void; notify: (s: string) => void }) {
  const { data, update } = useDemo();
  const [filter, setFilter] = useState("Semua");
  const [pay, setPay] = useState<typeof bills[number] | null>(null);
  return <><DashHeading title="Tagihan" copy="Pantau tagihan sewa dan catat pembayaran penghuni." state={state} setState={setState} />
    <DataStateView state={state} label="tagihan"><div className="dash-panel table-panel"><FilterTabs options={["Semua", "Lunas", "Belum dibayar", "Terlambat"]} filter={filter} setFilter={setFilter} /><BillTable rows={data.bills.filter((b) => filter === "Semua" || b.status === filter)} pay={setPay} /></div></DataStateView>
    {pay && <SimpleModal title="Catat pembayaran" copy={`${tenantName(data, pay.room)} · ${pay.period} · ${money(pay.amount)}`} close={() => setPay(null)} confirm={(form) => {
      const payment = `${field(form, "method")} · ${dateLabel(new Date(`${field(form, "date")}T12:00:00`))}`;
      update("bills", (rows) => rows.map((b) => b.id === pay.id ? { ...b, status: "Lunas", payment } : b)); setPay(null); notify("Pembayaran berhasil dicatat");
    }} confirmLabel="Simpan pembayaran"><div className="modal-form"><label>Jumlah diterima<input readOnly value={money(pay.amount)} /></label><label>Tanggal pembayaran<input type="date" name="date" required /></label><label>Metode<select name="method"><option>Transfer bank</option><option>Tunai</option><option>QRIS</option></select></label></div></SimpleModal>}
  </>;
}

function BillTable({ rows, pay }: { rows: typeof bills; pay?: (bill: typeof bills[number]) => void }) {
  const { data } = useDemo();
  if (!rows.length) return <DataStateView state="empty" label="tagihan dengan status tersebut" />;
  return <div className="data-table-wrap"><table className="data-table"><thead><tr>{pay && <th>Penyewa</th>}<th>Periode</th><th>Jumlah</th><th>Jatuh tempo</th><th>Status</th><th>{pay ? "Aksi" : "Pembayaran"}</th></tr></thead><tbody>{rows.map((b) => <tr key={b.id}>{pay && <td>{tenantName(data, b.room)}<small>Kamar {b.room}</small></td>}<td><b>{b.period}</b><small>{b.id}</small></td><td>{money(b.amount)}</td><td>{b.due}</td><td><StatusBadge status={b.status as "Lunas" | "Belum dibayar" | "Terlambat"} /></td><td>{b.status !== "Lunas" && pay ? <button className="action-link" onClick={() => pay(b)}>Catat pembayaran</button> : b.payment || "—"}</td></tr>)}</tbody></table></div>;
}

function AnnouncementManagement({ state, setState, notify }: { state: DataState; setState: (s: DataState) => void; notify: (s: string) => void }) {
  const { data, update } = useDemo();
  const [edit, setEdit] = useState<typeof announcements[number] | "new" | null>(null);
  const draft = edit === "new" ? null : edit;
  return <><DashHeading title="Pengumuman" copy="Sampaikan informasi penting kepada seluruh penghuni." state={state} setState={setState} action={<Button variant="cta" onClick={() => setEdit("new")}>+ Buat pengumuman</Button>} />
    <DataStateView state={state} label="pengumuman"><div className="announcement-list">{data.announcements.map((item) => <article className="dash-panel announcement" key={item.id}><div><StatusBadge status={item.archived ? "Diarsipkan" : "Aktif"} /><h3>{item.title}</h3><p>{item.body}</p><small>{item.date}</small>{item.response && <p className="mt-3">Tanggapan: {item.response}</p>}</div><div className="announcement-actions"><Button variant="secondary" onClick={() => setEdit(item)}>Detail & edit</Button></div></article>)}</div></DataStateView>
    {edit && <SimpleModal title={draft ? "Detail pengumuman" : "Buat pengumuman"} copy="Hanya pengumuman aktif yang terlihat oleh penghuni." close={() => setEdit(null)} confirm={(form) => {
      const item = { id: draft?.id ?? crypto.randomUUID(), title: field(form, "title"), body: field(form, "body"), date: draft?.date ?? dateLabel(), archived: field(form, "status") === "Diarsipkan", response: field(form, "response") };
      if (!item.title || !item.body) return;
      update("announcements", (rows) => draft ? rows.map((a) => a.id === draft.id ? item : a) : [item, ...rows]);
      setEdit(null); notify("Pengumuman disimpan");
    }}><div className="modal-form"><label>Judul<input name="title" required defaultValue={draft?.title} /></label><label>Isi pengumuman<textarea name="body" rows={4} required defaultValue={draft?.body} /></label><label>Status<select name="status" defaultValue={draft?.archived ? "Diarsipkan" : "Aktif"}><option>Aktif</option><option>Diarsipkan</option></select></label><label>Tanggapan atau catatan tambahan<textarea name="response" rows={3} defaultValue={draft?.response} /></label></div></SimpleModal>}
  </>;
}

function ComplaintManagement({ state, setState, notify }: { state: DataState; setState: (s: DataState) => void; notify: (s: string) => void }) {
  const { data, update } = useDemo();
  const [selectedId, setSelectedId] = useState("");
  const selected = data.complaints.find((c) => c.id === selectedId) ?? data.complaints[0];
  return <><DashHeading title="Keluhan" copy="Tanggapi laporan penghuni dengan cepat dan transparan." state={state} setState={setState} />
    <DataStateView state={state} label="keluhan"><div className="master-detail complaint-master"><section className="dash-panel complaint-list">{data.complaints.map((c) => <button aria-pressed={c.id === selected.id} className={c.id === selected.id ? "selected" : ""} onClick={() => setSelectedId(c.id)} key={c.id}><div><strong>{c.title}</strong><small>{tenantName(data, c.room)} · Kamar {c.room}<br />{c.date}</small></div><StatusBadge status={c.status as "Dikirim" | "Diproses" | "Selesai"} /></button>)}</section>
      <form key={selected.id} className="dash-panel complaint-detail" onSubmit={(e) => { e.preventDefault(); const form = new FormData(e.currentTarget); update("complaints", (rows) => rows.map((c) => c.id === selected.id ? { ...c, status: field(form, "status"), response: field(form, "response") } : c)); notify("Perubahan keluhan disimpan"); }}><div className="panel-title"><div><span className="kicker">DETAIL KELUHAN</span><h2>{selected.title}</h2></div><StatusBadge status={selected.status as "Dikirim" | "Diproses" | "Selesai"} /></div><p>{selected.description}</p><label>Ubah status<select name="status" defaultValue={selected.status}><option>Dikirim</option><option>Diproses</option><option>Selesai</option></select></label><label>Tanggapan untuk penghuni<textarea name="response" rows={5} defaultValue={selected.response} placeholder="Tulis perkembangan penanganan…" /></label><Button type="submit">Simpan tanggapan</Button></form></div></DataStateView>
  </>;
}

function ProfileKos({ state, setState, notify }: { state: DataState; setState: (s: DataState) => void; notify: (s: string) => void }) {
  const { data: { profile }, update } = useDemo();
  const [photo, setPhoto] = useState(profile.photo);
  const [photoError, setPhotoError] = useState("");
  return <><DashHeading title="Profil Kos" copy="Perbarui informasi yang tampil di halaman publik." state={state} setState={setState} />
    <DataStateView state={state} label="profil kos"><form className="profile-layout" onSubmit={(e) => {
      e.preventDefault(); const form = new FormData(e.currentTarget);
      update("profile", () => ({ name: field(form, "name"), phone: field(form, "phone"), address: field(form, "address"), description: field(form, "description"), photo, facilities: form.getAll("facilities").map(String) }));
      notify("Profil kos diperbarui untuk sesi ini");
    }}><section className="dash-panel profile-form"><h2>Informasi kos</h2><div className="form-two"><label>Nama kos<input name="name" defaultValue={profile.name} required /></label><label>Nomor WhatsApp<input name="phone" type="tel" defaultValue={profile.phone} required /></label></div><label>Alamat<textarea name="address" rows={3} defaultValue={profile.address} required /></label><label>Deskripsi<textarea name="description" rows={4} defaultValue={profile.description} required /></label></section>
      <section className="dash-panel photo-form"><h2>Foto properti</h2><PropertyPhoto src={photo} alt={profile.name} /><label>Ganti foto utama<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => {
        const file = e.target.files?.[0]; if (!file) return;
        if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 5_000_000) { setPhotoError("Gunakan foto JPG, PNG, atau WebP maksimal 5 MB."); return; }
        const reader = new FileReader(); reader.onload = () => { setPhoto(String(reader.result)); setPhotoError(""); }; reader.onerror = () => setPhotoError("Foto tidak dapat dibaca."); reader.readAsDataURL(file);
      }} /></label>{photoError && <p role="alert" className="text-sm text-red-700">{photoError}</p>}<h2>Fasilitas bersama</h2><div className="check-grid gap-2">{sharedFacilities.map((f) => <label className="checkbox min-h-11 items-center" key={f}><input type="checkbox" name="facilities" value={f} defaultChecked={profile.facilities.includes(f)} /><span>{f}</span></label>)}</div></section><div><Button type="submit">Simpan perubahan</Button></div></form></DataStateView>
  </>;
}

function OwnerDashboard({ go, notify }: { go: (v: View) => void; notify: (s: string) => void }) {
  const [menu, setActive] = useState("Ringkasan");
  const [active, query] = menu.split(":");
  const [state, setState] = useState<DataState>("normal");
  let content: ReactNode;
  if (active === "Ringkasan") content = <OwnerOverview state={state} setState={setState} setActive={setActive} />;
  else if (active === "Kamar") content = <RoomsManagement key={menu} query={query} state={state} setState={setState} notify={notify} />;
  else if (active === "Booking") content = <BookingManagement state={state} setState={setState} notify={notify} />;
  else if (active === "Penyewa") content = <TenantList state={state} setState={setState} />;
  else if (active === "Tagihan") content = <BillingManagement state={state} setState={setState} notify={notify} />;
  else if (active === "Pengumuman") content = <AnnouncementManagement state={state} setState={setState} notify={notify} />;
  else if (active === "Keluhan") content = <ComplaintManagement state={state} setState={setState} notify={notify} />;
  else content = <ProfileKos state={state} setState={setState} notify={notify} />;
  return <RetryContext.Provider value={() => setState("normal")}><DashboardShell role="owner" active={active} setActive={(menu) => { setActive(menu); setState("normal"); }} go={go}>{content}</DashboardShell></RetryContext.Provider>;
}

function TenantOverview({ state, setState, setActive }: { state: DataState; setState: (s: DataState) => void; setActive: (s: string) => void }) {
  const { data } = useDemo();
  const room = data.rooms.find((r) => r.id === 101)!;
  const bill = data.bills.find((b) => b.room === 101 && b.status !== "Lunas");
  const news = data.announcements.find((a) => !a.archived);
  return <><DashHeading title={`Halo, ${data.tenant.name.split(" ")[0]}`} copy={`Semoga harimu menyenangkan di ${data.profile.name}.`} state={state} setState={setState} />
    <DataStateView state={state} label="ringkasan hunian"><div className="tenant-overview">
      <section className="dash-panel my-room-hero"><div><span className="kicker">KAMAR SAYA</span><h2>Kamar {room.id}</h2><p>Lantai {room.floor} · {room.facilities.join(" · ")}</p><button onClick={() => setActive("Kamar Saya")}>Lihat detail kamar <Icon name="chevron" size={15} /></button></div><RoomVisual variant={room.variant} /></section>
      <section className="dash-panel active-bill"><div className="panel-title"><div><span className="kicker">TAGIHAN AKTIF</span><h2>{bill?.period ?? "Tidak ada tagihan aktif"}</h2></div>{bill && <StatusBadge status={bill.status as "Belum dibayar" | "Terlambat"} />}</div>{bill && <><strong>{money(bill.amount)}</strong><p>Jatuh tempo {bill.due}</p></>}<Button variant="cta" className="mt-3" onClick={() => setActive("Tagihan")}>Lihat tagihan</Button></section>
      <section className="dash-panel latest-news"><div className="panel-title"><div><span className="kicker">PENGUMUMAN TERBARU</span><h2>{news?.title ?? "Belum ada pengumuman"}</h2></div></div>{news && <><p>{news.body}</p><small>{news.date}</small></>}<button onClick={() => setActive("Pengumuman")}>Baca semua pengumuman <Icon name="chevron" size={15} /></button></section>
    </div></DataStateView>
  </>;
}

function MyRoom({ state, setState }: { state: DataState; setState: (s: DataState) => void }) {
  const { data } = useDemo();
  const room = data.rooms.find((r) => r.id === 101)!;
  return <><DashHeading title="Kamar Saya" copy="Informasi kamar dan masa sewa aktifmu." state={state} setState={setState} />
    <DataStateView state={state} label="kamar"><div className="profile-layout"><section className="dash-panel my-room-detail"><RoomVisual variant={room.variant} /><div><span className="kicker">KAMAR {room.id} · LANTAI {room.floor}</span><h2>Fasilitas kamar</h2><div className="detail-facilities">{room.facilities.map((f) => <span key={f}><i><Icon name="check" size={15} /></i>{f}</span>)}</div></div></section><section className="dash-panel lease-card"><h2>Masa sewa</h2><dl><div><dt>Mulai sewa</dt><dd>{lease.start}</dd></div><div><dt>Berakhir</dt><dd>{lease.end}</dd></div><div><dt>Harga sewa</dt><dd>{money(room.price)} / bulan</dd></div><div><dt>Deposit</dt><dd>Rp500.000</dd></div></dl><StatusBadge status="Aktif" /></section></div></DataStateView>
  </>;
}

function TenantBilling({ state, setState }: { state: DataState; setState: (s: DataState) => void }) {
  const { data } = useDemo();
  return <><DashHeading title="Tagihan Saya" copy="Lihat status dan riwayat pembayaran sewa." state={state} setState={setState} />
    <DataStateView state={state} label="tagihan"><div className="dash-panel table-panel"><BillTable rows={data.bills.filter((b) => b.room === 101)} /></div></DataStateView>
  </>;
}

function TenantAnnouncements({ state, setState }: { state: DataState; setState: (s: DataState) => void }) {
  const { data } = useDemo();
  const items = data.announcements.filter((a) => !a.archived);
  return <><DashHeading title="Pengumuman" copy="Informasi terbaru dari pengelola kos." state={state} setState={setState} />
    <DataStateView state={state === "normal" && !items.length ? "empty" : state} label="pengumuman"><div className="announcement-list">{items.map((a) => <details className="dash-panel p-5" key={a.id}><summary className="min-h-11 cursor-pointer font-semibold">{a.title}<span className="block text-sm font-normal text-slate-600">{a.date}</span></summary><p className="mt-4 whitespace-pre-wrap text-sm">{a.body}</p>{a.response && <p className="owner-response mt-4 text-sm">{a.response}</p>}</details>)}</div></DataStateView>
  </>;
}

function TenantComplaints({ state, setState, notify }: { state: DataState; setState: (s: DataState) => void; notify: (s: string) => void }) {
  const { data, update } = useDemo();
  const history = data.complaints.filter((c) => c.room === 101);
  const [error, setError] = useState("");
  return <><DashHeading title="Keluhan & Bantuan" copy="Laporkan kendala agar dapat segera kami tangani." state={state} setState={setState} />
    <DataStateView state={state === "empty" ? "normal" : state} label="riwayat keluhan"><div className="complaint-tenant-layout"><form className="dash-panel complaint-form" onSubmit={(e) => {
      e.preventDefault(); const form = new FormData(e.currentTarget);
      const title = field(form, "title"); const description = field(form, "description");
      if (!title || !description) return setError("Isi judul dan deskripsi keluhan.");
      update("complaints", (rows) => [{ id: crypto.randomUUID(), room: 101, date: dateLabel(), title, description, status: "Dikirim", response: "" }, ...rows]);
      e.currentTarget.reset(); setError(""); setState("normal"); notify("Keluhan berhasil dikirim");
    }}><h2>Kirim keluhan baru</h2><p>Jelaskan kendala dengan detail agar mudah ditindaklanjuti.</p><label>Judul keluhan<input name="title" required maxLength={120} placeholder="Contoh: AC kurang dingin" /></label><label>Deskripsi<textarea name="description" required rows={6} maxLength={2000} placeholder="Ceritakan kendala yang kamu alami…" /></label>{error && <p role="alert" className="!text-red-700">{error}</p>}<Button variant="cta" type="submit">Kirim keluhan</Button></form>
      <section><h2 className="history-title">Riwayat keluhan</h2><DataStateView state={state === "empty" || !history.length ? "empty" : "normal"} label="riwayat keluhan">{history.map((c) => <article className="dash-panel history-card" key={c.id}><div className="panel-title"><div><h3>{c.title}</h3><small>{c.date}</small></div><StatusBadge status={c.status as "Dikirim" | "Diproses" | "Selesai"} /></div><p className="whitespace-pre-wrap">{c.description}</p>{c.response && <div className="owner-response"><strong>Tanggapan pengelola</strong><p className="whitespace-pre-wrap">{c.response}</p></div>}</article>)}</DataStateView></section></div></DataStateView>
  </>;
}

function TenantProfile({ state, setState, notify }: { state: DataState; setState: (s: DataState) => void; notify: (s: string) => void }) {
  const { data: { tenant }, update } = useDemo();
  return <><DashHeading title="Profil Saya" copy="Kelola informasi pribadi dan akunmu." state={state} setState={setState} />
    <DataStateView state={state} label="profil"><form className="dash-panel profile-form narrow" onSubmit={(e) => { e.preventDefault(); const form = new FormData(e.currentTarget); update("tenant", () => ({ name: field(form, "name"), phone: field(form, "phone"), email: field(form, "email"), emergency: field(form, "emergency") })); notify("Profil diperbarui untuk sesi ini"); }}><div className="profile-avatar">{tenant.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}</div><div className="form-two"><label>Nama lengkap<input name="name" defaultValue={tenant.name} required /></label><label>Nomor WhatsApp<input name="phone" type="tel" defaultValue={tenant.phone} required /></label></div><label>Email<input name="email" type="email" defaultValue={tenant.email} required /></label><label>Kontak darurat<input name="emergency" defaultValue={tenant.emergency} /></label><Button type="submit">Simpan perubahan</Button></form></DataStateView>
  </>;
}

function TenantDashboard({ go, notify }: { go: (v: View) => void; notify: (s: string) => void }) {
  const [active, setActive] = useState("Ringkasan Hunian");
  const [state, setState] = useState<DataState>("normal");
  let content: ReactNode;
  if (active === "Ringkasan Hunian") content = <TenantOverview state={state} setState={setState} setActive={setActive} />;
  else if (active === "Kamar Saya") content = <MyRoom state={state} setState={setState} />;
  else if (active === "Tagihan") content = <TenantBilling state={state} setState={setState} />;
  else if (active === "Pengumuman") content = <TenantAnnouncements state={state} setState={setState} />;
  else if (active === "Keluhan") content = <TenantComplaints state={state} setState={setState} notify={notify} />;
  else content = <TenantProfile state={state} setState={setState} notify={notify} />;
  return <RetryContext.Provider value={() => setState("normal")}><DashboardShell role="tenant" active={active} setActive={(menu) => { setActive(menu); setState("normal"); }} go={go}>{content}</DashboardShell></RetryContext.Provider>;
}

export default function App() {
  const [data, setData] = useState(initialData);
  const update: UpdateData = (key, apply) => setData((current) => ({ ...current, [key]: apply(current[key]) }));
  return <DemoContext.Provider value={{ data, update }}><AppViews /></DemoContext.Provider>;
}

function AppViews() {
  const { data } = useDemo();
  const [view, setView] = useState<View>("home");
  const [selectedId, setSelectedId] = useState(101);
  const selected = data.rooms.find((r) => r.id === selectedId) ?? data.rooms[0];
  const [toast, setToast] = useState("");
  const go = (next: View) => { setView(next); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const select = (room: Room) => { setSelectedId(room.id); go("detail"); };
  const notify = (message: string) => { setToast(message); setTimeout(() => setToast(""), 3200); };
  const content = view === "home" ? <Home go={go} select={select} /> : view === "rooms" ? <Rooms select={select} /> : view === "detail" ? <Detail room={selected} go={go} /> : view === "login" || view === "register" ? <Auth mode={view} go={go} /> : view === "owner" ? <OwnerDashboard go={go} notify={notify} /> : view === "tenant" ? <TenantDashboard go={go} notify={notify} /> : <Booking room={selected} go={go} notify={notify} />;
  const standalone = view === "login" || view === "register" || view === "owner" || view === "tenant";
  return <div className="app">{!standalone && <Navbar view={view} go={go} />}{content}{!standalone && <Footer go={go} />}{toast && <div className="toast" role="status"><span><Icon name="check" size={17} /></span>{toast}</div>}</div>;
}
