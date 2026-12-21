import { createPortal } from "react-dom";
import { cn } from "../libs/utils";
import { X } from "lucide-react";
import { useEffect } from "react";

interface DialogPropInterface {
  open?: any;
  onClose?: any;
  title?: any;
  description?: any;
  children?: any;
  className?: any;
}

export const Dialog = ({
  open,
  onClose,
  title,
  description,
  children,
  className,
}: DialogPropInterface) => {
  useEffect(() => {
    if (!open) {
      return;
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose?.();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-nb-ink/40" />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "relative z-10 w-full max-w-lg bg-nb-surface rounded-2xl overflow-y-auto max-h-[90vh]",
          className,
        )}
      >
        {(title || onClose) && (
          <div className="flex items-center justify-between gap-4 p-4 pb-2">
            <div>
              {title && <h3 className="nb-h3">{title}</h3>}
              {description && <p className="nb-p">{description}</p>}
            </div>
            <button type="button" onClick={onClose} className="nb-btn-icon">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        <div className="p-6 pt-2">{children}</div>
      </div>
    </div>,
    document.body,
  );
};

export const Drawer = ({ open, onClose, title, children }: any) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose?.();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-nb-ink/40 " onClick={onClose} />
      <div
        className={cn(
          "absolute right-0 top-0 h-full w-full max-w-md bg-nb-surface overflow-y-auto",
          // "transform transition-transform duration-300 ease-in-out",
          // open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-nb-surface/90 px-6 py-4 border-b border-nb-ink ">
          <h3 className="nb-h3">{title}</h3>
          <button type="button" onClick={onClose} className="nb-btn-icon">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>,
    document.body,
  );
};
