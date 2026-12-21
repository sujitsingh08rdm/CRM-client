import { Dialog } from "./Dialog";
import { AlertTriangle } from "lucide-react";

const ConfigDialog = ({
  open,
  onClose,
  title = "Are you sure?",
  description,
  confirmLabel = "Delete",
  loading = false,
  onConfirm,
}: any) => {
  return (
    <Dialog open={open} onClose={onClose} className="max-w-md">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
        {description && <p className="mt-1.5 text-sm">{description}</p>}
        <div className="mt-6 w-full flex items-center justify-center gap-2">
          <button className="nb-btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="nb-btn-danger shadow-none"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </Dialog>
  );
};

export default ConfigDialog;
