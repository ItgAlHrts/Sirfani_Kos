import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "@/components/common/Button";
import SimpleModal from "@/components/common/SimpleModal";
import StatusBadge from "@/components/common/StatusBadge";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import { useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import type { Room, RoomStatus } from "@/types";
import { field, money } from "@/utils/format";
import { ROOM_STATUSES } from "@/utils/status";

/** Owner room CRUD, status updates, and soft-archive management page. */
export default function OwnerRoomsPage() {
  const { data, update } = useDemo();
  const { state, setState } = useDashboardState();
  const { notify } = useToast();
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get("q") ?? "";

  const [search, setSearch] = useState(queryParam);
  const [edit, setEdit] = useState<Room | "new" | null>(null);
  const [archive, setArchive] = useState<Room | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setSearch(queryParam);
  }, [queryParam]);

  const activeCount = data.rooms.filter((r) => !r.archived).length;
  const shown = data.rooms
    .filter((r) => String(r.id).includes(search.trim()))
    .sort((a, b) => a.id - b.id);

  const updateRoom = (id: number, patch: Partial<Room>) =>
    update("rooms", (rows) => rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  const draft = edit === "new" ? null : edit;

  return (
    <>
      <DashHeading
        title="Kelola Kamar"
        copy={`${activeCount} dari 20 slot aktif. Arsipkan kamar sebelum menambah pengganti jika kapasitas penuh.`}
        state={state}
        setState={setState}
        action={
          <Button
            variant="cta"
            onClick={() => {
              setError("");
              setEdit("new");
            }}
          >
            + Tambah kamar
          </Button>
        }
      />
      <DataStateView state={state} label="kamar">
        <div className="dash-panel table-panel">
          <div className="table-toolbar">
            <strong className="!text-sm">{shown.length} kamar</strong>
            <input
              className="!min-h-11 !text-sm"
              aria-label="Cari nomor kamar"
              placeholder="Cari nomor kamar…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {shown.length ? (
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Kamar</th>
                    <th>Lantai</th>
                    <th>Harga / bulan</th>
                    <th>Fasilitas</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <b>{r.id}</b>
                      </td>
                      <td>Lantai {r.floor}</td>
                      <td>{money(r.price)}</td>
                      <td>{r.facilities.join(", ")}</td>
                      <td>
                        <StatusBadge status={r.archived ? "Diarsipkan" : r.status} />
                      </td>
                      <td>
                        <div className="table-actions">
                          {!r.archived ? (
                            <>
                              <button
                                onClick={() => {
                                  setError("");
                                  setEdit(r);
                                }}
                              >
                                Edit
                              </button>
                              <select
                                aria-label={`Ubah status kamar ${r.id}`}
                                value={r.status}
                                onChange={(e) =>
                                  updateRoom(r.id, { status: e.target.value as RoomStatus })
                                }
                              >
                                {ROOM_STATUSES.map((s) => (
                                  <option key={s}>{s}</option>
                                ))}
                              </select>
                              <button className="danger-link" onClick={() => setArchive(r)}>
                                Arsipkan
                              </button>
                            </>
                          ) : (
                            <button
                              disabled={activeCount >= 20}
                              className="disabled:!text-slate-500"
                              onClick={() => updateRoom(r.id, { archived: false })}
                            >
                              Aktifkan kembali
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <DataStateView state="empty" label="kamar yang cocok" />
          )}
        </div>
      </DataStateView>
      {edit && (
        <SimpleModal
          title={draft ? `Edit kamar ${draft.id}` : "Tambah kamar baru"}
          copy="Atur informasi dasar kamar."
          close={() => setEdit(null)}
          confirm={(form) => {
            const id = draft?.id ?? Number(field(form, "id"));
            if (!draft && activeCount >= 20) {
              return setError("Kapasitas 20 kamar penuh. Arsipkan satu kamar untuk melanjutkan.");
            }
            if (!draft && data.rooms.some((r) => r.id === id)) {
              return setError("Nomor kamar sudah digunakan.");
            }
            const room: Room = {
              id,
              floor: Number(field(form, "floor")),
              price: Number(field(form, "price")),
              status: field(form, "status") as RoomStatus,
              facilities: field(form, "facilities")
                .split(",")
                .map((f) => f.trim())
                .filter(Boolean),
              variant: draft?.variant ?? id % 4,
            };
            if (draft) updateRoom(id, room);
            else update("rooms", (rows) => [...rows, room]);
            setEdit(null);
            setSearch("");
            notify("Informasi kamar disimpan");
          }}
        >
          <div className="modal-form">
            {!draft && (
              <label>
                Nomor kamar
                <input name="id" type="number" min="1" required />
              </label>
            )}
            <label>
              Lantai
              <input name="floor" type="number" min="1" defaultValue={draft?.floor ?? 1} required />
            </label>
            <label>
              Harga per bulan (Rp)
              <input name="price" type="number" min="1" defaultValue={draft?.price} required />
            </label>
            <label>
              Fasilitas (pisahkan dengan koma)
              <input
                name="facilities"
                defaultValue={draft?.facilities.join(", ") ?? "WiFi, K. Mandi"}
              />
            </label>
            <label>
              Status
              <select name="status" defaultValue={draft?.status}>
                {ROOM_STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            {error && (
              <p role="alert" className="!text-red-700">
                {error}
              </p>
            )}
          </div>
        </SimpleModal>
      )}
      {archive && (
        <SimpleModal
          title={`Arsipkan kamar ${archive.id}?`}
          copy="Kamar akan disembunyikan dari daftar publik dan tidak lagi dihitung sebagai kamar aktif."
          close={() => setArchive(null)}
          confirm={() => {
            updateRoom(archive.id, { archived: true });
            setArchive(null);
            notify("Kamar diarsipkan");
          }}
          confirmLabel="Arsipkan"
        />
      )}
    </>
  );
}
