import { createContext, ReactNode, useCallback, useContext, useRef, useState } from "react";

type ToastContextValue = {
  toast: string;
  notify: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue>({
  toast: "",
  notify: () => {},
});

/** Manages transient feedback toast messages across all routes. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState("");
  const timerRef = useRef<number | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToast("");
      timerRef.current = null;
    }, 3200);
  }, []);

  return <ToastContext.Provider value={{ toast, notify }}>{children}</ToastContext.Provider>;
}

export const useToast = () => useContext(ToastContext);
