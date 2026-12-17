import { useState } from "react";
import Button from "@/components/common/Button";
import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import { tenantName, useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import { field } from "@/utils/format";

/** Owner tenant complaint triage and response management page. */
export default function OwnerComplaintsPage() {
  const { data, update } = useDemo();
  const { state, setState } = useDashboardState();
  const { notify } = useToast();
  const [selectedId, setSelectedId] = useState("");
  const selected = data.complaints.find((c) => c.id === selectedId) ?? data.complaints[0];

  return (
    <>
      <DashHeading
        kicker="PANEL PENGELOLA"
        title="Keluhan"
        copy="Tanggapi laporan penghuni dengan cepat dan transparan."
        state={state}
        setState={setState}
      />
      <DataStateView state={state} label="keluhan">
        <div className="master-detail complaint-master">
          <section className="dash-panel complaint-list">
            {data.complaints.map((c) => (
              <button
                aria-pressed={c.id === selected.id}
                className={c.id === selected.id ? "selected" : ""}
                onClick={() => setSelectedId(c.id)}
                key={c.id}
              >
                <div>
                  <strong>{c.title}</strong>
                  <small>
                    {tenantName(data, c.room)} · Kamar {c.room}
                    <br />
                    {c.date}
                  </small>
                </div>
                <StatusBadge status={c.status as "Dikirim" | "Diproses" | "Selesai"} />
              </button>
            ))}
          </section>
          <form
            key={selected.id}
            className="dash-panel complaint-detail"
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              update("complaints", (rows) =>
                rows.map((c) =>
                  c.id === selected.id
                    ? { ...c, status: field(form, "status"), response: field(form, "response") }
                    : c,
                ),
              );
              notify("Perubahan keluhan disimpan");
            }}
          >
            <div className="panel-title">
              <div>
                <span className="kicker">DETAIL KELUHAN</span>
                <h2>{selected.title}</h2>
              </div>
              <StatusBadge status={selected.status as "Dikirim" | "Diproses" | "Selesai"} />
            </div>
            <p>{selected.description}</p>
            <label>
              Ubah status
              <select name="status" defaultValue={selected.status}>
                <option>Dikirim</option>
                <option>Diproses</option>
                <option>Selesai</option>
              </select>
            </label>
            <label>
              Tanggapan untuk penghuni
              <textarea
                name="response"
                rows={5}
                defaultValue={selected.response}
                placeholder="Tulis perkembangan penanganan…"
              />
            </label>
            <Button type="submit">Simpan tanggapan</Button>
          </form>
        </div>
      </DataStateView>
    </>
  );
}
