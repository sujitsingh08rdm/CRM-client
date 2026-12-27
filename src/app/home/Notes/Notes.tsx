import { useEffect, useMemo, useState } from "react";
import FullScreenLoader from "../../../components/FullScreenLoader";
import NoDataFound from "../../../components/NoDataFound";
import PageHeader from "../../../components/PageHeader";
import {
  FileText,
  Link2,
  MoreHorizontal,
  Pencil,
  Pin,
  PinOff,
  Plus,
  Search,
  StickyNote,
  Trash2,
  X,
} from "lucide-react";
import StatsTile from "../../../components/StatsTile";
import NoteFilterChip from "./NoteFilterChip";
import { cn } from "../../../libs/utils";
import { Badge } from "../../../components/Badge";
import moment from "moment";
import { Dropdown, DropdownItem } from "../Dropdown";
import NoteFormDialog from "./NoteFormDialog";
import fetcher from "../../../libs/fetcher";
import useSWR, { mutate } from "swr";
import ConfigDialog from "../../../components/ConfigDialog";
import httpRequest from "../../../libs/http-request";
import { toast } from "sonner";

export const sampleNotes = [
  {
    _id: "note001",
    content:
      "Follow up regarding the enterprise CRM proposal. Client requested updated pricing and implementation timeline.",
    lead: {
      _id: "lead001",
      name: "Rahul Sharma",
      email: "rahul@techvision.com",
      company: "TechVision Solutions",
    },
    contact: {
      _id: "contact001",
      name: "Rahul Sharma",
      email: "rahul@techvision.com",
      company: "TechVision Solutions",
    },
    pinned: true,
    createdAt: "2026-12-20T10:30:00.000Z",
    updatedAt: "2026-12-20T10:30:00.000Z",
  },
  {
    _id: "note002",
    content:
      "Discussed the project requirements. They are interested in integrating our platform with their existing ERP system.",
    lead: {
      _id: "lead002",
      name: "Priya Verma",
      email: "priya@cloudnine.com",
      company: "CloudNine Technologies",
    },
    contact: null,
    pinned: false,
    createdAt: "2026-12-21T08:15:00.000Z",
    updatedAt: "2026-12-21T08:15:00.000Z",
  },
  {
    _id: "note003",
    content:
      "Contact prefers communication through email. Schedule a product demo next week.",
    lead: null,
    contact: {
      _id: "contact002",
      name: "Amit Patel",
      email: "amit@nextgen.io",
      company: "NextGen Innovations",
    },
    pinned: true,
    createdAt: "2026-12-21T12:45:00.000Z",
    updatedAt: "2026-12-22T09:00:00.000Z",
  },
  {
    _id: "note004",
    content:
      "Client has requested a customized dashboard with advanced reporting and analytics.",
    lead: {
      _id: "lead003",
      name: "Sneha Gupta",
      email: "sneha@brightpath.com",
      company: "BrightPath Consulting",
    },
    contact: null,
    pinned: false,
    createdAt: "2026-12-22T06:20:00.000Z",
    updatedAt: "2026-12-22T06:20:00.000Z",
  },
  {
    _id: "note005",
    content:
      "Had an introductory call. Client is evaluating multiple CRM solutions before making a decision.",
    lead: null,
    contact: {
      _id: "contact003",
      name: "Vikram Mehta",
      email: "vikram@infratech.com",
      company: "InfraTech Systems",
    },
    pinned: false,
    createdAt: "2026-12-23T11:00:00.000Z",
    updatedAt: "2026-12-23T11:00:00.000Z",
  },
  {
    _id: "note006",
    content:
      "Budget approved for the initial phase. Waiting for the signed agreement from the finance department.",
    lead: {
      _id: "lead004",
      name: "Ananya Roy",
      email: "ananya@pixelworks.com",
      company: "PixelWorks Studio",
    },
    contact: {
      _id: "contact004",
      name: "Ananya Roy",
      email: "ananya@pixelworks.com",
      company: "PixelWorks Studio",
    },
    pinned: true,
    createdAt: "2026-12-23T14:30:00.000Z",
    updatedAt: "2026-12-24T08:30:00.000Z",
  },
  {
    _id: "note007",
    content:
      "Follow-up reminder: Share the revised quotation and technical documentation.",
    lead: {
      _id: "lead005",
      name: "Karan Malhotra",
      email: "karan@websphere.com",
      company: "WebSphere Digital",
    },
    contact: null,
    pinned: false,
    createdAt: "2026-12-24T09:10:00.000Z",
    updatedAt: "2026-12-24T09:10:00.000Z",
  },
  {
    _id: "note008",
    content:
      "Interested in the premium subscription. Requested details about annual billing and available discounts.",
    lead: null,
    contact: {
      _id: "contact005",
      name: "Neha Kapoor",
      email: "neha@finedge.com",
      company: "FinEdge Financial",
    },
    pinned: false,
    createdAt: "2026-12-25T07:40:00.000Z",
    updatedAt: "2026-12-25T07:40:00.000Z",
  },
  {
    _id: "note009",
    content:
      "Technical discussion completed successfully. Integration feasibility confirmed by the engineering team.",
    lead: {
      _id: "lead006",
      name: "Arjun Nair",
      email: "arjun@datasync.com",
      company: "DataSync Labs",
    },
    contact: {
      _id: "contact006",
      name: "Arjun Nair",
      email: "arjun@datasync.com",
      company: "DataSync Labs",
    },
    pinned: false,
    createdAt: "2026-12-26T10:00:00.000Z",
    updatedAt: "2026-12-26T10:00:00.000Z",
  },
  {
    _id: "note010",
    content:
      "Important: Client expects the final proposal before the end of this month. Prioritize this opportunity.",
    lead: {
      _id: "lead007",
      name: "Riya Das",
      email: "riya@startuphub.com",
      company: "StartupHub",
    },
    contact: null,
    pinned: true,
    createdAt: "2026-12-27T05:30:00.000Z",
    updatedAt: "2026-12-27T05:30:00.000Z",
  },
];

