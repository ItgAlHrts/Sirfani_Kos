import { useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";

/** Shared authentication screen supporting both login and registration modes. */
export function AuthView({ mode }: { mode: "login" | "register" }) {
  const navigate = useNavigate();
  const register = mode === "register";

  return (
    <main className="auth-page">
      <div className="auth-aside">
        <div className="auth-quote">
          <span className="brand-mark">S</span>
          <h2>
            Hunian yang tenang,
            <br />
            untuk hari yang lebih fokus.
          </h2>
          <p>“Tinggal di Sirfani Kos rasanya aman dan nyaman. Pengelolanya sangat responsif.”</p>
          <small>— Nadia, penghuni sejak 2023</small>
        </div>
      </div>
      <div className="auth-form">
        <button className="brand dark-brand" onClick={() => navigate("/")}>
          <span className="brand-mark">S</span>
          <span>
            SIRFANI <b>KOS</b>
          </span>
        </button>
        <div className="auth-box">
          <span className="kicker">
            {register ? "DAFTAR AKUN BARU" : "SELAMAT DATANG KEMBALI"}
          </span>
          <h1>{register ? "Mulai tinggal nyaman" : "Masuk ke akunmu"}</h1>
          <p>
            {register
              ? "Buat akun untuk mengajukan booking kamar."
              : "Kelola booking dan pembayaranmu dengan mudah."}
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate("/tenant");
            }}
          >
            {register && (
              <label>
                Nama lengkap
                <input required placeholder="Masukkan nama lengkap" />
              </label>
            )}
            <label>
              Nomor WhatsApp
              <input required placeholder="08xx xxxx xxxx" />
            </label>
            {register && (
              <label>
                Email
                <input type="email" required placeholder="nama@email.com" />
              </label>
            )}
            <label>
              Kata sandi
              <input type="password" required placeholder="Minimal 8 karakter" />
            </label>
            <Button variant="primary" type="submit" className="full">
              {register ? "Daftar sekarang" : "Masuk sebagai penghuni"}
            </Button>
          </form>
          {!register && (
            <div className="owner-demo">
              <span>Pratinjau dasbor · perubahan hanya untuk sesi ini</span>
              <Button variant="secondary" className="full" onClick={() => navigate("/owner")}>
                Coba dasbor pemilik
              </Button>
              <Button variant="secondary" className="full" onClick={() => navigate("/tenant")}>
                Coba dasbor penghuni
              </Button>
            </div>
          )}
          <div className="auth-switch">
            {register ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
            <button onClick={() => navigate(register ? "/login" : "/register")}>
              {register ? "Masuk" : "Daftar sekarang"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

/** Login page route component. */
export default function LoginPage() {
  return <AuthView mode="login" />;
}
