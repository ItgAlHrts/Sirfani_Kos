import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import { useDemo } from "@/context/DemoContext";

/** Tenant property announcements list page. */
export default function TenantAnnouncementsPage() {
  const { data } = useDemo();
  const { state, setState } = useDashboardState();
  const items = data.announcements.filter((a) => !a.archived);

  return (
    <>
      <DashHeading
        kicker="PORTAL PENGHUNI"
        title="Pengumuman"
        copy="Informasi terbaru dari pengelola kos."
        state={state}
        setState={setState}
      />
      <DataStateView
        state={state === "normal" && !items.length ? "empty" : state}
        label="pengumuman"
      >
        <div className="announcement-list">
          {items.map((a) => (
            <details className="dash-panel p-5" key={a.id}>
              <summary className="min-h-11 cursor-pointer font-semibold">
                {a.title}
                <span className="block text-sm font-normal text-slate-600">{a.date}</span>
              </summary>
              <p className="mt-4 whitespace-pre-wrap text-sm">{a.body}</p>
              {a.response && <p className="owner-response mt-4 text-sm">{a.response}</p>}
            </details>
          ))}
        </div>
      </DataStateView>
    </>
  );
}
