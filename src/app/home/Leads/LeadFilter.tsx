import type { LeadPriority, LeadStage } from "../../../libs/constants";

interface LeadFilterPropInterface {
  value: string;
  onChange: (arg: any) => void;
  options: string[];
  all: string;
}

interface Lead {
  name: string;
  email?: string;
  company?: string;
  status: LeadStage;
  priority: LeadPriority;
  source: string;
}

interface LeadFilters {
  status: string;
  priority: string;
  source: string;
  search: string;
}

export const filterLeads = (leads: Lead[], filters: LeadFilters) => {
  const { status, priority, source, search } = filters;

  const query = search.trim().toLowerCase();

  return leads.filter((lead) => {
    const matchesStatus = !status || lead.status === status;
    const matchesPriority = !priority || lead.priority === priority;
    const matchesSource = !source || lead.source === source;

    const matchesSearch =
      !query ||
      lead.name?.toLowerCase().includes(query) ||
      lead.company?.toLowerCase().includes(query) ||
      lead.email?.toLowerCase().includes(query);

    return matchesStatus && matchesPriority && matchesSource && matchesSearch;
  });
};

const LeadFilter = ({
  value,
  onChange,
  options,
  all,
}: LeadFilterPropInterface) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="nb-select"
    >
      <option value="">{all}</option>
      {options.map((item: any) => (
        <option key={item} value={item}>
          {item}
        </option>
      ))}
    </select>
  );
};

export default LeadFilter;
