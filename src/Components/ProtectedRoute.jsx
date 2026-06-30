import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

function ProtectedRoute({
  children,
}) {
  const { user, isLoading } =
    useAuth();

  if (isLoading)
    return (
      <div>
        Loading...
      </div>
    );

  return user ? (
    children
  ) : (
    <Navigate to="/login" />
  );
}

export default ProtectedRoute;