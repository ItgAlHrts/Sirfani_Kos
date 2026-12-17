import { Outlet } from "react-router-dom";
import DashboardShell, { DashboardMenuItem } from "@/components/dashboard/DashboardShell";
import { DashboardStateProvider } from "@/components/dashboard/DataStateView";

const tenantMenus: DashboardMenuItem[] = [
  { label: "Ringkasan Hunian", path: "/tenant", icon: "bed" },
  { label: "Kamar Saya", path: "/tenant/room", icon: "bed" },
  { label: "Tagihan", path: "/tenant/bills", icon: "calendar" },
  { label: "Pengumuman", path: "/tenant/announcements", icon: "users" },
  { label: "Keluhan", path: "/tenant/complaints", icon: "check" },
  { label: "Profil", path: "/tenant/profile", icon: "menu" },
];

/** Layout wrapper for the active Tenant dashboard routes. */
export default function TenantLayout() {
  return (
    <DashboardStateProvider>
      <DashboardShell role="tenant" menus={tenantMenus}>
        <Outlet />
      </DashboardShell>
    </DashboardStateProvider>
  );
}
