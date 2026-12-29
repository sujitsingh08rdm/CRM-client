import { Shield } from "lucide-react";
import { Avatar } from "../../../components/Avatar";
import { Badge } from "../../../components/Badge";
import moment from "moment";

const AccountCard = ({ user, logout }: any) => {
  return (
    <div className="nb-card-flat space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-15 h-15 bg-nb-surface shadow-lg rounded-full flex items-center justify-center">
          <Shield />
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="nb-h3">Account</h3>
          <p className="nb-p">Your account details and session.</p>
        </div>
      </div>
      {/* Account Details */}
      <div className="space-y-4">
        {/* Role */}
        <div className="flex items-center gap-4 rounded-2xl bg-nb-select px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-nb-ink">
            Role
          </p>
          <Badge className="border capitalize">{user?.role || "Member"}</Badge>
        </div>
        {/* Member since */}
        <div className="rounded-2xl border border-line px-4 py-3">
          <p className="mb-1.5 text-xs font-medium uppercase tracking-wide">
            Member since
          </p>
          <p className="text-sm font-semibold text-nb-line">
            {moment(user?.createdAt).format("DD-MM-YYYY")}
          </p>
        </div>
        {/* Lgout */}{" "}
        <div className="flex justify-end">
          <button className="nb-btn-danger" onClick={logout}>
            Log out
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountCard;
