import { ReactNode, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Icon from "@/components/common/Icon";
import { useAuth } from "@/context/AuthContext";
import { useDemo } from "@/context/DemoContext";
import { useToast } from "@/context/ToastContext";
import { dateLabel } from "@/utils/format";

export type DashboardMenuItem = {
  label: string;
  path: string;
  icon: string;
};

type DashboardShellProps = {
  role: "owner" | "tenant";
  menus: DashboardMenuItem[];
  children: ReactNode;
};

/** Shared responsive sidebar and topbar shell for Owner and Tenant dashboards. */
export default function DashboardShell({ role, menus, children }: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { data } = useDemo();
  const { user, signOut } = useAuth();
  const { notify } = useToast();

  const closeMenu = () => {
    setMobileOpen(false);
    menuButton.current?.focus();
  };

  useEffect(() => {
    if (mobileOpen) closeButton.current?.focus();
  }, [mobileOpen]);

  const title = role === "owner" ? "Dasbor Pemilik" : "Dasbor Penghuni";
  const basePath = role === "owner" ? "/owner" : "/tenant";
  const displayName = user?.fullName || (role === "owner" ? "Ahmad Sirfani" : data.tenant.name);
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const isMenuActive = (itemPath: string) =>
    itemPath === basePath ? pathname === basePath : pathname.startsWith(itemPath);

  const handleLogout = async () => {
    await signOut();
    notify("Sesi diakhiri");
    navigate(role === "owner" ? "/owner/login" : "/", { replace: true });
  };

  return (
    <div
      className="dashboard-shell"
      onKeyDown={(e) => {
        if (mobileOpen && e.key === "Escape") closeMenu();
      }}
    >
      {mobileOpen && (
        <button
          className="sidebar-scrim"
          tabIndex={-1}
          onClick={closeMenu}
          aria-label="Tutup menu"
        />
      )}
      <aside
        id="dashboard-sidebar"
        className={`dashboard-sidebar ${mobileOpen ? "mobile-open" : "max-[900px]:invisible"}`}
      >
        <div className="dash-brand">
          <span className="brand-mark">S</span>
          <div>
            SIRFANI <b>KOS</b>
            <small>{title}</small>
          </div>
          <button
            ref={closeButton}
            aria-label="Tutup menu dasbor"
            className="min-h-11 min-w-11"
            onClick={closeMenu}
          >
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label={title}>
          {menus.map((menu) => {
            const active = isMenuActive(menu.path);
            return (
              <button
                key={menu.path}
                aria-current={active ? "page" : undefined}
                className={`${active ? "active" : ""} !text-sm focus-visible:!outline-yellow-300`}
                onClick={() => {
                  navigate(menu.path);
                  if (mobileOpen) closeMenu();
                }}
              >
                <Icon name={menu.icon} size={19} />
                <span>{menu.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="sidebar-user">
          <span>{initials}</span>
          <div>
            <strong className="!text-sm">{displayName}</strong>
            <small className="!text-sm">
              {role === "owner" ? "Pemilik kos" : "Kamar 101"}
            </small>
          </div>
        </div>
      </aside>
      <div className="dashboard-main">
        <header className="dashboard-topbar">
          <button
            ref={menuButton}
            className="dash-menu-button min-h-11 min-w-11"
            aria-label="Buka menu dasbor"
            aria-expanded={mobileOpen}
            aria-controls="dashboard-sidebar"
            onClick={() => setMobileOpen(true)}
          >
            <Icon name="menu" />
          </button>
          <div className="topbar-date">
            <span className="topbar-role-dot" />
            <span>{dateLabel()}</span>
          </div>
          <div className="topbar-actions">
            <button type="button" className="topbar-site-btn" onClick={() => navigate("/")}>
              Lihat situs <Icon name="chevron" size={14} />
            </button>
            <button type="button" className="topbar-logout-btn" onClick={handleLogout}>
              Keluar
            </button>
          </div>
        </header>
        <main className="dashboard-content [overflow-wrap:anywhere] [&_p]:!text-sm [&_small]:!text-sm [&_label]:!text-sm [&_input]:!min-h-11 [&_input]:!text-sm [&_input[type=checkbox]]:!min-h-0 [&_select]:!min-h-11 [&_select]:!text-sm [&_textarea]:!text-sm [&_td]:!text-sm [&_th]:!text-sm [&_dt]:!text-sm [&_dd]:!text-sm [&_.badge]:!text-xs [&_.table-actions_button]:min-h-11 [&_.table-actions_button]:!text-sm [&_.action-link]:min-h-11 [&_.action-link]:!text-sm [&_.filter-tabs_button]:min-h-11 [&_.filter-tabs_button]:!text-sm [&_.panel-title_h2]:!text-base [&_.dash-panel_label]:!text-sm [&_.history-card_h3]:!text-sm [&_.complaint-list_strong]:!text-sm [&_.master-detail]:max-lg:grid-cols-1 [&_.tenant-cards]:max-[1100px]:grid-cols-2 [&_.tenant-cards]:max-sm:grid-cols-1">
          {children}
        </main>
      </div>
    </div>
  );
}
