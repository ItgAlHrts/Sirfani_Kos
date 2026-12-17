import { useState } from "react";
import Button from "@/components/common/Button";
import SimpleModal from "@/components/common/SimpleModal";
import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import { useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import type { Announcement } from "@/types";
import { dateLabel, field } from "@/utils/format";

/** Owner announcements CRUD and archiving page. */
export default function OwnerAnnouncementsPage() {
  const { data, update } = useDemo();
  const { state, setState } = useDashboardState();
  const { notify } = useToast();
  const [edit, setEdit] = useState<Announcement | "new" | null>(null);
  const draft = edit === "new" ? null : edit;

  return (
    <>
      <DashHeading
        kicker="PANEL PENGELOLA"
        title="Pengumuman"
        copy="Sampaikan informasi penting kepada seluruh penghuni."
        state={state}
        setState={setState}
        action={
          <Button variant="cta" onClick={() => setEdit("new")}>
            + Buat pengumuman
          </Button>
        }
      />
      <DataStateView state={state} label="pengumuman">
        <div className="announcement-list">
          {data.announcements.map((item) => (
            <article className="dash-panel announcement" key={item.id}>
              <div>
                <StatusBadge status={item.archived ? "Diarsipkan" : "Aktif"} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <small>{item.date}</small>
                {item.response && <p className="mt-3">Tanggapan: {item.response}</p>}
              </div>
              <div className="announcement-actions">
                <Button variant="secondary" onClick={() => setEdit(item)}>
                  Detail &amp; edit
                </Button>
              </div>
            </article>
          ))}
        </div>
      </DataStateView>
      {edit && (
        <SimpleModal
          title={draft ? "Detail pengumuman" : "Buat pengumuman"}
          copy="Hanya pengumuman aktif yang terlihat oleh penghuni."
          close={() => setEdit(null)}
          confirm={(form) => {
            const item: Announcement = {
              id: draft?.id ?? crypto.randomUUID(),
              title: field(form, "title"),
              body: field(form, "body"),
              date: draft?.date ?? dateLabel(),
              archived: field(form, "status") === "Diarsipkan",
              response: field(form, "response"),
            };
            if (!item.title || !item.body) return;
            update("announcements", (rows) =>
              draft ? rows.map((a) => (a.id === draft.id ? item : a)) : [item, ...rows],
            );
            setEdit(null);
            notify("Pengumuman disimpan");
          }}
        >
          <div className="modal-form">
            <label>
              Judul
              <input name="title" required defaultValue={draft?.title} />
            </label>
            <label>
              Isi pengumuman
              <textarea name="body" rows={4} required defaultValue={draft?.body} />
            </label>
            <label>
              Status
              <select name="status" defaultValue={draft?.archived ? "Diarsipkan" : "Aktif"}>
                <option>Aktif</option>
                <option>Diarsipkan</option>
              </select>
            </label>
            <label>
              Tanggapan atau catatan tambahan
              <textarea name="response" rows={3} defaultValue={draft?.response} />
            </label>
          </div>
        </SimpleModal>
      )}
    </>
  );
}
