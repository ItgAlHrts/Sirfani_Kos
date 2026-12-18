import { useNavigate } from "react-router-dom";
import { useDemo } from "@/context/DemoContext";
import { toWhatsAppUrl } from "@/utils/format";

/** Public site footer with navigation links, address, and direct WhatsApp contact. */
export default function Footer() {
  const {
    data: { profile },
  } = useDemo();
  const navigate = useNavigate();

  const goTo = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl = toWhatsAppUrl(
    profile.phone,
    `Halo pengelola ${profile.name}, saya ingin bertanya mengenai ketersediaan kamar.`,
  );

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark">S</span>
            <span>
              SIRFANI <b>KOS</b>
            </span>
          </div>
          <p>Hunian nyaman, aman, dan terasa seperti rumah di kawasan UNDIP Tembalang, Semarang.</p>
        </div>
        <div>
          <h4>Navigasi</h4>
          <button onClick={() => goTo("/")}>Beranda</button>
          <button onClick={() => goTo("/rooms")}>Daftar kamar</button>
          <button onClick={() => goTo("/login")}>Masuk penghuni</button>
        </div>
        <div>
          <h4>Hubungi kami</h4>
          <p>{profile.address}</p>
          <p>{profile.phone}</p>
        </div>
        <div className="footer-cta">
          <h4>Masih ada pertanyaan?</h4>
          <p>Kami siap membantu setiap hari pukul 08.00–20.00 WIB.</p>
          <a className="btn btn-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
            Chat via WhatsApp
          </a>
        </div>
      </div>
      <div className="container copyright">© 2025 {profile.name}. Semua hak dilindungi.</div>
    </footer>
  );
}
