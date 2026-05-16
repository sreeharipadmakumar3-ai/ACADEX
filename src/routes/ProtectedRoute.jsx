// FILE: src/routes/ProtectedRoute.jsx

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // Prevent flicker during auth initialization
  if (loading) {
    return (
      <div style={styles.loader}>
        Loading...
      </div>
    );
  }

  // Not logged in → redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in → allow access
  return children;
};

export default ProtectedRoute;

/* ─────────────────────────────
   CLEAN LOADING UI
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