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
    // Status nhi hai means true, fir || left pe hi ruk jayega aut true return ho jayega, so kuch filter nhi hoga, if status hoga kuch bhi then wo condition pe jayega and return hoga (jaha pe lead ka status selected status ke barabar ho)
    const matchesStatus = !status || lead.status === status;

    const matchesPriority = !priority || lead.priority === priority;
    const matchesSource = !source || lead.source === source;

    //query nhi matlab true, fir name pe check if match nhi kiya then company pe if fir bhi match nhi kiya fir email pe. agar koi match karta matlab true wahi se retur
    const matchesSearch =
      !query ||
      lead.name?.toLowerCase().includes(query) ||
      lead.company?.toLowerCase().includes(query) ||
      lead.email?.toLowerCase().includes(query);

    // matlab koi filter nhi laga hai status pe mlatb ki true, fir && right side ko short circuit kar dega, agar koi status pe filter laga ho toh wo bhi returned value pe filter karega priority ke sath, kyuki false value toh dikhega hi nhi(short ciruit hi nhi karega)
    // agar tino correct honge tabhi resutanant value milega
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
