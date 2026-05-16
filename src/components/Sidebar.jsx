import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleExternalToggle = () => setOpen((prev) => !prev);
    window.addEventListener("toggleSidebar", handleExternalToggle);
    return () => window.removeEventListener("toggleSidebar", handleExternalToggle);
  }, []);

  useEffect(() => {
    if (!isMobile || !open) return;
    const handleOutsideClick = (e) => {
      if (
        !e.target.closest("aside") &&
        !e.target.closest("[data-sidebar-trigger]")
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isMobile, open]);

  const isAdmin = user?.role === "admin";
  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => { if (isMobile) setOpen(false); };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkStyle = ({ isActive }) => ({
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px 14px",
    borderRadius: "16px",
    fontSize: "14px",
    fontWeight: "600",
    textDecoration: "none",
    color: isActive ? "#fff" : "rgba(255,255,255,0.6)",
    background: isActive
      ? "linear-gradient(135deg,#8b5cf6,#ec4899)"
      : "transparent",
    boxShadow: isActive ? "0 10px 24px rgba(139,92,246,0.35)" : "none",
    transition: "0.2s",
  });

  return (
    <>
      {/* ===== MOBILE TOPBAR ===== */}
      {isMobile && (
        <div style={styles.mobileTop}>
          <button
            onClick={toggleMenu}
            data-sidebar-trigger
            style={{
              ...styles.menuBtn,
              background: open
                ? "linear-gradient(135deg,#8b5cf6,#ec4899)"
                : "#1e293b",
            }}
            aria-label="Toggle menu"
          >
            <div style={styles.hamburgerIcon}>
              <span style={barStyle(open, 0)} />
              <span style={barStyle(open, 1)} />
              <span style={barStyle(open, 2)} />
            </div>
          </button>

          <div
            onClick={toggleMenu}
            data-sidebar-trigger
            style={styles.mobileBrand}
          >
            <img src="/icon.png" alt="logo" style={styles.mobileLogo} />
            <span style={styles.mobileText}>ACADEX</span>
          </div>
        </div>
      )}

      {/* ===== OVERLAY ===== */}
      {isMobile && open && (
        <div onClick={() => setOpen(false)} style={styles.overlay} />
      )}

      {/* ===== SIDEBAR ===== */}
      <aside
        style={{
          ...styles.sidebar,
          transform: isMobile
            ? open ? "translateX(0)" : "translateX(-100%)"
            : "translateX(0)",
          top: isMobile ? "62px" : "0",
          position: isMobile ? "fixed" : "sticky",
          height: isMobile ? "calc(100vh - 62px)" : "100vh",
        }}
      >
        {/* HEADER (desktop only) */}
        {!isMobile && (
          <div style={styles.header}>
            <div style={styles.logo}>
              <img src="/icon.png" alt="ACADEX Logo" style={styles.logoImage} />
            </div>
            <div>
              <div style={styles.brand}>ACADEX</div>
              <div style={styles.sub}>Academic System</div>
            </div>
          </div>
        )}

        {/* NAV LINKS */}
        <div style={styles.section}>MENU</div>

        <NavLink to="/dashboard" style={linkStyle} onClick={closeMenu}>
          📊 Dashboard
        </NavLink>

        <NavLink to="/students" style={linkStyle} onClick={closeMenu}>
          👨‍🎓 Students
        </NavLink>

        <NavLink to="/add-student" style={linkStyle} onClick={closeMenu}>
          ➕ Add Student
        </NavLink>

        {isAdmin && (
          <>
            <div style={styles.section}>ADMIN</div>
            <NavLink to="/manage-teachers" style={linkStyle} onClick={closeMenu}>
              👩‍🏫 Teachers
            </NavLink>
            <NavLink to="/add-course" style={linkStyle} onClick={closeMenu}>
              📚 Courses
            </NavLink>
          </>
        )}

        {/* ===== BOTTOM: PROFILE + LOGOUT ===== */}
        <div style={styles.bottom}>
          {/* Profile box */}
          <div
            onClick={() => { navigate("/profile"); closeMenu(); }}
            style={styles.profileBox}
          >
            <div style={styles.avatar}>
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div>
              <div style={styles.name}>{user?.name || "User"}</div>
              <div style={styles.role}>{user?.role || "role"}</div>
            </div>
          </div>

          {/* ✅ CHANGED: Always show logout below profile on both mobile and desktop */}
          <button onClick={handleLogout} style={styles.logoutBtn}>
            🚪 Logout
          </button>
        </div>
      </aside>
    </>
  );
};

const barStyle = (open, index) => {
  const transforms = [
    open ? "translateY(8px) rotate(45deg)" : "none",
    "none",
    open ? "translateY(-8px) rotate(-45deg)" : "none",
  ];
  return {
    display: "block",
    width: "20px",
    height: "2px",
    background: "#fff",
    borderRadius: "2px",
    transition: "transform 0.25s ease, opacity 0.25s ease",
    transform: transforms[index],
    opacity: open && index === 1 ? 0 : 1,
  };
};

const styles = {
  mobileTop: {
    display: "flex",
    alignItems: "center",
    padding: "12px 16px",
    background: "#0f172a",
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1500,
    gap: "12px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    height: "62px",
    boxSizing: "border-box",
  },

  menuBtn: {
    border: "none",
    padding: "10px 12px",
    borderRadius: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "background 0.2s",
    flexShrink: 0,
  },

  hamburgerIcon: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    width: "20px",
  },

  mobileBrand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
    userSelect: "none",
  },

  mobileLogo: {
    width: "34px",
    height: "34px",
    borderRadius: "10px",
  },

  mobileText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: "16px",
    letterSpacing: "1px",
  },

  overlay: {
    position: "fixed",
    inset: "62px 0 0 0",
    background: "rgba(0,0,0,0.5)",
    backdropFilter: "blur(2px)",
    zIndex: 999,
  },

  sidebar: {
    width: "260px",
    overflowY: "auto",
    background: "#0f172a",
    padding: "18px",
    display: "flex",
    flexDirection: "column",
    borderRight: "1px solid rgba(255,255,255,0.06)",
    left: 0,
    transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
    zIndex: 1000,
  },

  header: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "24px",
  },

  logo: {
    width: "44px",
    height: "44px",
    borderRadius: "16px",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    boxShadow: "0 10px 25px rgba(139,92,246,0.35)",
    flexShrink: 0,
  },

  logoImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  brand: {
    color: "#fff",
    fontSize: "16px",
    fontWeight: "800",
    letterSpacing: "1px",
  },

  sub: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.45)",
    marginTop: "2px",
  },

  section: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.35)",
    marginTop: "18px",
    marginBottom: "10px",
    fontWeight: "700",
    letterSpacing: "1px",
  },

  bottom: {
    marginTop: "auto",
    paddingTop: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  profileBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "12px",
    borderRadius: "18px",
    cursor: "pointer",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.06)",
  },

  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "14px",
    background: "linear-gradient(135deg,#3b82f6,#06b6d4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "700",
    fontSize: "15px",
    flexShrink: 0,
  },

  name: {
    color: "#fff",
    fontSize: "13px",
    fontWeight: "700",
    textTransform: "capitalize",
  },

  role: {
    fontSize: "11px",
    color: "rgba(255,255,255,0.45)",
    marginTop: "2px",
    textTransform: "capitalize",
  },

  logoutBtn: {
    width: "100%",
    height: "44px",
    border: "none",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #ef4444, #f97316)",
    color: "#fff",
    fontSize: "13px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(239,68,68,0.25)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
};

export default Sidebar;