import { Building, Mail, Pencil, Phone, Star, Tag, Trash } from "lucide-react";
import { Avatar } from "../../../components/Avatar";
import { Badge } from "../../../components/Badge";
import { Drawer } from "../../../components/Dialog";
import InfoRow from "../../../components/InfoRow";
import moment from "moment";

const ContactDrawer = ({ open, onClose, contact, onEdit, onDelete }: any) => {
  if (!contact) return null;

  return (
    <>
      <Drawer open={open} onClose={onClose} title="Contact Details">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Avatar name={contact.name} size="lg" />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="nb-h2">{contact.name}</h2>
              {contact.favorite && (
                <Star className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />
              )}
            </div>
            {(contact.title || contact.company) && (
              <p className="text-sm text-nb-ink/80 mt-0.5">
                {[contact.title, contact.company].filter(Boolean).join(" · ")}
              </p>
            )}
            {contact.favorite && (
              <Badge className="mt-1.5 bg-amber-50 text-amber-700 text-[11px]">
                Favorite
              </Badge>
            )}
          </div>
        </div>
        {/* contact info */}
        <div className="mt-4 space-y-2">
          <InfoRow
            icon={Mail}
            value={contact.email}
            href={`mailto:${contact.email}`}
          />
          <InfoRow
            icon={Phone}
            value={contact.phone}
            href={`tel:${contact.phone}`}
          />
          <InfoRow icon={Building} value={contact.company} />
        </div>

        {/* Tags */}
        {contact.tags?.length > 0 && (
          <div className="mt-4">
            <div className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide mb-2">
              <Tag className="h-3.5 w-3.5" /> Tags
            </div>
            <div className="flex flex-wrap gap-1.5">
              {contact.tags.map((tag: any) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        {contact.notes && (
          <div>
            <p className="text-xs font-medium text-nb-ink/80 uppercase tracking-wide mb-2">
              Notes
            </p>
            <p className="text-sm text-nb-ink leading-relaxed whitespace-pre-line rounded-xl bg-nb-muted px-4 py-3">
              {contact.notes}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            className="nb-btn-ghost"
            onClick={() => {
              onEdit(contact);
              onClose();
            }}
          >
            <Pencil />
            Edit
          </button>

          <button
            onClick={() => onDelete(contact)}
            className="nb-btn-danger shadow-none"
          >
            <Trash />
            Delete
          </button>
        </div>

        <p className="mt-4 text-center text-xs">
          Added{" "}
          <span className="font-semibold">
            {moment(contact.createdAt).format("hh:mm a, DD MMM, YY")}
          </span>
        </p>
      </Drawer>
    </>
  );
};

export default ContactDrawer;
