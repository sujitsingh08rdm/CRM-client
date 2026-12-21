import { useEffect } from "react";
import { useAuthStore } from "../../zustand";
const REFRESH_INTERVAL = 9 * 60 * 1000; // 9 minutes

const AuthInitializer = () => {
  const { checkAuth, refreshToken, isAuthenticated } = useAuthStore(
    (state) => state,
  );

  //initial authentication
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        await refreshToken();
        await checkAuth();
      } catch (error) {
        useAuthStore.setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    };

    initializeAuth();
  }, [refreshToken, checkAuth]);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    const interval = setInterval(async () => {
      try {
        await refreshToken();
        console.log("Token Refreshed Successfully..");
      } catch (error) {
        console.error("Token refreshed failed");
        useAuthStore.setState({
          user: null,
          isAuthenticated: false,
        });
      }
    }, REFRESH_INTERVAL);

    return () => clearInterval(interval);
  }, [isAuthenticated, refreshToken]);

  return null;
};

export default AuthInitializer;
