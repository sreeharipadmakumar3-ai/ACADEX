
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { addStudent, getAllCourses } from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import toast from "react-hot-toast";

const AddStudent = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    status: "active",
  });

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [coursesLoading, setCoursesLoading] = useState(true);

  useEffect(() => {
    getAllCourses()
      .then((res) => {
        const data = res.data;
        setCourses(data);

        if (data.length > 0) {
          setForm((prev) => ({
            ...prev,
            course: data[0].name,
          }));
        }
      })
      .catch(() => toast.error("Failed to load courses"))
      .finally(() => setCoursesLoading(false));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.course) {
      return toast.error("Please fill all fields");
    }

    setLoading(true);
    try {
      await addStudent(form);
      toast.success("Student added successfully");
      navigate("/students");
    } catch {
      toast.error("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.layout}>
      <Sidebar />

      <div style={styles.main}>
        <Navbar />

        <div style={styles.content}>
          {/* PAGE HEADER */}
          <div style={styles.header}>
            <h1 style={styles.title}>Student Registration</h1>
            <p style={styles.subtitle}>
              Add a new student to the academic system
            </p>
          </div>

          {/* FORM CARD */}
          <div style={styles.card}>
            <form onSubmit={handleSubmit} style={styles.form}>

              {/* NAME */}
              <div style={styles.field}>
                <label style={styles.label}>Full Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter student name"
                  style={styles.input}
                />
              </div>

              {/* EMAIL */}
              <div style={styles.field}>
                <label style={styles.label}>Email Address</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="student@domain.com"
                  style={styles.input}
                />
              </div>

              {/* PHONE */}
              <div style={styles.field}>
                <label style={styles.label}>Phone Number</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  style={styles.input}
                />
              </div>

              {/* COURSE */}
              <div style={styles.field}>
                <label style={styles.label}>
                  Course
                  {coursesLoading && (
                    <span style={styles.loadingText}>
                      Loading...
                    </span>
                  )}
                </label>

                <select
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  disabled={coursesLoading}
                  style={styles.select}
                >
                  {courses.length === 0 && !coursesLoading && (
                    <option>No courses available</option>
                  )}

                  {courses.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* ACTIONS */}
              <div style={styles.actions}>
                <button
                  type="submit"
                  disabled={loading}
                  style={styles.primaryBtn}
                >
                  {loading ? "Saving..." : "Create Student"}
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/students")}
                  style={styles.secondaryBtn}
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
    background: "#f4f7fb",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  content: {
    padding: "28px",
    maxWidth: "760px",
  },

  header: {
    marginBottom: "22px",
  },

  title: {
    margin: 0,
    fontSize: "26px",
    fontWeight: "800",
    color: "#0f172a",
  },

  subtitle: {
    marginTop: "6px",
    fontSize: "13px",
    color: "#64748b",
  },

  card: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "24px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 4px 14px rgba(15,23,42,0.05)",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  field: {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
  },

  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#334155",
  },

  input: {
    height: "46px",
    padding: "0 14px",
    borderRadius: "12px",
    border: "1px solid #dbe2ea",
    background: "#f8fafc",
    fontSize: "14px",
    outline: "none",
  },

  select: {
    height: "46px",
    padding: "0 14px",
    borderRadius: "12px",
    border: "1px solid #dbe2ea",
    background: "#f8fafc",
    fontSize: "14px",
    outline: "none",
  },

  loadingText: {
    marginLeft: "8px",
    fontSize: "11px",
    color: "#94a3b8",
    fontWeight: "400",
  },

  actions: {
    display: "flex",
    gap: "12px",
    marginTop: "8px",
  },

  primaryBtn: {
    flex: 1,
    height: "46px",
    border: "none",
    borderRadius: "12px",
    background: "#2563eb",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "700",
    cursor: "pointer",
  },

  secondaryBtn: {
    flex: 1,
    height: "46px",
    borderRadius: "12px",
    border: "1px solid #dbe2ea",
    background: "#fff",
    color: "#475569",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default AddStudent;