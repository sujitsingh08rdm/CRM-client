import { AlertTriangle, RefreshCw } from "lucide-react";

interface NoDataFoundProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

const NoDataFound = ({
  title = "No Data Found",
  description = "We couldn't find anything to display.",
  onRetry,
}: NoDataFoundProps) => {
  return (
    <div className="flex min-h-[300px] w-full items-center justify-center p-4">
      <div className="nb-card w-full max-w-md text-center">
        {/* Icon */}
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-nb border-3 border-nb-line bg-bad text-black shadow-nb">
          <AlertTriangle size={32} strokeWidth={2.5} />
        </div>

        {/* Status */}
        <span className="nb-badge-bad mb-3">ERROR OCCURRED</span>

        {/* Content */}
        <h2 className="nb-h3 mb-2">{title}</h2>

        <p className="nb-p-muted mx-auto mb-6 break-words">{description}</p>

        {/* Retry */}
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="nb-btn-primary nb-btn-block"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

export default NoDataFound;
