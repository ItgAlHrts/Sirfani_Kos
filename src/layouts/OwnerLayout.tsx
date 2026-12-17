import { Outlet } from "react-router-dom";
import DashboardShell, { DashboardMenuItem } from "@/components/dashboard/DashboardShell";
import { DashboardStateProvider } from "@/components/dashboard/DataStateView";

const ownerMenus: DashboardMenuItem[] = [
  { label: "Ringkasan", path: "/owner", icon: "bed" },
  { label: "Kamar", path: "/owner/rooms", icon: "bed" },
  { label: "Booking", path: "/owner/bookings", icon: "calendar" },
  { label: "Penyewa", path: "/owner/tenants", icon: "users" },
  { label: "Tagihan", path: "/owner/bills", icon: "check" },
  { label: "Pengumuman", path: "/owner/announcements", icon: "menu" },
  { label: "Keluhan", path: "/owner/complaints", icon: "shield" },
  { label: "Profil Kos", path: "/owner/profile", icon: "pin" },
];

/** Layout wrapper for the Owner management dashboard routes. */
export default function OwnerLayout() {
  return (
    <DashboardStateProvider>
      <DashboardShell role="owner" menus={ownerMenus}>
        <Outlet />
      </DashboardShell>
    </DashboardStateProvider>
  );
}
