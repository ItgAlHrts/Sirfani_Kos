import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "@/layouts/AuthLayout";
import PublicLayout from "@/layouts/PublicLayout";
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import BookingPage from "@/pages/public/BookingPage";
import HomePage from "@/pages/public/HomePage";
import RoomDetailPage from "@/pages/public/RoomDetailPage";
import RoomsPage from "@/pages/public/RoomsPage";
import ProtectedRoute from "@/routes/ProtectedRoute";

const OwnerLayout = lazy(() => import("@/layouts/OwnerLayout"));
const TenantLayout = lazy(() => import("@/layouts/TenantLayout"));

const OwnerLoginPage = lazy(() => import("@/pages/owner/OwnerLoginPage"));
const OwnerOverviewPage = lazy(() => import("@/pages/owner/OwnerOverviewPage"));
const OwnerRoomsPage = lazy(() => import("@/pages/owner/OwnerRoomsPage"));
const OwnerBookingsPage = lazy(() => import("@/pages/owner/OwnerBookingsPage"));
const OwnerTenantsPage = lazy(() => import("@/pages/owner/OwnerTenantsPage"));
const OwnerBillsPage = lazy(() => import("@/pages/owner/OwnerBillsPage"));
const OwnerAnnouncementsPage = lazy(() => import("@/pages/owner/OwnerAnnouncementsPage"));
const OwnerComplaintsPage = lazy(() => import("@/pages/owner/OwnerComplaintsPage"));
const OwnerProfilePage = lazy(() => import("@/pages/owner/OwnerProfilePage"));

const TenantOverviewPage = lazy(() => import("@/pages/tenant/TenantOverviewPage"));
const TenantRoomPage = lazy(() => import("@/pages/tenant/TenantRoomPage"));
const TenantBillsPage = lazy(() => import("@/pages/tenant/TenantBillsPage"));
const TenantAnnouncementsPage = lazy(() => import("@/pages/tenant/TenantAnnouncementsPage"));
const TenantComplaintsPage = lazy(() => import("@/pages/tenant/TenantComplaintsPage"));
const TenantProfilePage = lazy(() => import("@/pages/tenant/TenantProfilePage"));

function RouteFallback() {
  return (
    <main className="page">
      <div className="container">
        <div className="dashboard-skeleton" role="status">
          <span className="sr-only">Memuat halaman…</span>
          <div>
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
    </main>
  );
}

/** Application route tree with role-protected and code-split Owner & Tenant portals. */
export default function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/rooms/:roomId" element={<RoomDetailPage />} />
          <Route
            path="/booking/:roomId"
            element={
              <ProtectedRoute allowedRoles={["tenant"]} loginPath="/login">
                <BookingPage />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/owner/login" element={<OwnerLoginPage />} />
        </Route>

        <Route
          path="/owner"
          element={
            <ProtectedRoute allowedRoles={["owner"]} loginPath="/owner/login">
              <OwnerLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<OwnerOverviewPage />} />
          <Route path="rooms" element={<OwnerRoomsPage />} />
          <Route path="bookings" element={<OwnerBookingsPage />} />
          <Route path="tenants" element={<OwnerTenantsPage />} />
          <Route path="bills" element={<OwnerBillsPage />} />
          <Route path="announcements" element={<OwnerAnnouncementsPage />} />
          <Route path="complaints" element={<OwnerComplaintsPage />} />
          <Route path="profile" element={<OwnerProfilePage />} />
        </Route>

        <Route
          path="/tenant"
          element={
            <ProtectedRoute allowedRoles={["tenant"]} loginPath="/login">
              <TenantLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<TenantOverviewPage />} />
          <Route path="room" element={<TenantRoomPage />} />
          <Route path="bills" element={<TenantBillsPage />} />
          <Route path="announcements" element={<TenantAnnouncementsPage />} />
          <Route path="complaints" element={<TenantComplaintsPage />} />
          <Route path="profile" element={<TenantProfilePage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
