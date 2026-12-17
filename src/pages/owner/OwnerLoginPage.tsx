import { FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import Button from "@/components/common/Button";
import { useAuth } from "@/context/AuthContext";
import { field } from "@/utils/format";

/** Dedicated owner/admin portal login screen separate from the public tenant login. */
export default function OwnerLoginPage() {
  const navigate = useNavigate();
  const { user, signIn, isDemoMode } = useAuth();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (user?.role === "owner") {
    return <Navigate to="/owner" replace />;
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = field(form, "email");
    const password = String(form.get("password") ?? "");

    if (!email.includes("@")) {
      setError("Masukkan alamat email pengelola yang valid.");
      return;
    }
    if (password.length < 8) {
      setError("Kata sandi harus terdiri dari minimal 8 karakter.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      await signIn({ email, password, expectedRole: "owner" });
      navigate("/owner", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal masuk ke portal pengelola.");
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
            Portal Pengelola
            <br />
            Sirfani Kos.
          </h2>
          <p>
            Kelola kamar, persetujuan booking, data penyewa aktif, tagihan, dan keluhan dalam satu
            dasbor khusus pemilik.
          </p>
          <small>Akses terbatas untuk akun pemilik terverifikasi</small>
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
          <span className="kicker">PORTAL PENGELOLA · ADMIN</span>
          <h1>Masuk sebagai pemilik</h1>
          <p>Gunakan akun pengelola untuk mengakses sistem administrasi kos.</p>
          <form onSubmit={handleSubmit}>
            {error && (
              <div className="error-alert" role="alert">
                <span>{error}</span>
              </div>
            )}
            <label>
              Email pengelola
              <input
                name="email"
                type="email"
                required
                defaultValue={isDemoMode ? "pemilik@sirfanikos.id" : undefined}
                placeholder="pemilik@sirfanikos.id"
              />
            </label>
            <label>
              Kata sandi
              <input
                name="password"
                type="password"
                minLength={8}
                required
                defaultValue={isDemoMode ? "12345678" : undefined}
                placeholder="Minimal 8 karakter"
              />
            </label>
            <Button variant="primary" type="submit" disabled={submitting} className="full">
              {submitting ? "Memproses…" : "Masuk ke Dasbor Pemilik"}
            </Button>
          </form>
          {isDemoMode && (
            <p className="detail-hint mt-4">
              Mode pratinjau aktif — klik tombol di atas untuk membuka Dasbor Pemilik.
            </p>
          )}
          <div className="auth-switch">
            Bukan pengelola?{" "}
            <button onClick={() => navigate("/login")}>Masuk sebagai penghuni</button>
          </div>
        </div>
      </div>
    </main>
  );
}
