import { Link } from "react-router";
import { Avatar } from "../../../components/Avatar";
import DashboardSectionHeading from "./DashboardSectionHeading";

const DashboardTopContactsCard = ({ contacts }: any) => {
  if (!contacts) {
    return;
  }
  const top = contacts.slice(0, 4);
  const overflow = Math.max(contacts.length - top.length, 0);

  return (
    <div className="nb-card-flat p-6">
      <DashboardSectionHeading
        title="Top Contacts"
        subtitle="Your key relationships"
        to="/contacts"
      />
      {contacts.length === 0 ? (
        <p className="mt-4 text-sm text-nb-ink">No Contacts yet.</p>
      ) : (
        <div className="mt-5 flex items-center justify-between">
          <div className="flex -space-x-3">
            {top.map((contact: any) => (
              <Avatar
                key={contact._id}
                name={contact.name}
                src={contact.avatar}
                size="md"
                className="ring-2"
              />
            ))}
            {overflow > 0 && (
              <div className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-nb-ink bg-nb-bg ring-2">
                +{overflow}
              </div>
            )}
          </div>
          <Link
            to="/contacts"
            className="text-nb-meta font-medium hover:underline"
          >
            View all
          </Link>
        </div>
      )}
    </div>
  );
};

export default DashboardTopContactsCard;
