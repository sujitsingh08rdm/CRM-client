import {
  Building,
  ChevronRight,
  Coins,
  Download,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Trash,
  Trash2,
  TrendingUp,
  Trophy,
  Users,
  X,
} from "lucide-react";
import PageHeader from "../../../components/PageHeader";
import StatsTile from "../../../components/StatsTile";
import {
  LEAD_PRIORITIES,
  LEAD_SOURCES,
  LEAD_STAGES,
  PRIORITY_STYLES,
  STAGE_STYLES,
  type LeadPriority,
  type LeadStage,
} from "../../../libs/constants";
import LeadFilter, { filterLeads } from "./LeadFilter";
import LeadStageChip from "./LeadStageChip";
import LeadViewToggle from "./LeadViewToggle";
import useSWR, { mutate } from "swr";
import fetcher from "../../../libs/fetcher";
import FullScreenLoader from "../../../components/FullScreenLoader";
import NoDataFound from "../../../components/NoDataFound";
import { useMemo, useState } from "react";
import { cn, currency } from "../../../libs/utils";
import { Avatar } from "../../../components/Avatar";
import { Dropdown, DropdownItem } from "../Dropdown";
import { Badge } from "../../../components/Badge";
import moment from "moment";
import SortTh from "../../../components/SortTh";
import LeadFormDialog from "./LeadFormDialog";
import LeadDrawer from "./LeadDrawer";
import { toast } from "sonner";
import httpRequest from "../../../libs/http-request";
import ConfigDialog from "../../../components/ConfigDialog";

