import { Link } from "react-router";
import { cn } from "../../../libs/utils";
import { ArrowUpRight } from "lucide-react";

const DashboardSectionHeading = ({
  title,
  subtitle,
  to,
  icon: Icon,
  action,
  className,
}: any) => {
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <div className="flex items-center gap-4">
        {Icon && (
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-nb-surface text-nb-ink/80">
            <Icon className="h-4 w-4" />
          </div>
        )}
        <div>
          <h3 className="nb-h3">{title}</h3>
          {subtitle && <p className="text-sm text-nb-ink/80">{subtitle}</p>}
        </div>
      </div>
      {action ??
        (to ? (
          <Link className="nb-btn-ghost" to={to}>
            <ArrowUpRight className="h-[18px] w-[18px]" />
          </Link>
        ) : null)}
    </div>
  );
};

export default DashboardSectionHeading;
