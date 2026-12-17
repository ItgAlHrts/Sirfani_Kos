import Icon from "@/components/common/Icon";
import { useToast } from "@/context/ToastContext";

/** Global floating notification toast rendered at the root of the application. */
export default function ToastBanner() {
  const { toast } = useToast();

  if (!toast) return null;

  return (
    <div className="toast" role="status">
      <span>
        <Icon name="check" size={17} />
      </span>
      {toast}
    </div>
  );
}
