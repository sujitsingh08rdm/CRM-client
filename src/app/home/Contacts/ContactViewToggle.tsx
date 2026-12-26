import { LayoutGrid, Table2 } from "lucide-react";
import { cn } from "../../../libs/utils";

interface ContactViewTogglePropInterface {
  view: string;
  onChange: (arg: any) => void;
}

const ContactViewToggle = ({
  view,
  onChange,
}: ContactViewTogglePropInterface) => {
  const options = [
    { value: "table", icon: Table2, label: "Table view" },
    { value: "grid", icon: LayoutGrid, label: "Card view" },
  ];

  return (
    <div className="flex items-center gap-1 rounded-full bg-nb-muted p-2">
      {options.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          title={label}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-full transition",
            view === value ? "bg-nb-select shadow-sm ring-2" : "bg-nb-muted",
          )}
        >
          <Icon />
        </button>
      ))}
    </div>
  );
};

export default ContactViewToggle;
