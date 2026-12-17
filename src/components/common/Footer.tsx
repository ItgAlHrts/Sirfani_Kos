import { useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";
import { useDemo } from "@/context/DemoContext";

/** Public site footer with navigation links and property contact details. */
export default function Footer() {
  const {
    data: { profile },
  } = useDemo();
  const navigate = useNavigate();

  const goTo = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
          <p>Hunian nyaman, aman, dan terasa seperti rumah di pusat Yogyakarta.</p>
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
          <p>Kami siap membantu setiap hari.</p>
          <Button variant="cta" onClick={() => goTo("/login")}>
            Hubungi pengelola
          </Button>
        </div>
      </div>
      <div className="container copyright">© 2025 Sirfani Kos. Semua hak dilindungi.</div>
    </footer>
  );
}
