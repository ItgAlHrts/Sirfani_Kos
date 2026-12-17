import { FormEvent, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import SimpleModal from "@/components/common/SimpleModal";
import StatusBadge from "@/components/common/StatusBadge";
import RoomVisual from "@/components/room/RoomVisual";
import { useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import type { Booking } from "@/types";
import { dateLabel, field, money } from "@/utils/format";

/** Booking application page for a selected room with availability conflict check. */
export default function BookingPage() {
  const { roomId } = useParams();
  const { data, update } = useDemo();
  const { notify } = useToast();
  const navigate = useNavigate();

  const room = data.rooms.find((r) => r.id === Number(roomId)) ?? data.rooms[0];
  const todayIso = new Date().toISOString().split("T")[0];

  const [draft, setDraft] = useState<Booking | null>(null);
  const [success, setSuccess] = useState("");
  const [conflict, setConflict] = useState(false);

  const isAvailable = () =>
    !room.archived &&
    room.status === "Tersedia" &&
    !data.bookings.some((b) => b.room === room.id && b.status === "Menunggu");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isAvailable()) return setConflict(true);
    const form = new FormData(e.currentTarget);
    setConflict(false);
    setDraft({
      id: `BK-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      name: field(form, "name"),
      room: room.id,
      date: dateLabel(),
      start: dateLabel(new Date(`${field(form, "start")}T12:00:00`)),
      status: "Menunggu",
      phone: field(form, "phone"),
      email: field(form, "email"),
      note: field(form, "note"),
      duration: field(form, "duration"),
    });
  };

  if (success) {
    return (
      <main className="page">
        <div className="success-card">
          <span className="success-icon">
            <Icon name="check" size={34} />
          </span>
          <StatusBadge status="Menunggu persetujuan" />
          <h1>Booking berhasil diajukan</h1>
          <p>
            Pengajuan kamu sudah tercatat dan sedang menunggu peninjauan pengelola kos. Simpan
            nomor pengajuan berikut sebagai referensi.
          </p>
          <div className="booking-code">
            <span>Nomor pengajuan</span>
            <strong>{success}</strong>
          </div>
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => navigate("/rooms")}>
              Lihat kamar lain
            </Button>
            <Button variant="primary" onClick={() => navigate("/")}>
              Kembali ke beranda
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page booking-page">
      <div className="container booking-wrap">
        <button className="back-link" onClick={() => navigate(`/rooms/${room.id}`)}>
          <Icon name="arrow" size={17} /> Kembali ke detail kamar
        </button>
        <div className="booking-grid">
          <form className="booking-form" onSubmit={submit}>
            <span className="kicker">LANGKAH TERAKHIR</span>
            <h1>Ajukan booking kamar</h1>
            <p>Lengkapi data berikut. Kamu belum perlu melakukan pembayaran.</p>
            {conflict && (
              <div className="error-alert">
                <strong>Kamar baru saja dipesan pengguna lain</strong>
                <span>Silakan pilih kamar lain yang masih tersedia.</span>
              </div>
            )}
            <div className="form-section">
              <h3>Rencana sewa</h3>
              <label>
                Tanggal mulai sewa
                <input name="start" required type="date" min={todayIso} />
              </label>
              <label>
                Durasi sewa
                <select name="duration" required defaultValue="6">
                  <option value="3">3 bulan</option>
                  <option value="6">6 bulan</option>
                  <option value="12">12 bulan</option>
                </select>
              </label>
            </div>
            <div className="form-section">
              <h3>Informasi kontak</h3>
              <div className="form-two">
                <label>
                  Nama lengkap
                  <input name="name" required placeholder="Nama lengkapmu" />
                </label>
                <label>
                  Nomor WhatsApp
                  <input name="phone" type="tel" required placeholder="08xx xxxx xxxx" />
                </label>
              </div>
              <label>
                Email
                <input name="email" required type="email" placeholder="nama@email.com" />
              </label>
            </div>
            <div className="form-section">
              <label>
                Catatan (opsional)
                <textarea
                  name="note"
                  rows={4}
                  maxLength={500}
                  placeholder="Ada hal yang ingin disampaikan kepada pengelola?"
                />
              </label>
            </div>
            <label className="checkbox">
              <input required type="checkbox" />
              <span>Saya menyetujui tata tertib dan kebijakan booking Sirfani Kos.</span>
            </label>
            <Button variant="cta" type="submit" className="full">
              Kirim pengajuan booking <Icon name="chevron" />
            </Button>
          </form>
          <aside className="booking-summary">
            <h3>Ringkasan booking</h3>
            <div className="summary-room">
              <RoomVisual variant={room.variant} />
              <div>
                <span>KAMAR</span>
                <strong>{room.id}</strong>
                <small>Lantai {room.floor}</small>
              </div>
            </div>
            <div className="summary-line">
              <span>Sewa per bulan</span>
              <strong>{money(room.price)}</strong>
            </div>
            <div className="summary-line">
              <span>Deposit</span>
              <strong>Rp500.000</strong>
            </div>
            <div className="summary-total">
              <span>Bayar setelah disetujui</span>
              <strong>{money(room.price + 500000)}</strong>
            </div>
            <p>
              <Icon name="shield" size={17} /> Pengajuan ini belum mengikat dan tidak memerlukan
              pembayaran.
            </p>
          </aside>
        </div>
      </div>
      {draft && (
        <SimpleModal
          title="Kirim pengajuan booking?"
          copy="Pastikan tanggal mulai sewa dan data kontakmu sudah benar sebelum dikirim ke pengelola."
          close={() => setDraft(null)}
          confirm={() => {
            if (!isAvailable()) {
              setDraft(null);
              setConflict(true);
              return;
            }
            update("bookings", (rows) => [draft, ...rows]);
            setSuccess(draft.id);
            setDraft(null);
            notify("Pengajuan booking berhasil dikirim");
          }}
          confirmLabel="Ya, kirim pengajuan"
        />
      )}
    </main>
  );
}
