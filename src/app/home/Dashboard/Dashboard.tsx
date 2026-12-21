import { useAuthStore } from "../../../zustand";

const Dashboard = () => {
  const { user, isAuthenticated } = useAuthStore((state) => state);

  return <div>Dashboard</div>;
};

export default Dashboard;
