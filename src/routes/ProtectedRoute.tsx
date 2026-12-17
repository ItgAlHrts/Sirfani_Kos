import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import type { UserRole } from "@/services/authService";

type ProtectedRouteProps = {
  allowedRoles: UserRole[];
  loginPath?: string;
  children: ReactNode;
};

/** Blocks unauthenticated or wrong-role access to private routes. */
export default function ProtectedRoute({
  allowedRoles,
  loginPath = "/login",
  children,
}: ProtectedRouteProps) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <main className="page">
        <div className="container">
          <div className="dashboard-skeleton" role="status">
            <span className="sr-only">Memeriksa sesi pengguna…</span>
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

  if (!user) {
    return <Navigate to={loginPath} replace state={{ from: location.pathname }} />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === "owner" ? "/owner" : "/tenant"} replace />;
  }

  return <>{children}</>;
}