const Leads = () => {
  const { data, isLoading, error } = useSWR(["/api/leads", {}], fetcher);
  const [view, setView] = useState("table");
  const [selected, setSelected] = useState(() => new Set());
  const [sort, setSort] = useState({ key: "updatedAt", dir: "desc" });
  const [drawerLead, setDrawerLead] = useState(null);
  const [editing, setEditing] = useState({});
  const [formOpen, setFormOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    source: "",
    search: "",
  });
  const [toDelete, setToDelete] = useState<null | any>(null);
  const [bulkOpen, setBulkOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const openEdit = (lead: any) => {
    setEditing(lead);
    setFormOpen(true);
  };

  const filtered = useMemo(() => {
    return filterLeads(data?.leads ?? [], filters);
  }, [data?.leads, filters]);

  const sorted = useMemo(() => {
    const arr: any = [...filtered];
    const { key, dir } = sort;
    arr.sort((a: any, b: any) => {
      let av, bv;

      if (key === "name") {
        av = a.name?.toLowerCase() || "";
        bv = b.name?.toLowerCase() || "";
      } else if (key === "value") {
        av = a.value || 0;
        bv = b.value || 0;
      } else {
        av = new Date(a.updatedAt).getTime();
        bv = new Date(b.updatedAt).getTime();
      }
      if (av < bv) return dir === "asc" ? -1 : 1;
      if (av > bv) return dir === "asc" ? 1 : -1;

      return 0;
    });
    return arr;
  }, [filtered, sort]);

  const filtersActive =
    filters.priority || filters.status || filters.source || filters.search;

  const toggleSort = (key: any) =>
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: key === "name" ? "asc" : "desc" },
    );

  const stageCounts = useMemo(() => {
    let counts: any = { All: data?.leads?.length || 0 };
    LEAD_STAGES.forEach((stage) => (counts[stage] = 0));
    (data?.leads || []).forEach(
      (lead: any) => (counts[lead.status] = (counts[lead.status] || 0) + 1),
    );

    return counts;
  }, [data?.leads]);

  const kpis = useMemo(() => {
    const list = data?.leads || [];
    const open = list.filter(
      (lead: any) => lead.status !== "Won" && lead.status !== "Lost",
    );
    const openValue = open.reduce(
      (acc: any, curr: any) => acc + (curr.value || 0),
      0,
    );

    const wonValue = list
      .filter((lead: any) => lead.status === "Won")
      .reduce((acc: any, curr: any) => acc + (curr.value || 0), 0);

    const total = list.reduce(
      (acc: any, curr: any) => acc + (curr.value || 0),
      0,
    );
    return {
      count: list.length,
      openValue,
      wonValue,
      avg: list.length ? Math.round(total / list.length) : 0,
    };
  }, [data?.leads]);

  if (isLoading) {
    return <FullScreenLoader size="medium" />;
  }

  if (error) {
    return (
      <NoDataFound
        title="Something went Wrong"
        description={JSON.stringify(error.message)}
      />
    );
  }

  const allVisibleSelected =
    sorted.length > 0 && sorted.every((lead: any) => selected.has(lead._id));

  const toggleAll = () => {
    setSelected(
      allVisibleSelected
        ? new Set()
        : new Set(sorted.map((lead: any) => lead._id)),
    );
  };

  const toggleRow = (id: any) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const confirmDelete = async () => {
    setDeleting(true);
    if (!toDelete) {
      return;
    }
    try {
      const { data } = await httpRequest.delete(`/api/leads/${toDelete._id}`);
      if (data.success) {
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
      mutate(["/api/leads", {}]);
      setToDelete(null);
      setDrawerLead(null);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setDeleting(false);
    }
  };

  const confirmBulkDelete = async () => {
    setDeleting(true);
    try {
      await Promise.all(
        [...selected].map((id) => httpRequest.delete(`/api/leads/${id}`)),
      );
      toast.success(`${selected.size} leads deleted`);
      setBulkOpen(false);
      mutate(["/api/leads", {}]);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* header actions */}
      <PageHeader title="Leads" subtitle="Track and qualify every opportuinity">
        <button className="nb-btn-primary shadow-none h-12">
          <Download size={20} /> Export
        </button>
        <button
          onClick={() => setFormOpen(true)}
          className="nb-btn shadow-none h-12"
        >
          <Plus size={20} />
          Add lead
        </button>
      </PageHeader>
      {/* KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Cards */}
        <StatsTile label="Leads" value={kpis.count} icon={Users} />
        <StatsTile
          label="Open pipeline"
          value={currency(kpis.openValue)}
          icon={TrendingUp}
        />
        <StatsTile
          label="Won value"
          value={currency(kpis.wonValue)}
          icon={Trophy}
        />
        <StatsTile
          label="Avg Deal Size"
          value={currency(kpis.avg)}
          icon={Coins}
        />
      </div>
      {/* Toolbar */}
      <div className="nb-card-flat space-y-4 p-4">
        {/* Search and filter */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2" />
            <input
              value={filters.search}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, search: e.target.value }))
              }
              className="nb-input pl-10"
              placeholder="search by name, email or company..."
            />
          </div>
          <div className="grid grid-cols-2 lg:flex gap-2">
            <LeadFilter
              options={LEAD_PRIORITIES}
              onChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  priority: value,
                }))
              }
              all="All priority"
              value={filters.priority}
            />
            <LeadFilter
              options={LEAD_SOURCES}
              onChange={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  source: value,
                }))
              }
              all="All sources"
              value={filters.source}
            />
          </div>
        </div>
        {/* Stage Quick filter & Chips */}
        <div className="flex flex-wrap items-center gap-2">
          {/* .chips */}
          <LeadStageChip
            active={!filters.status}
            label="all"
            count={stageCounts.All}
            onClick={() => setFilters({ ...filters, status: "" })}
          />
          {LEAD_STAGES.map((stage) => (
            <LeadStageChip
              key={stage}
              label={stage}
              count={stageCounts[stage]}
              dot={STAGE_STYLES[stage].dot}
              active={filters.status === stage}
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  status: stage,
                }))
              }
            />
          ))}

          <div className="ml-auto flex items-center gap-2">
            {/* clear filters */}
            {filtersActive && (
              <button
                onClick={() =>
                  setFilters({
                    status: "",
                    priority: "",
                    source: "",
                    search: "",
                  })
                }
                className="nb-btn-sm flex text-rose-400 items-center cursor-pointer hover:bg-rose-400 hover:text-nb-ink"
              >
                <X />
                Clear
              </button>
            )}
            <span className="text-xs text-nb-accent">
              <span className="font-semibold text-nb-ink">
                {filtered.length}{" "}
              </span>
              of {data?.leads?.length ?? 0}
            </span>
            {/* change view */}
            <LeadViewToggle view={view} onChange={setView} />
          </div>
        </div>
      </div>
      {/* Show leads in table or grid */}
      {sorted.length === 0 ? (
        <NoDataFound
          title="No Leads Found"
          description={
            filtersActive
              ? "No leads match your selected filters."
              : "You haven't added any leads yet."
          }
        />
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {sorted.map((lead: any) => {
            const stage =
              STAGE_STYLES[lead.status as LeadStage] || STAGE_STYLES.New;

            return (
              <div
                key={lead._id}
                className={cn(
                  "nb-card-flat cursor-pointer",
                  selected.has(lead._id)
                    ? "border-nb-ink ring-2 ring-nb-ink"
                    : "border-nb-muted",
                )}
                onClick={() => setDrawerLead(lead)}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={lead.name} size="md" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{lead.name}</p>
                      <p className="flex items-center gap-1 truncate text-xs">
                        <Building className="h-4 w-4 shrink-0" />
                        {lead.company || lead.email || "-"}
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-1.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={selected.has(lead._id)}
                      onChange={() => toggleRow(lead._id)}
                      className="nb-check h-4 w-4 rounded border-line accent-brand-600"
                      aria-label={`Select ${lead.name}`}
                    />
                    <Dropdown
                      trigger={
                        <button className="rounded-lg p-1.5 text-ink-soft transition hover:bg-surface-muted">
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      }
                    >
                      <DropdownItem onClick={() => openEdit(lead)}>
                        <Pencil className="h-4 w-4" /> Edit
                      </DropdownItem>
                      <DropdownItem danger onClick={() => setToDelete(lead)}>
                        <Trash2 className="h-4 w-4" /> Delete
                      </DropdownItem>
                    </Dropdown>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Badge className={stage.badge} dot={stage.dot}>
                    {lead.status}
                  </Badge>
                  <Badge
                    className={PRIORITY_STYLES[lead.priority as LeadPriority]}
                  >
                    {lead.priority}
                  </Badge>
                  <Badge>{lead.source}</Badge>
                </div>
                <div className="mt-4 flex items-center justify-between border-t pt-4">
                  <div className="flex gap-2 items-center">
                    <p className="text-xs text-nb-muted">Deal Value</p>
                    <p className="text-xl font-bold text-nb-ink">
                      {currency(lead.value)}
                    </p>
                  </div>
                  <span>
                    {moment(lead.updatedAt).format("hh:mm a, DD MMM,YY")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="nb-card-flat overflow-hidden">
          <div className="overflow-x-auto">
            <table className="text-base w-full">
              <thead className="border-b border-nb-line">
                <tr className="text-left text-xs uppercase tracking-wide">
                  <th className="w-12 pl-6">
                    <input
                      type="checkbox"
                      checked={allVisibleSelected}
                      onChange={toggleAll}
                      className="h-4 w-4 nb-check rounded"
                      aria-label="Select all"
                    />
                  </th>
                  <SortTh
                    label="Lead"
                    k="name"
                    sort={sort}
                    onSort={toggleSort}
                  />
                  <th className="font-medium px-6 py-3.5">Stage</th>
                  <th className="font-medium px-6 py-3.5">Priority</th>
                  <th className="font-medium px-6 py-3.5">Source</th>
                  <SortTh
                    label="Value"
                    k="value"
                    sort={sort}
                    align="right"
                    onSort={toggleSort}
                  />
                  <SortTh
                    label="Updated"
                    k="updatedAt"
                    sort={sort}
                    onSort={toggleSort}
                  />
                  <th className="font-medium px-6 py-3.5" />
                </tr>
              </thead>
              <tbody>
                {sorted.map((lead: any) => {
                  const stage =
                    STAGE_STYLES[lead.status as LeadStage] || STAGE_STYLES.New;
                  const isSel = selected.has(lead._id);

                  return (
                    <tr
                      key={lead._id}
                      className={cn(
                        "group cursor-pointer border-b border-b-nb-line text-left",
                        isSel
                          ? "bg-nb-select"
                          : "bg-nb-surface hover:bg-nb-select/70",
                      )}
                      onClick={() => setDrawerLead(lead)}
                    >
                      <td className="pl-6" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isSel}
                          onChange={() => toggleRow(lead._id)}
                          className="h-4 w-4 nb-check rounded"
                        />
                      </td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-2">
                          <Avatar name={lead.name} size="sm" />
                          <div>
                            <p className="text-md font-semibold">{lead.name}</p>
                            <p className="text-sm">
                              {lead.company || lead.email || "-"}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3.5">
                        <Badge className={stage.badge} dot={stage.dot}>
                          {lead.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-3.5">
                        <Badge
                          className={
                            PRIORITY_STYLES[lead.priority as LeadPriority]
                          }
                        >
                          {lead.priority}
                        </Badge>
                      </td>
                      <td className="px-6 py-3.5">
                        <Badge>{lead.source}</Badge>
                      </td>
                      <td className="px-6 py-3.5 text-right font-semibold">
                        {currency(lead.value)}
                      </td>
                      <td className="px-6 py-3.5">
                        {moment(lead.updatedAt).format("hh:mm a, DD MMM,YY")}
                      </td>
                      <td
                        className="px-6 py-3.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex items-center justify-end gap-1">
                          <ChevronRight className="h-4 w-4 text-nb-ink/0 group-hover:text-nb-ink/70" />
                          <Dropdown
                            trigger={
                              <button className="rounded-lg p-1.5 transition cursor-pointer hover:text-nb-ink/90 hover:ring">
                                <MoreHorizontal className="h-4 w-4" />
                              </button>
                            }
                          >
                            <DropdownItem onClick={() => openEdit(lead)}>
                              <Pencil className="h-4 w-4" /> Edit
                            </DropdownItem>
                            <DropdownItem
                              danger
                              onClick={() => setToDelete(lead)}
                            >
                              <Trash2 className="h-4 w-4" /> Delete
                            </DropdownItem>
                          </Dropdown>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {/* buld action bar in floating menu */}
      {selected.size > 0 && (
        <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 bg-nb-select p-3 nb-card-flat px-4 py-2">
          <span className="pl-2 text-sm font-medium text-nb-ink">
            {selected.size} selected
          </span>
          <button
            onClick={() => setSelected(new Set())}
            className="transition cursor-pointer hover:text-rose-400 text-sm text-nb-muted"
          >
            Clear
          </button>
          <button
            onClick={() => setBulkOpen(true)}
            className="flex items-center nb-btn-sm cursor-pointer hover:bg-rose-400"
          >
            <Trash className="w-5 h-5" />
            {"Delete"}
          </button>
        </div>
      )}

      {/* add /edit form for lead */}
      <LeadFormDialog
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing({});
        }}
        lead={editing}
      />

      <LeadDrawer
        open={Boolean(drawerLead)}
        lead={drawerLead}
        onClose={() => {
          setDrawerLead(null);
        }}
        onEdit={openEdit}
        onDelete={setToDelete}
      />

      {/* Confirm Delete Dialog */}
      <ConfigDialog
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        loading={deleting}
        description={`"${toDelete?.name}" will be permanently removed.`}
      />

      <ConfigDialog
        open={bulkOpen}
        onClose={() => setBulkOpen(false)}
        onConfirm={confirmBulkDelete}
        loading={deleting}
        title={`Delete ${selected.size} leads?`}
        description={`"${toDelete?.name}" will be permanently removed.`}
      />
    </div>
  );
};

export default Leads;
