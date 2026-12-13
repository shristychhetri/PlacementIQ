
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRole }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // Check whether the user is logged in
  if (!token || !user) {
    return <Navigate to="/" replace />;
  }

  // Check whether the user's role is authorized
  if (allowedRole && user.role !== allowedRole) {
    if (user.role === "student") {
      return <Navigate to="/student" replace />;
    }

    if (user.role === "coordinator") {
      return <Navigate to="/coordinator" replace />;
    }

    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
