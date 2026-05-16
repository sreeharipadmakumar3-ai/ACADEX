// FILE: src/routes/AdminRoute.jsx

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Optional safety: prevents redirect flicker before auth loads
  if (loading) {
    return (
      <div style={styles.loader}>
        Loading...
      </div>
    );
  }

  // Not logged in → login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Not admin → redirect to student page
  if (user.role !== "admin") {
    return <Navigate to="/students" replace />;
  }

  // Admin allowed
  return children;
};

export default AdminRoute;

/* ─────────────────────────────
   SIMPLE LOADING UI
───────────────────────────── */

const styles = {
  loader: {
    height: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
    color: "#64748b",
    background: "#f8fafc",
  },
};