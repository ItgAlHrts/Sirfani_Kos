import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

/** Sticky public navigation bar with responsive mobile menu. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const goTo = (path: string) => {
    navigate(path);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (sectionId: string) => {
    setOpen(false);
    if (pathname !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" }), 80);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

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
          <button className={pathname === "/" ? "active" : ""} onClick={() => goTo("/")}>
            Beranda
          </button>
          <button className={isRoomsActive ? "active" : ""} onClick={() => goTo("/rooms")}>
            Kamar
          </button>
          <button onClick={() => scrollToSection("fasilitas")}>Fasilitas</button>
          <button onClick={() => scrollToSection("lokasi")}>Lokasi</button>
          <Button variant="cta" onClick={() => goTo("/login")}>
            <Icon name="user" size={17} /> Masuk
          </Button>
        </div>
      </nav>
    </header>
  );
}
