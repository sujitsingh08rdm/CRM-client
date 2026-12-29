import { type ReactNode } from "react";

interface PageHeaderPropInterface {
  title: string;
  subtitle: string;
  children?: ReactNode;
}

const PageHeader = ({ title, subtitle, children }: PageHeaderPropInterface) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Lead title Left side */}
      <div>
        <h2 className="nb-h2 capitalize">{title}</h2>
        <p className="nb-p">{subtitle}</p>
      </div>
      {/* Functionality right side */}
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
};

export default PageHeader;
