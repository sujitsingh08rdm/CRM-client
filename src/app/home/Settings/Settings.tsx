import PageHeader from "../../../components/PageHeader";
import { useAuthStore } from "../../../zustand";
import AccountCard from "./AccountCard";
import ProfileCard from "./ProfileCard";
import SecurityCard from "./SecurityCard";

function Settings() {
  const { user, updateUser, logout } = useAuthStore((state) => state);
  console.log(user);

  return (
    <div className="space-y-4 max-w-4xl">
      <PageHeader
        title="Settings"
        subtitle="Manage Your Account and Integration"
      />

      <ProfileCard user={user} updateUser={updateUser} />
      <SecurityCard />
      <AccountCard user={user} logout={logout} />
    </div>
  );
}

export default Settings;
