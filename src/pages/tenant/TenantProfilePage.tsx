import Button from "@/components/common/Button";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import { useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import { field } from "@/utils/format";

/** Tenant personal profile settings page. */
export default function TenantProfilePage() {
  const {
    data: { tenant },
    update,
  } = useDemo();
  const { state, setState } = useDashboardState();
  const { notify } = useToast();

  return (
    <>
      <DashHeading
        kicker="PORTAL PENGHUNI"
        title="Profil Saya"
        copy="Kelola informasi pribadi dan akunmu."
        state={state}
        setState={setState}
      />
      <DataStateView state={state} label="profil">
        <form
          className="dash-panel profile-form narrow"
          onSubmit={(e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            update("tenant", () => ({
              name: field(form, "name"),
              phone: field(form, "phone"),
              email: field(form, "email"),
              emergency: field(form, "emergency"),
            }));
            notify("Profil berhasil disimpan");
          }}
        >
          <div className="profile-avatar">
            {tenant.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div className="form-two">
            <label>
              Nama lengkap
              <input name="name" defaultValue={tenant.name} required />
            </label>
            <label>
              Nomor WhatsApp
              <input name="phone" type="tel" defaultValue={tenant.phone} required />
            </label>
          </div>
          <label>
            Email
            <input name="email" type="email" defaultValue={tenant.email} required />
          </label>
          <label>
            Kontak darurat
            <input name="emergency" defaultValue={tenant.emergency} />
          </label>
          <Button type="submit">Simpan perubahan</Button>
        </form>
      </DataStateView>
    </>
  );
}
