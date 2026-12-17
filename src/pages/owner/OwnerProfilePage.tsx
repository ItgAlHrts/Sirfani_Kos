import { useState } from "react";
import Button from "@/components/common/Button";
import DashHeading from "@/components/dashboard/DashHeading";
import DataStateView, { useDashboardState } from "@/components/dashboard/DataStateView";
import PropertyPhoto from "@/components/property/PropertyPhoto";
import { sharedFacilities, useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import { field } from "@/utils/format";

/** Owner property profile editor for public information, photo, and shared facilities. */
export default function OwnerProfilePage() {
  const {
    data: { profile },
    update,
  } = useDemo();
  const { state, setState } = useDashboardState();
  const { notify } = useToast();
  const [photo, setPhoto] = useState(profile.photo);
  const [photoError, setPhotoError] = useState("");

  return (
    <>
      <DashHeading
        kicker="PANEL PENGELOLA"
        title="Profil Kos"
        copy="Perbarui informasi yang tampil di halaman publik."
        state={state}
        setState={setState}
      />
      <DataStateView state={state} label="profil kos">
        <form
          className="profile-layout"
          onSubmit={(e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            update("profile", () => ({
              name: field(form, "name"),
              phone: field(form, "phone"),
              address: field(form, "address"),
              description: field(form, "description"),
              photo,
              facilities: form.getAll("facilities").map(String),
            }));
            notify("Profil kos berhasil disimpan");
          }}
        >
          <section className="dash-panel profile-form">
            <h2>Informasi kos</h2>
            <div className="form-two">
              <label>
                Nama kos
                <input name="name" defaultValue={profile.name} required />
              </label>
              <label>
                Nomor WhatsApp
                <input name="phone" type="tel" defaultValue={profile.phone} required />
              </label>
            </div>
            <label>
              Alamat
              <textarea name="address" rows={3} defaultValue={profile.address} required />
            </label>
            <label>
              Deskripsi
              <textarea name="description" rows={4} defaultValue={profile.description} required />
            </label>
          </section>
          <section className="dash-panel photo-form">
            <h2>Foto properti</h2>
            <PropertyPhoto src={photo} alt={profile.name} />
            <label>
              Ganti foto utama
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  if (
                    !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
                    file.size > 5_000_000
                  ) {
                    setPhotoError("Gunakan foto JPG, PNG, atau WebP maksimal 5 MB.");
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = () => {
                    setPhoto(String(reader.result));
                    setPhotoError("");
                  };
                  reader.onerror = () => setPhotoError("Foto tidak dapat dibaca.");
                  reader.readAsDataURL(file);
                }}
              />
            </label>
            {photoError && (
              <p role="alert" className="text-sm text-red-700">
                {photoError}
              </p>
            )}
            <h2>Fasilitas bersama</h2>
            <div className="check-grid gap-2">
              {sharedFacilities.map((f) => (
                <label className="checkbox min-h-11 items-center" key={f}>
                  <input
                    type="checkbox"
                    name="facilities"
                    value={f}
                    defaultChecked={profile.facilities.includes(f)}
                  />
                  <span>{f}</span>
                </label>
              ))}
            </div>
          </section>
          <div>
            <Button type="submit">Simpan perubahan</Button>
          </div>
        </form>
      </DataStateView>
    </>
  );
}
