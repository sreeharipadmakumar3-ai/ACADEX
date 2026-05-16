
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getStudentById,
  updateStudent,
  getAllCourses,
} from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import toast from "react-hot-toast";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      getStudentById(id),
      getAllCourses(),
    ])
      .then(([s, c]) => {
        setForm(s.data);
        setCourses(c.data);
      })
      .catch(() => {
        toast.error("Failed to load student record.");
        navigate("/students");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.phone) {
      setError("Please complete all required fields.");
      return;
    }

    setSaving(true);
    try {
      await updateStudent(id, form);
      toast.success("Student record updated successfully");
      navigate("/students");
    } catch {
      setError("Update failed. Please check server connection.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        Loading student profile...
      </div>
    );
  }

  if (!form) {
    return (
      <div style={styles.errorPage}>
        Student record not found.
      </div>
    );
  }

  return (
    <div style={styles.layout}>
      <Sidebar />

      <div style={styles.main}>
        <Navbar />

        <div style={styles.content}>
          {/* HEADER */}
          <div style={styles.header}>
            <h1 style={styles.title}>Edit Student Profile</h1>
            <p style={styles.subtitle}>
              Update academic and personal information
            </p>
          </div>

          {/* CARD */}
          <div style={styles.card}>

            {error && (
              <div style={styles.errorBox}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={styles.form}>

              {/* GRID FORM */}
              <div style={styles.grid}>

                <div style={styles.field}>
                  <label style={styles.label}>Full Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Email Address</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Phone Number</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Course</label>
                  <select
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={styles.field}>
                  <label style={styles.label}>Status</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="active">Active</option>
                    <option value="blocked">Blocked</option>
                  </select>
                </div>

              </div>

              {/* ACTION BAR */}
              <div style={styles.actions}>

                <button
                  type="submit"
                  disabled={saving}
                  style={styles.saveBtn}
                >
                  {saving ? "Saving Changes..." : "Save Updates"}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/students")}
                  style={styles.cancelBtn}
                >
                  Cancel
                </button>

              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background: "#f6f8fc",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  content: {
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  header: {
    width: "100%",
    maxWidth: "900px",
    marginBottom: "22px",
  },

  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: "800",
    color: "#1e293b",
    letterSpacing: "-0.5px",
  },

  subtitle: {
    marginTop: "6px",
    fontSize: "14px",
    color: "#64748b",
  },

  card: {
    width: "100%",
    maxWidth: "900px",
    background: "#ffffff",
    borderRadius: "24px",
    padding: "26px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 10px 30px rgba(15,23,42,0.06)",
  },

  errorBox: {
    background: "#fff1f2",
    border: "1px solid #fecdd3",
    color: "#e11d48",
    padding: "12px 14px",
    borderRadius: "14px",
    fontSize: "13px",
    marginBottom: "18px",
    fontWeight: "500",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#334155",
  },

  input: {
    height: "48px",
    border: "1px solid #dbe2ea",
    borderRadius: "14px",
    padding: "0 14px",
    fontSize: "14px",
    background: "#f8fafc",
    color: "#0f172a",
    outline: "none",
  },

  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "6px",
  },

  saveBtn: {
    height: "46px",
    padding: "0 24px",
    border: "none",
    borderRadius: "14px",
    background: "#2563eb",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
  },

  cancelBtn: {
    height: "46px",
    padding: "0 24px",
    border: "1px solid #dbe2ea",
    borderRadius: "14px",
    background: "#fff",
    color: "#475569",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },

  loading: {
    padding: "40px",
    fontSize: "15px",
    color: "#64748b",
  },

  errorPage: {
    padding: "40px",
    fontSize: "15px",
    color: "#dc2626",
  },
};

export default EditStudent;