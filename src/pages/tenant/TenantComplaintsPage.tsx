import { useState } from "react";
import Button from "@/components/common/Button";
import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import { useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import { dateLabel, field } from "@/utils/format";

/** Tenant complaint submission form and personal complaint history list. */
export default function TenantComplaintsPage() {
  const { data, update } = useDemo();
  const { state, setState } = useDashboardState();
  const { notify } = useToast();
  const [error, setError] = useState("");

  const history = data.complaints.filter((c) => c.room === 101);

  return (
    <>
      <DashHeading
        kicker="PORTAL PENGHUNI"
        title="Keluhan & Bantuan"
        copy="Laporkan kendala agar dapat segera kami tangani."
        state={state}
        setState={setState}
      />
      <DataStateView state={state === "empty" ? "normal" : state} label="riwayat keluhan">
        <div className="complaint-tenant-layout">
          <form
            className="dash-panel complaint-form"
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              const title = field(form, "title");
              const description = field(form, "description");
              if (!title || !description) return setError("Isi judul dan deskripsi keluhan.");
              update("complaints", (rows) => [
                {
                  id: crypto.randomUUID(),
                  room: 101,
                  date: dateLabel(),
                  title,
                  description,
                  status: "Dikirim",
                  response: "",
                },
                ...rows,
              ]);
              e.currentTarget.reset();
              setError("");
              setState("normal");
              notify("Keluhan berhasil dikirim");
            }}
          >
            <h2>Kirim keluhan baru</h2>
            <p>Jelaskan kendala dengan detail agar mudah ditindaklanjuti.</p>
            <label>
              Judul keluhan
              <input
                name="title"
                required
                maxLength={120}
                placeholder="Contoh: AC kurang dingin"
              />
            </label>
            <label>
              Deskripsi
              <textarea
                name="description"
                required
                rows={6}
                maxLength={2000}
                placeholder="Ceritakan kendala yang kamu alami…"
              />
            </label>
            {error && (
              <p role="alert" className="!text-red-700">
                {error}
              </p>
            )}
            <Button variant="cta" type="submit">
              Kirim keluhan
            </Button>
          </form>
          <section>
            <h2 className="history-title">Riwayat keluhan</h2>
            <DataStateView
              state={state === "empty" || !history.length ? "empty" : "normal"}
              label="riwayat keluhan"
            >
              {history.map((c) => (
                <article className="dash-panel history-card" key={c.id}>
                  <div className="panel-title">
                    <div>
                      <h3>{c.title}</h3>
                      <small>{c.date}</small>
                    </div>
                    <StatusBadge status={c.status as "Dikirim" | "Diproses" | "Selesai"} />
                  </div>
                  <p className="whitespace-pre-wrap">{c.description}</p>
                  {c.response && (
                    <div className="owner-response">
                      <strong>Tanggapan pengelola</strong>
                      <p className="whitespace-pre-wrap">{c.response}</p>
                    </div>
                  )}
                </article>
              ))}
            </DataStateView>
          </section>
        </div>
      </DataStateView>
    </>
  );
}
