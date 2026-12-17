import ToastBanner from "@/components/common/ToastBanner";
import { AuthProvider } from "@/context/AuthContext";
import { DemoProvider } from "@/context/DemoContext";
import { ToastProvider } from "@/context/ToastContext";
import AppRoutes from "@/routes/AppRoutes";

/** Root application component assembling auth, demo data, routes, and toast feedback. */
export default function App() {
  return (
    <AuthProvider>
      <DemoProvider>
        <ToastProvider>
          <div className="app">
            <AppRoutes />
            <ToastBanner />
          </div>
        </ToastProvider>
      </DemoProvider>
    </AuthProvider>
  );
}
