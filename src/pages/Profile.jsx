import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { updateUser } from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import toast from "react-hot-toast";

const Profile = () => {
  const { user, updateAuthUser } = useAuth();

  if (!user) {
    return <div style={styles.error}>Session expired. Please login again.</div>;
  }

  const [name, setName] = useState(user.name || "");
  const [pw, setPw] = useState({
    current: "",
    newPw: "",
    confirm: "",
  });

  const [loadingName, setLoadingName] = useState(false);
  const [loadingPw, setLoadingPw] = useState(false);

  const handleNameUpdate = async (e) => {
    e.preventDefault();

    if (!name.trim()) return toast.error("Name required");

    setLoadingName(true);
    try {
      await updateUser(user.id, { name });
      updateAuthUser({ name });
      toast.success("Updated");
    } catch {
      toast.error("Failed");
    }
    setLoadingName(false);
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();

    if (pw.current !== user.password)
      return toast.error("Wrong current password");

    if (pw.newPw !== pw.confirm)
      return toast.error("Passwords not matching");

    setLoadingPw(true);
    try {
      await updateUser(user.id, { password: pw.newPw });
      updateAuthUser({ password: pw.newPw });
      setPw({ current: "", newPw: "", confirm: "" });
      toast.success("Password updated");
    } catch {
      toast.error("Failed");
    }
    setLoadingPw(false);
  };

  return (
    <div style={styles.layout}>
      <Sidebar />

      <div style={styles.main}>
        <Navbar />

        <div style={styles.content}>

          {/* PAGE HEADER */}
          <div style={styles.pageHeader}>
            <h1 style={styles.title}>Account Settings</h1>
            <p style={styles.subtitle}>
              Manage your profile and security settings
            </p>
          </div>

          {/* STRUCTURED GRID */}
          <div style={styles.grid}>

            {/* LEFT COLUMN */}
            <div style={styles.leftCol}>

              {/* PROFILE CARD */}
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Profile</div>

                <div style={styles.profileBox}>
                  <div style={styles.avatar}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <div style={styles.name}>{user.name}</div>
                    <div style={styles.email}>{user.email}</div>
                    <div style={styles.role}>{user.role}</div>
                  </div>
                </div>
              </div>

              {/* NAME UPDATE */}
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Edit Name</div>

                <form onSubmit={handleNameUpdate} style={styles.form}>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={styles.input}
                    placeholder="Full name"
                  />

                  <button style={styles.btnPrimary} disabled={loadingName}>
                    {loadingName ? "Saving..." : "Update Name"}
                  </button>
                </form>
              </div>

            </div>

            {/* RIGHT COLUMN */}
            <div style={styles.rightCol}>

              {/* SECURITY CARD */}
              <div style={styles.card}>
                <div style={styles.sectionTitle}>Security</div>
                <div style={styles.subText}>
                  Update your password to keep your account secure
                </div>

                <form onSubmit={handlePasswordUpdate} style={styles.form}>

                  <input
                    type="password"
                    placeholder="Current password"
                    value={pw.current}
                    onChange={(e) =>
                      setPw({ ...pw, current: e.target.value })
                    }
                    style={styles.input}
                  />

                  <input
                    type="password"
                    placeholder="New password"
                    value={pw.newPw}
                    onChange={(e) =>
                      setPw({ ...pw, newPw: e.target.value })
                    }
                    style={styles.input}
                  />

                  <input
                    type="password"
                    placeholder="Confirm password"
                    value={pw.confirm}
                    onChange={(e) =>
                      setPw({ ...pw, confirm: e.target.value })
                    }
                    style={styles.input}
                  />

                  <button style={styles.btnDark} disabled={loadingPw}>
                    {loadingPw ? "Updating..." : "Update Password"}
                  </button>
                </form>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────
   STRUCTURED PROFESSIONAL DESIGN
───────────────────────────── */

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background: "#f7f8fc",
    fontFamily: "system-ui",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  content: {
    padding: "28px",
    maxWidth: "1100px",
    margin: "0 auto",
  },

  /* HEADER */
  pageHeader: {
    marginBottom: "18px",
  },

  title: {
    fontSize: "22px",
    fontWeight: "800",
    margin: 0,
    color: "#111827",
  },

  subtitle: {
    fontSize: "13px",
    color: "#6b7280",
    marginTop: "4px",
  },

  /* GRID STRUCTURE */
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
    alignItems: "start",
  },

  leftCol: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  rightCol: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  /* CARDS */
  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    padding: "16px",
  },

  sectionTitle: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "12px",
  },

  subText: {
    fontSize: "12px",
    color: "#6b7280",
    marginBottom: "12px",
  },

  /* PROFILE BOX */
  profileBox: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "#111827",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
  },

  name: {
    fontSize: "14px",
    fontWeight: "700",
    color: "#111827",
  },

  email: {
    fontSize: "12px",
    color: "#6b7280",
  },

  role: {
    fontSize: "11px",
    marginTop: "4px",
    display: "inline-block",
    padding: "3px 8px",
    borderRadius: "999px",
    background: "#eef2ff",
    color: "#4338ca",
    fontWeight: "600",
  },

  /* FORM */
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  input: {
    padding: "10px 12px",
    border: "1px solid #e5e7eb",
    borderRadius: "10px",
    fontSize: "13px",
    outline: "none",
  },

  btnPrimary: {
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    background: "#2563eb",
    color: "#fff",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
  },

  btnDark: {
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    background: "#111827",
    color: "#fff",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
  },

  error: {
    padding: "20px",
    color: "#dc2626",
  },
};

export default Profile;