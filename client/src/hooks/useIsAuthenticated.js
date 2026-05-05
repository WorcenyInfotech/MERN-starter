import { useAuth } from "../context/AuthContext";

// Returns true if user is authenticated
const useIsAuthenticated = () => {
  const { token } = useAuth();
  return !!token;
};

export default useIsAuthenticated;
