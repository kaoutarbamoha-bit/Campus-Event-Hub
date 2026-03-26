import { Navigate } from "react-router-dom";
import { getSession } from "../auth.js";

export default function ProtectedRoute({ children, roles }) {
  const user = getSession();

  if (!user) return <Navigate to="/login" replace />;

  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">
          Forbidden: You do not have permission to access this page.
        </div>
      </div>
    );
  }

  return children;
}
