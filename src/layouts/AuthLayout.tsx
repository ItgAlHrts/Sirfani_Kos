import { Outlet } from "react-router-dom";

/** Minimal standalone layout wrapper for authentication pages (Login, Register). */
export default function AuthLayout() {
  return <Outlet />;
}
