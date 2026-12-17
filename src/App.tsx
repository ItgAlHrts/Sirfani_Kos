import ToastBanner from "@/components/common/ToastBanner";
import { DemoProvider } from "@/context/DemoContext";
import { ToastProvider } from "@/context/ToastContext";
import AppRoutes from "@/routes/AppRoutes";

/** Root application component assembling global providers, routes, and toast feedback. */
export default function App() {
  return (
    <DemoProvider>
      <ToastProvider>
        <div className="app">
          <AppRoutes />
          <ToastBanner />
        </div>
      </ToastProvider>
    </DemoProvider>
  );
}
