import {
  Building2,
  Download,
  Mail,
  MoreHorizontal,
  Pencil,
  Phone,
  Plus,
  Search,
  Star,
  Tag,
  Trash2,
  Users,
  X,
} from "lucide-react";
import PageHeader from "../../../components/PageHeader";
import StatsTile from "../../../components/StatsTile";
import { useEffect, useMemo, useState, type ChangeEvent } from "react";

import ContactTagChip from "./ContactTagChip";
import FullScreenLoader from "../../../components/FullScreenLoader";
import ContactViewToggle from "./ContactViewToggle";
import NoDataFound from "../../../components/NoDataFound";
import { cn } from "../../../libs/utils";
import { Dropdown, DropdownItem } from "../Dropdown";
import { Avatar } from "../../../components/Avatar";
import { Badge } from "../../../components/Badge";
import ContactFormDialog from "./ContactFormDialog";
import ConfigDialog from "../../../components/ConfigDialog";
import { toast } from "sonner";
import ContactDrawer from "./ContactDrawer";
import useSWR, { mutate } from "swr";
import fetcher from "../../../libs/fetcher";
import httpRequest from "../../../libs/http-request";

export const SAMPLE_CONTACTS = [
  {
    _id: "6b2bf3114090094cf0e53f54",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Stephanie Barber",
    email: "",
    phone: "",
    company: "SB Ceramics",
    title: "Ceramicist",
    tags: ["CEO", "Bosswoman"],
    note: "",
    favorite: false,
    createdAt: "2026-12-23T16:13:05.432Z",
    updatedAt: "2026-12-23T16:13:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f55",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91-9876543210",
    company: "TechNova Solutions",
    title: "Software Engineer",
    tags: ["Developer", "Tech"],
    note: "Interested in potential collaboration.",
    favorite: true,
    createdAt: "2026-12-22T10:30:05.432Z",
    updatedAt: "2026-12-22T10:30:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f56",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Emily Johnson",
    email: "emily.johnson@designhub.com",
    phone: "+1-1234567890",
    company: "DesignHub",
    title: "UI/UX Designer",
    tags: ["Designer", "Creative"],
    note: "Met at the design conference.",
    favorite: false,
    createdAt: "2026-12-21T08:15:05.432Z",
    updatedAt: "2026-12-21T08:15:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f57",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Michael Anderson",
    email: "michael@andersonconsulting.com",
    phone: "+1-9876543210",
    company: "Anderson Consulting",
    title: "Business Consultant",
    tags: ["Consultant", "Business"],
    note: "",
    favorite: true,
    createdAt: "2026-12-20T14:45:05.432Z",
    updatedAt: "2026-12-20T14:45:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f58",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Priya Patel",
    email: "",
    phone: "+91-9123456780",
    company: "GrowthX Media",
    title: "Marketing Manager",
    tags: ["Marketing", "Manager", "Lead"],
    note: "Follow up regarding marketing proposal.",
    favorite: false,
    createdAt: "2026-12-19T11:20:05.432Z",
    updatedAt: "2026-12-19T11:20:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f59",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "David Wilson",
    email: "david.wilson@example.com",
    phone: "",
    company: "Wilson Enterprises",
    title: "CEO",
    tags: ["Founder", "CEO"],
    note: "Potential business partner.",
    favorite: true,
    createdAt: "2026-12-18T09:10:05.432Z",
    updatedAt: "2026-12-18T09:10:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f5a",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Sophia Martinez",
    email: "sophia.martinez@example.com",
    phone: "+1-4567891230",
    company: "PixelCraft Studio",
    title: "Product Designer",
    tags: ["Product", "Design"],
    note: "",
    favorite: false,
    createdAt: "2026-12-17T16:30:05.432Z",
    updatedAt: "2026-12-17T16:30:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f5b",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Arjun Mehta",
    email: "arjun.mehta@example.com",
    phone: "+91-9988776655",
    company: "Mehta Financial Services",
    title: "Financial Advisor",
    tags: ["Finance", "Advisor", "VIP"],
    note: "Existing client. Prefers email communication.",
    favorite: true,
    createdAt: "2026-12-16T12:00:05.432Z",
    updatedAt: "2026-12-16T12:00:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f5c",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Olivia Brown",
    email: "",
    phone: "",
    company: "",
    title: "",
    tags: [],
    note: "",
    favorite: false,
    createdAt: "2026-12-15T07:45:05.432Z",
    updatedAt: "2026-12-15T07:45:05.432Z",
    __v: 0,
  },
  {
    _id: "6b2bf3114090094cf0e53f5d",
    owner: "6b2138b26a93b9c2d6b19e7c",
    name: "Daniel Thompson",
    email: "daniel.thompson@example.com",
    phone: "+1-7891234560",
    company: "Thompson Digital",
    title: "Digital Marketing Director",
    tags: ["Marketing", "Director", "Partner"],
    note: "Interested in a long-term partnership.",
    favorite: false,
    createdAt: "2026-12-14T13:25:05.432Z",
    updatedAt: "2026-12-14T13:25:05.432Z",
    __v: 0,
  },
];

