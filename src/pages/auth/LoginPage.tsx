import { FormEvent, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";
import { useAuth } from "@/context/AuthContext";
import { field } from "@/utils/format";

/** Shared tenant/visitor authentication view (no owner shortcuts exposed publicly). */
export function AuthView({ mode }: { mode: "login" | "register" }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signIn, signUp, isDemoMode } = useAuth();
  const register = mode === "register";

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = (location.state as { from?: string } | null)?.from;

  if (user) {
    const target = redirectTo || (user.role === "owner" ? "/owner" : "/tenant");
    return <Navigate to={target} replace />;
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = field(form, "email");
    const password = String(form.get("password") ?? "");
    const fullName = field(form, "name");
    const phone = field(form, "phone");
    const phoneDigits = phone.replace(/\D/g, "");

    if (register && !fullName) {
      setError("Nama lengkap wajib diisi.");
      return;
    }
    if (register && phoneDigits.length < 10) {
      setError("Masukkan nomor WhatsApp yang valid (minimal 10 digit).");
      return;
    }
    if (!email.includes("@")) {
      setError("Masukkan alamat email yang valid.");
      return;
    }
    if (password.length < 8) {
      setError("Kata sandi harus terdiri dari minimal 8 karakter.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const signedIn = register
        ? await signUp({ email, password, fullName, phone })
        : await signIn({ email, password, expectedRole: "tenant" });
      navigate(redirectTo || (signedIn.role === "owner" ? "/owner" : "/tenant"), {
        replace: true,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memproses autentikasi.");
    } finally {
      setSubmitting(false);
    }
  };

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
              : "Kelola pengajuan booking, tagihan, dan informasi hunianmu."}
          </p>
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="error-alert" role="alert">
                <span>{error}</span>
              </div>
            )}
            {register && (
              <>
                <label>
                  Nama lengkap
                  <input name="name" required placeholder="Masukkan nama lengkap" />
                </label>
                <label>
                  Nomor WhatsApp
                  <input name="phone" type="tel" required placeholder="08xx xxxx xxxx" />
                </label>
              </>
            )}
            <label>
              Email
              <input
                name="email"
                type="email"
                required
                defaultValue={isDemoMode && !register ? "nadia@email.com" : undefined}
                placeholder="nama@email.com"
              />
            </label>
            <label>
              Kata sandi
              <input
                name="password"
                type="password"
                minLength={8}
                required
                defaultValue={isDemoMode && !register ? "12345678" : undefined}
                placeholder="Minimal 8 karakter"
              />
            </label>
            <Button variant="primary" type="submit" disabled={submitting} className="full">
              {submitting
                ? "Memproses…"
                : register
                  ? "Daftar sekarang"
                  : "Masuk sebagai penghuni"}
            </Button>
          </form>
          {isDemoMode && !register && (
            <p className="detail-hint mt-4">
              Mode pratinjau aktif — klik Masuk untuk mencoba Portal Penghuni.
            </p>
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

/** Login page route component for prospective and active tenants. */
export default function LoginPage() {
  return <AuthView mode="login" />;
}
