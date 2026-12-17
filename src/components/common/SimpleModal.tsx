import { ReactNode, useEffect, useRef } from "react";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

type SimpleModalProps = {
  title: string;
  copy: string;
  close: () => void;
  confirm: (form: FormData) => void;
  children?: ReactNode;
  confirmLabel?: string;
};

/** Accessible modal dialog backed by the native <dialog> element. */
export default function SimpleModal({
  title,
  copy,
  close,
  confirm,
  children,
  confirmLabel = "Simpan",
}: SimpleModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      className="modal left-modal m-auto max-h-[90dvh] w-[calc(100%-32px)] overflow-auto backdrop:bg-slate-950/65 [&_p]:!text-sm"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          confirm(new FormData(e.currentTarget));
        }}
      >
        <button
          type="button"
          aria-label="Tutup dialog"
          className="modal-close grid size-11 place-items-center"
          onClick={close}
        >
          <Icon name="close" />
        </button>
        <h2 className="pr-10 text-xl font-bold">{title}</h2>
        <p>{copy}</p>
        {children}
        <div className="modal-actions">
          <Button variant="secondary" onClick={close}>
            Batal
          </Button>
          <Button variant="cta" type="submit">
            {confirmLabel}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