const Contacts = () => {
  const [contacts, setContacts] = useState<any>(null);
  const [filters, setFilters] = useState({ search: "", tag: "" });
  const [view, setView] = useState("grid");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState({});
  const [toDelete, setToDelete] = useState<null | any>(null);
  const [deleting, setDeleting] = useState(false);
  const [drawerContact, setDrawerContact] = useState(null);
  const [favLoading, setFavLoading] = useState(false);

  const { data, isLoading, error } = useSWR(["/api/contacts", {}], fetcher);

  const openEdit = (lead: any) => {
    setEditing(lead);
    setFormOpen(true);
  };

  const confirmDelete = async () => {
    setDeleting(true);
    if (!toDelete) {
      return;
    }
    try {
      const { data } = await httpRequest.delete(
        `/api/contacts/${toDelete._id}`,
      );
      if (data.success) {
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
      mutate(["/api/contacts", {}]);
      setToDelete(null);
      setDrawerContact(null);
      toast.success("Deleted Contact");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setDeleting(false);
    }
  };

  useEffect(() => {
    if (data) {
      setContacts(data.data);
    }
  }, [data]);

  const allTags = useMemo(() => {
    if (!contacts) return [];

    const set = new Set();
    contacts.forEach((contact: any) =>
      (contact.tags || []).map((tag: any) => set.add(tag)),
    );
    return Array.from(set).sort();
  }, [contacts]);

  const tagCounts = useMemo(() => {
    const c: Record<string, number> = { All: contacts?.length || 0 };
    (allTags as string[]).forEach((tag) => {
      c[tag] = (contacts || []).filter((contact: any) =>
        (contact.tags || []).includes(tag),
      ).length;
    });
    return c;
  }, [contacts, allTags]);

  const filtersActive = filters.tag || filters.search;

  const onToggleFavorite = async (e: any, contact: any) => {
    e.stopPropagation();
    try {
      setFavLoading(true);
      const toggle = !contact.favorite;
      await httpRequest.put(`/api/contacts/${contact._id}`, {
        ...contact,
        favorite: toggle,
      });
      toast.success("Favorite updated");
      mutate(["/api/contacts", {}]);
    } catch (error) {
      toast.error("Failed to updated Favorite, Please contact admin");
    } finally {
      setFavLoading(false);
    }
  };

  // KPI numbers computed from the full (unfiltered) contacts list
  const kpis = useMemo(() => {
    const list = contacts || [];
    const favorites = list.filter((c: any) => c.favorite).length;
    const uniqueCompanies = new Set(
      list.map((c: any) => c.company).filter(Boolean),
    ).size;
    const tagged = list.filter((c: any) => (c.tags || []).length > 0).length;
    return {
      total: list.length,
      favorites,
      companies: uniqueCompanies,
      tagged,
    };
  }, [contacts]);

  const filtered = useMemo(() => {
    if (!contacts) {
      return [];
    }

    return contacts.filter((contact: any) => {
      if (filters.tag && !(contact.tags || []).includes(filters.tag)) {
        return false;
      }
      if (filters.search) {
        const query = filters.search.toLowerCase();
        return (
          contact.name?.toLowerCase().includes(query) ||
          contact.email?.toLowerCase().includes(query) ||
          contact.company?.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [filters, contacts]);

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

  return (
    <div className="space-y-4">
      {/* Header actions */}
      <PageHeader
        title="Contacts"
        subtitle="Your people and professional relationships."
      >
        <button className="nb-btn-primary">
          <Download />
          Export
        </button>
        <button onClick={() => setFormOpen(true)} className="nb-btn">
          <Plus />
          Add Contact
        </button>
      </PageHeader>
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsTile icon={Users} label="Total Contacts" value={kpis.total} />
        <StatsTile icon={Star} label="Favorites" value={kpis.favorites} />
        <StatsTile icon={Building2} label="Companies" value={kpis.companies} />
        <StatsTile icon={Tag} label="Tagged" value={kpis.tagged} />
      </div>
      {/* Toolbar cards */}
      <div className="nb-card-flat space-y-4 p-4">
        {/* Search */}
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
        {/* Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <ContactTagChip
            label={"All"}
            count={tagCounts.All}
            active={!filters.tag}
            onClick={() => setFilters({ ...filters, tag: "" })}
          />
          {(allTags as string[]).map((tag) => (
            <ContactTagChip
              key={tag}
              label={tag}
              onClick={() =>
                setFilters({
                  ...filters,
                  tag: filters.tag === tag ? "" : tag,
                })
              }
              active={filters.tag === tag}
              count={tagCounts[tag] || 0}
            />
          ))}
          <div className="ml-auto  flex  items-center gap-3">
            {filtersActive && (
              <button
                className="flex items-center gap-1 cursor-pointer hover:font-semibold hover:text-rose-400"
                onClick={() => setFilters({ search: "", tag: "" })}
              >
                <X className="h-3.5 w-3.5" /> Clear
              </button>
            )}
            <span className="text-xs text-nb-accent">
              <span className="font-semibold text-nb-ink">
                {filtered?.length}{" "}
              </span>
              of {contacts?.length ?? 0}
            </span>
            <ContactViewToggle view={view} onChange={setView} />
          </div>
        </div>
      </div>

      {/* results */}
      {filtered.length === 0 ? (
        <NoDataFound
          title="No Contacts Added"
          description={
            filtersActive
              ? "No contacts match your selected filters."
              : "You haven't added any contacts yet."
          }
        />
      ) : view === "grid" ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((contact: any) => (
            <div
              key={contact._id}
              className="nb-card-flat border-nb-muted relative cursor-pointer hover:ring"
              onClick={() => setDrawerContact(contact)}
            >
              {/* Star / favorite */}
              <button
                disabled={favLoading}
                onClick={(e) => onToggleFavorite(e, contact)}
                className="disabled:cursor-not-allowed absolute cursor-pointer right-4 top-4 rounded-lg p-1 transition hover:text-amber-400 focus-visible:outline-none focus-visible:ring-2"
              >
                <Star
                  className={cn(
                    "h-4 w-4 transition",
                    contact.favorite ? "fill-amber-400 text-amber-400" : "",
                  )}
                />
              </button>
              {/* Dropdown — positioned below the star */}
              <div
                className="absolute right-3 top-10 mt-1"
                onClick={(e) => e.stopPropagation()}
              >
                <Dropdown
                  trigger={
                    <button className="border rounded-full p-1.5 transition cursor-pointer">
                      <MoreHorizontal className="h-4 w-4" />
                    </button>
                  }
                >
                  <DropdownItem onClick={() => openEdit(contact)}>
                    <Pencil className="h-4 w-4" /> Edit
                  </DropdownItem>
                  <DropdownItem danger onClick={() => setToDelete(contact)}>
                    <Trash2 className="h-4 w-4" /> Delete
                  </DropdownItem>
                </Dropdown>
              </div>
              {/* Avatar + identity */}
              <div className="flex items-start gap-3 pr-8">
                <Avatar size="md" name={contact.name} />
                <div className="min-w-0">
                  <p className="font-semibold leading-tight truncate">
                    {contact.name}
                  </p>
                  {(contact.title || contact.company) && (
                    <p className="mt-0.5 text-sm truncate">
                      {[contact.title, contact.company]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                </div>
              </div>

              {/* Tags */}
              {contact.tags?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {contact.tags.slice(0, 3).map((tag: any) => (
                    <Badge
                      key={tag}
                      className="bg-brand-50 text-brand-700 text-[11px] px-2 py-0.5"
                    >
                      {tag}
                    </Badge>
                  ))}
                  {contact.tags.length > 3 && (
                    <Badge className="bg-surface-muted text-[11px] px-2 py-0.5">
                      +{contact.tags.length - 3}
                    </Badge>
                  )}
                </div>
              )}

              {/* Contact Info */}
              <div className="mt-3 space-y-1.5">
                {contact.email && (
                  <div className="flex items-center gap-2 text-sm text-ink-soft min-w-0">
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{contact.email}</span>
                  </div>
                )}
                {contact.phone && (
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>{contact.phone}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="nb-card-flat overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-nb-line">
                <tr className="text-left text-xs uppercase tracking-wide">
                  <th className="px-6 py-3.5 font-medium">Contact</th>
                  <th className="px-6 py-3.5 font-medium">Title</th>
                  <th className="px-6 py-3.5 font-medium">Tags</th>
                  <th className="px-6 py-3.5 font-medium">Email</th>
                  <th className="px-6 py-3.5 font-medium">Phone</th>
                  <th className="px-6 py-3.5 w-24" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((contact: any) => (
                  <tr
                    key={contact._id}
                    // data-flip-id={flipId}
                    // onClick={onOpen}
                    className="group cursor-pointer border-b border-line last:border-0 transition bg-nb-surface hover:bg-nb-select/70"
                    onClick={() => setDrawerContact(contact)}
                  >
                    {/* Contact (avatar + name + company) */}
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar name={contact.name} size="sm" />
                        <div>
                          <p className="font-semibold">{contact.name}</p>
                          <p className="text-xs text-nb-ink/90">
                            {contact.company || contact.email || "—"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Title */}
                    <td className="px-6 py-3.5 text-sm  text-nb-ink/90">
                      {contact.title || "—"}
                    </td>

                    {/* Tags */}
                    <td className="px-6 py-3.5">
                      <div className="flex flex-wrap gap-1">
                        {(contact.tags || []).slice(0, 2).map((tag: any) => (
                          <Badge key={tag} className="text-[11px] px-2 py-0.5">
                            {tag}
                          </Badge>
                        ))}
                        {(contact.tags || []).length > 2 && (
                          <Badge className="text-[11px] px-2 py-0.5">
                            +{contact.tags.length - 2}
                          </Badge>
                        )}
                        {!contact.tags?.length && (
                          <span className="text-xs">—</span>
                        )}
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-6 py-3.5 text-sm">
                      {contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          onClick={(e) => e.stopPropagation()}
                          className="hover:underline transition"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        "—"
                      )}
                    </td>

                    {/* Phone */}
                    <td className="px-6 py-3.5 text-sm">
                      {contact.phone || "—"}
                    </td>

                    {/* Actions */}
                    <td
                      className="px-6 py-3.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-end gap-1">
                        {/* Favorite star */}
                        <button
                          onClick={(e) => onToggleFavorite(e, contact)}
                          disabled={favLoading}
                          aria-label={
                            contact.favorite
                              ? "Unmark favorite"
                              : "Mark as favorite"
                          }
                          className="disabled:cursor-not-allowed rounded-lg p-1.5 transition hover:text-amber-400"
                        >
                          <Star
                            className={cn(
                              "h-4 w-4 transition",
                              contact.favorite
                                ? "fill-amber-400 text-amber-400"
                                : "",
                            )}
                          />
                        </button>
                        <Dropdown
                          trigger={
                            <button className="rounded-lg p-1.5 text-ink-soft transition hover:bg-surface-muted">
                              <MoreHorizontal className="h-4 w-4" />
                            </button>
                          }
                        >
                          <DropdownItem onClick={() => openEdit(contact)}>
                            <Pencil className="h-4 w-4" /> Edit
                          </DropdownItem>
                          <DropdownItem
                            danger
                            onClick={() => setToDelete(contact)}
                          >
                            <Trash2 className="h-4 w-4" /> Delete
                          </DropdownItem>
                        </Dropdown>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {/* Add / Edit Dialog */}
      <ContactFormDialog
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing({});
        }}
        contact={editing}
      />

      {/* Delete confirm dragwer */}
      <ConfigDialog
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        loading={deleting}
        title="Remove this contact?"
        description={`"${toDelete?.name}" will be permanently deleted and cannot be recovered.`}
        confirmLabel="Remove contact"
      />

      {/* Drawer */}
      <ContactDrawer
        open={Boolean(drawerContact)}
        contact={drawerContact}
        onClose={() => {
          setDrawerContact(null);
        }}
        onEdit={openEdit}
        onDelete={setToDelete}
      />
    </div>
  );
};

export default Contacts;
