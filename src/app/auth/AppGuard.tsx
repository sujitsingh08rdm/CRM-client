import { Navigate } from "react-router";
import FullScreenLoader from "../../components/FullScreenLoader";
import { useAuthStore } from "../../zustand";
import type { ChildrenInterface } from "../../types/ChildrenInterface";

const AppGuard = ({ children }: ChildrenInterface) => {
  const { isAuthenticated, isLoading } = useAuthStore((state) => state);
  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

export default AppGuard;
