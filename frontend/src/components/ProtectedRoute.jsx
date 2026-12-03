import { Navigate, useLocation } from "react-router";
import useAuth from "../auth/useAuth";

// Sends logged-out visitors to /login, then back here afterwards.
export default function ProtectedRoute({ children }) {
  const { token } = useAuth();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}