function Notes() {
  const { data: leadsData } = useSWR(["/api/leads", {}], fetcher);
  const { data, isLoading, error } = useSWR(["/api/notes", {}], fetcher);

  const [notes, setNotes] = useState<any>(null);
  const [leads, setLeads] = useState<any>(null);

  const [filters, setFilters] = useState("all");
  const [search, setSearch] = useState("");

  const [editing, setEditing] = useState({});
  const [formOpen, setFormOpen] = useState(false);

  const [deleting, setDeleting] = useState(false);
  const [toDelete, setToDelete] = useState<any | null>(null);

  useEffect(() => {
    setLeads(leadsData && leadsData.leads);
    if (data && data.notes) {
      setNotes(data.notes);
    }
  }, [data]);

  console.log(notes);

  const kpis = useMemo(() => {
    const list = notes || [];
    return {
      total: list.length,
      pinned: list.filter((n: any) => n.pinned).length,
      linked: list.filter((n: any) => n.lead || n.contact).length,
      unlinked: list.filter((n: any) => !n.lead && !n.contact).length,
    };
  }, [notes]);

  const chipCounts = useMemo(
    () => ({
      all: kpis.total,
      pinned: kpis.pinned,
      linked: kpis.linked,
      unlinked: kpis.unlinked,
    }),
    [kpis],
  );

  const filtered = useMemo(() => {
    if (!notes) return [];
    let list = notes;

    // Quick-filter chip
    if (filters === "pinned") list = list.filter((n: any) => n.pinned);
    else if (filters === "linked")
      list = list.filter((n: any) => n.lead || n.contact);
    else if (filters === "unlinked")
      list = list.filter((n: any) => !n.lead && !n.contact);

    // Content search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((n: any) => n.content?.toLowerCase().includes(q));
    }

    return list;
  }, [notes, filters, search]);

  const clearAll = () => {
    setSearch("");
    setFilters("all");
  };

  const handleTogglePin = async (note: any) => {
    try {
      await httpRequest.put(`/api/notes/${note._id}`, {
        pinned: !note.pinned,
      });
      toast.success(note.pinned ? "Note unpinned" : "Note pinned");
      mutate(["/api/notes", {}]);
    } catch (err: any) {
      toast.error(err.message ?? "Could not update note");
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await httpRequest.delete(`/api/notes/${toDelete._id}`);
      toast.success("Task deleted");
      setToDelete(null);
      mutate(["/api/notes", {}]);
    } catch (err: any) {
      toast.error(err?.message ?? "Could not delete task");
    } finally {
      setDeleting(false);
    }
  };

  const isActive = search.trim() || filters !== "all";

  if (isLoading) {
    return <FullScreenLoader size="medium" />;
  }

  if (error) {
    return (
      <NoDataFound
        title="Something went Wrong"
        description={JSON.stringify(error)}
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* page header */}
      <PageHeader
        title="Notes"
        subtitle="Capture context across your deals and contacts."
      >
        <button className="nb-btn" onClick={() => setFormOpen(true)}>
          <Plus className="w-4 h-4" /> New Note
        </button>
      </PageHeader>
      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatsTile icon={StickyNote} label="Total notes" value={kpis.total} />
        <StatsTile icon={Pin} label="Pinned" value={kpis.pinned} />
        <StatsTile icon={Link2} label="Linked" value={kpis.linked} />
        <StatsTile icon={FileText} label="Unlinked" value={kpis.unlinked} />
      </div>
      {/* Toolbar searcha nd filter */}
      <div className="nb-card-flat space-y-4 p-4">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="nb-input pl-10"
            placeholder="search notes.."
          />
        </div>
        {/*  */}
        <div className="flex flex-wrap items-center gap-2">
          <NoteFilterChip
            label="All"
            count={chipCounts.all}
            active={filters === "all"}
            onClick={() => setFilters("all")}
          />
          <NoteFilterChip
            label="Pinned"
            count={chipCounts.pinned}
            active={filters === "pinned"}
            onClick={() => setFilters("pinned")}
          />
          <NoteFilterChip
            label="Linked"
            count={chipCounts.linked}
            active={filters === "linked"}
            onClick={() => setFilters("linked")}
          />
          <NoteFilterChip
            label="All"
            count={chipCounts.unlinked}
            active={filters === "unlinked"}
            onClick={() => setFilters("unlinked")}
          />

          {/* clear filter */}
          <div className="ml-auto flex items-center gap-3">
            {isActive && (
              <button
                className="flex items-center gap-1 cursor-pointer hover:font-semibold hover:text-rose-400"
                onClick={() => clearAll()}
              >
                <X className="h-3.5 w-3.5" /> Clear
              </button>
            )}
            <span className="text-sm text-ink-soft">
              <span className="font-semibold text-ink">{filtered.length} </span>
              of {notes?.length ?? 0}
            </span>
          </div>
        </div>
      </div>
      {/* Grid / */}

      {filtered.length === 0 ? (
        <NoDataFound
          title="No Contacts Added"
          description={
            isActive
              ? "No notes match your selected filters."
              : "You haven't added any notes yet."
          }
        />
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((note: any) => {
            const entity = note.lead ?? note.contact ?? null;

            return (
              <div
                className={cn(
                  "break-inside-avoid relative flex flex-col gap-3 rounded-2xl bg-nb-surface p-4 border border-nb-line transition",
                  note.pinned && "ring-1 ring-offset-nb-line",
                )}
                key={note._id}
              >
                {/* Pinned accent strip */}
                {note.pinned && (
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-linear-to-r from-nb-ink to-nb-muted" />
                )}
                {/* pinned icon badge */}
                {note.pinned && (
                  <span className="absolute right-4 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-nb-ink text-nb-surface">
                    <Pin className="h-3.5 w-3.5" aria-label="Pinned" />
                  </span>
                )}

                {/* Note content */}
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-nb-ink pr-6">
                  {note.content}
                </p>

                {/* Footer: linked chip + timestamp + actions */}
                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    {entity && (
                      <Badge className="inline-flex items-center gap-1 bg-brand-50 text-brand-700 border-brand-100 text-xs font-medium max-w-[160px] truncate">
                        <Link2 className="h-3 w-3 shrink-0" />
                        <span className="truncate">{entity.name}</span>
                      </Badge>
                    )}
                    <span className="text-xs text-ink-soft">
                      {moment(note.createdAt).format("hh:mm a, DD MMM, YYYY")}
                    </span>
                  </div>
                  {/* Overflow menu */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0"
                  >
                    <Dropdown
                      trigger={
                        <button
                          className="rounded-lg p-1.5 text-ink-soft transition hover:bg-surface-muted"
                          aria-label="Note options"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                      }
                    >
                      <DropdownItem onClick={() => handleTogglePin(note)}>
                        {note.pinned ? (
                          <>
                            <PinOff className="h-4 w-4" /> Unpin
                          </>
                        ) : (
                          <>
                            <Pin className="h-4 w-4" /> Pin
                          </>
                        )}
                      </DropdownItem>
                      <DropdownItem
                        onClick={() => {
                          setFormOpen(true);
                          setEditing(note);
                        }}
                      >
                        <Pencil className="h-4 w-4" /> Edit
                      </DropdownItem>
                      <DropdownItem danger onClick={() => setToDelete(note)}>
                        <Trash2 className="h-4 w-4" /> Delete
                      </DropdownItem>
                    </Dropdown>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* add / edit dialog */}
      <NoteFormDialog
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing({});
        }}
        note={editing}
        leads={leads}
      />

      {/* Delete confirmation */}
      <ConfigDialog
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Delete this note?"
        description={`"${toDelete?._id}" will be permanently removed.`}
        confirmLabel="Delete note"
      />
    </div>
  );
}

export default Notes;
