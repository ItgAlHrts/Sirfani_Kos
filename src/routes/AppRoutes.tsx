import { Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "@/layouts/AuthLayout";
import OwnerLayout from "@/layouts/OwnerLayout";
import PublicLayout from "@/layouts/PublicLayout";
import TenantLayout from "@/layouts/TenantLayout";
import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import OwnerAnnouncementsPage from "@/pages/owner/OwnerAnnouncementsPage";
import OwnerBillsPage from "@/pages/owner/OwnerBillsPage";
import OwnerBookingsPage from "@/pages/owner/OwnerBookingsPage";
import OwnerComplaintsPage from "@/pages/owner/OwnerComplaintsPage";
import OwnerOverviewPage from "@/pages/owner/OwnerOverviewPage";
import OwnerProfilePage from "@/pages/owner/OwnerProfilePage";
import OwnerRoomsPage from "@/pages/owner/OwnerRoomsPage";
import OwnerTenantsPage from "@/pages/owner/OwnerTenantsPage";
import BookingPage from "@/pages/public/BookingPage";
import HomePage from "@/pages/public/HomePage";
import RoomDetailPage from "@/pages/public/RoomDetailPage";
import RoomsPage from "@/pages/public/RoomsPage";
import TenantAnnouncementsPage from "@/pages/tenant/TenantAnnouncementsPage";
import TenantBillsPage from "@/pages/tenant/TenantBillsPage";
import TenantComplaintsPage from "@/pages/tenant/TenantComplaintsPage";
import TenantOverviewPage from "@/pages/tenant/TenantOverviewPage";
import TenantProfilePage from "@/pages/tenant/TenantProfilePage";
import TenantRoomPage from "@/pages/tenant/TenantRoomPage";

/** Application route tree mapping public, auth, owner, and tenant views. */
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/rooms/:roomId" element={<RoomDetailPage />} />
        <Route path="/booking/:roomId" element={<BookingPage />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route path="/owner" element={<OwnerLayout />}>
        <Route index element={<OwnerOverviewPage />} />
        <Route path="rooms" element={<OwnerRoomsPage />} />
        <Route path="bookings" element={<OwnerBookingsPage />} />
        <Route path="tenants" element={<OwnerTenantsPage />} />
        <Route path="bills" element={<OwnerBillsPage />} />
        <Route path="announcements" element={<OwnerAnnouncementsPage />} />
        <Route path="complaints" element={<OwnerComplaintsPage />} />
        <Route path="profile" element={<OwnerProfilePage />} />
      </Route>

      <Route path="/tenant" element={<TenantLayout />}>
        <Route index element={<TenantOverviewPage />} />
        <Route path="room" element={<TenantRoomPage />} />
        <Route path="bills" element={<TenantBillsPage />} />
        <Route path="announcements" element={<TenantAnnouncementsPage />} />
        <Route path="complaints" element={<TenantComplaintsPage />} />
        <Route path="profile" element={<TenantProfilePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
