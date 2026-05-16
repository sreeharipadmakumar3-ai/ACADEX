import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Fire custom event — Sidebar listens for this to toggle open/close
  const handleBrandClick = () => {
    if (isMobile) {
      window.dispatchEvent(new Event("toggleSidebar"));
    }
  };

  return (
    <header style={styles.header}>
      {/* LEFT — brand logo (clickable on mobile to open sidebar) */}
      <div
        style={{
          ...styles.left,
          cursor: isMobile ? "pointer" : "default",
        }}
        onClick={handleBrandClick}
        data-sidebar-trigger
        title={isMobile ? "Toggle menu" : undefined}
      >
        <div style={styles.logo}>
          <img
            src="/icon.png"
            alt="ACADEX logo"
            style={styles.logoImage}
          />
        </div>

        <div>
          <div style={styles.title}>ACADEX</div>
          <div style={styles.subtitle}>Academic Dashboard</div>
        </div>
      </div>

      {/* RIGHT */}
      <div style={styles.right}>
        <div style={styles.userCard}>
          <div style={styles.avatar}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <div style={styles.name}>{user?.name}</div>

            <div
              style={{
                ...styles.role,
                background:
                  user?.role === "admin"
                    ? "rgba(139,92,246,0.15)"
                    : "rgba(34,197,94,0.15)",
                color:
                  user?.role === "admin" ? "#8b5cf6" : "#16a34a",
              }}
            >
              {user?.role}
            </div>
          </div>
        </div>

        {/* ✅ CHANGED: Logout removed from Navbar — it now lives in the Sidebar for all screen sizes */}
      </div>
    </header>
  );
};

const styles = {
  header: {
    height: "72px",
    padding: "0 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#0f172a",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    userSelect: "none",
  },

  logo: {
    width: "52px",
    height: "52px",
    borderRadius: "16px",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 10px 28px rgba(139,92,246,0.28)",
    backdropFilter: "blur(10px)",
    flexShrink: 0,
  },

  logoImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "16px",
  },

  title: {
    color: "#fff",
    fontSize: "18px",
    fontWeight: "800",
    letterSpacing: "1px",
  },

  subtitle: {
    color: "rgba(255,255,255,0.5)",
    fontSize: "11px",
    marginTop: "2px",
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  userCard: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "8px 12px",
    borderRadius: "16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.06)",
  },

  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "700",
    fontSize: "14px",
    flexShrink: 0,
  },

  name: {
    color: "#fff",
    fontSize: "13px",
    fontWeight: "600",
    textTransform: "capitalize",
  },

  role: {
    marginTop: "3px",
    width: "fit-content",
    padding: "2px 8px",
    borderRadius: "999px",
    fontSize: "10px",
    fontWeight: "700",
    textTransform: "uppercase",
  },
};

export default Navbar;