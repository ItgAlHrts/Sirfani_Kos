import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

type HomeSection = "beranda" | "fasilitas" | "lokasi";

/** Sticky public navigation bar with responsive mobile menu and active section indicator. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<HomeSection>("beranda");
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, signOut } = useAuth();
  const { notify } = useToast();

  useEffect(() => {
    if (pathname !== "/") return;

    const updateActiveOnScroll = () => {
      const fasilitasEl = document.getElementById("fasilitas");
      const lokasiEl = document.getElementById("lokasi");
      const triggerY = 180;

      if (lokasiEl && lokasiEl.getBoundingClientRect().top <= triggerY) {
        setActiveSection("lokasi");
      } else if (fasilitasEl && fasilitasEl.getBoundingClientRect().top <= triggerY) {
        setActiveSection("fasilitas");
      } else {
        setActiveSection("beranda");
      }
    };

    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveOnScroll);
  }, [pathname]);

  const goTo = (path: string) => {
    if (path === "/") setActiveSection("beranda");
    navigate(path);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (sectionId: "fasilitas" | "lokasi") => {
    setOpen(false);
    setActiveSection(sectionId);
    if (pathname !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" }), 90);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLogout = async () => {
    await signOut();
    setOpen(false);
    notify("Kamu telah keluar dari akun");
    navigate("/");
  };

  const isHome = pathname === "/";
  const isRoomsActive = pathname.startsWith("/rooms") || pathname.startsWith("/booking");

  return (
    <header className="nav-wrap">
      <nav className="navbar container">
        <button className="brand" onClick={() => goTo("/")} aria-label="Ke beranda">
          <span className="brand-mark">S</span>
          <span>
            SIRFANI <b>KOS</b>
          </span>
        </button>
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Buka menu"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <div className={`nav-links ${open ? "open" : ""}`}>
          <button
            className={isHome && activeSection === "beranda" ? "active" : ""}
            onClick={() => goTo("/")}
          >
            Beranda
          </button>
          <button className={isRoomsActive ? "active" : ""} onClick={() => goTo("/rooms")}>
            Kamar
          </button>
          <button
            className={isHome && activeSection === "fasilitas" ? "active" : ""}
            onClick={() => scrollToSection("fasilitas")}
          >
            Fasilitas
          </button>
          <button
            className={isHome && activeSection === "lokasi" ? "active" : ""}
            onClick={() => scrollToSection("lokasi")}
          >
            Lokasi
          </button>
          {user ? (
            <>
              <Button
                variant="cta"
                onClick={() => goTo(user.role === "owner" ? "/owner" : "/tenant")}
              >
                <Icon name="user" size={17} /> Dasbor Saya
              </Button>
              <Button variant="secondary" onClick={handleLogout}>
                Keluar
              </Button>
            </>
          ) : (
            <Button variant="cta" onClick={() => goTo("/login")}>
              <Icon name="user" size={17} /> Masuk
            </Button>
          )}
        </div>
      </nav>
    </header>
  );
}
