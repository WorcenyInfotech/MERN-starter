import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROUTES } from "../constants";

// Redirects unauthenticated users to /login
const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to={ROUTES.LOGIN} replace />;
};

export default ProtectedRoute;
