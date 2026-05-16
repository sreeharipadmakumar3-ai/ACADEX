
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCourses, addCourse, deleteCourse } from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import toast from "react-hot-toast";

const AddCourse = () => {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [courseName, setCourseName] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = () => {
    setFetching(true);
    getAllCourses()
      .then((res) => setCourses(res.data))
      .catch(() => toast.error("Failed to load courses"))
      .finally(() => setFetching(false));
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    const trimmed = courseName.trim();
    if (!trimmed) return toast.error("Course name required");

    const exists = courses.find(
      (c) => c.name.toLowerCase() === trimmed.toLowerCase()
    );

    if (exists) return toast.error("Course already exists");

    setLoading(true);
    try {
      await addCourse({ name: trimmed });
      toast.success("Course added successfully");
      setCourseName("");
      fetchCourses();
    } catch {
      toast.error("Failed to add course");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (course) => {
    if (!window.confirm(`Delete "${course.name}"?`)) return;

    toast.promise(deleteCourse(course.id).then(fetchCourses), {
      loading: "Removing course...",
      success: "Course removed",
      error: "Delete failed",
    });
  };

  return (
    <div style={styles.layout}>
      <Sidebar />

      <div style={styles.main}>
        <Navbar />

        <div style={styles.content}>
          {/* PAGE HEADER */}
          <div style={styles.pageHeader}>
            <h1 style={styles.title}>Course Management</h1>
            <p style={styles.subtitle}>
              Create, manage and organize academic courses
            </p>
          </div>

          {/* GRID */}
          <div style={styles.grid}>
            {/* ADD COURSE CARD */}
            <div style={styles.card}>
              <div style={styles.cardTitle}>Create New Course</div>

              <form onSubmit={handleAdd} style={styles.form}>
                <label style={styles.label}>Course Name</label>

                <input
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="e.g. Artificial Intelligence"
                  style={styles.input}
                />

                <button
                  disabled={loading}
                  style={styles.primaryBtn}
                >
                  {loading ? "Creating..." : "Add Course"}
                </button>
              </form>
            </div>

            {/* COURSE LIST */}
            <div style={styles.card}>
              <div style={styles.cardTitle}>
                Available Courses ({courses.length})
              </div>

              {fetching ? (
                <div style={styles.emptyText}>Loading courses...</div>
              ) : courses.length === 0 ? (
                <div style={styles.emptyText}>
                  No courses available yet
                </div>
              ) : (
                <div style={styles.list}>
                  {courses.map((course) => (
                    <div key={course.id} style={styles.listItem}>
                      <div style={styles.courseName}>
                        📘 {course.name}
                      </div>

                      <button
                        onClick={() => handleDelete(course)}
                        style={styles.deleteBtn}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* BACK BUTTON */}
          <button
            onClick={() => navigate("/dashboard")}
            style={styles.backBtn}
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  layout: {
    display: "flex",
    minHeight: "100vh",
    background: "#f8fafc",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  content: {
    padding: "24px",
  },

  pageHeader: {
    marginBottom: "20px",
  },

  title: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#111827",
    margin: 0,
  },

  subtitle: {
    fontSize: "13px",
    color: "#6b7280",
    marginTop: "6px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "18px",
    maxWidth: "900px",
  },

  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "18px",
    border: "1px solid #e5e7eb",
  },

  cardTitle: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "16px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  label: {
    fontSize: "13px",
    fontWeight: "500",
    color: "#4b5563",
  },

  input: {
    height: "44px",
    border: "1px solid #d1d5db",
    borderRadius: "10px",
    padding: "0 12px",
    fontSize: "14px",
    outline: "none",
    background: "#fff",
  },

  primaryBtn: {
    height: "44px",
    border: "none",
    borderRadius: "10px",
    background: "#111827",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    borderRadius: "10px",
    background: "#f9fafb",
  },

  courseName: {
    fontSize: "14px",
    color: "#111827",
    fontWeight: "500",
  },

  deleteBtn: {
    border: "none",
    background: "#fee2e2",
    color: "#dc2626",
    padding: "7px 12px",
    borderRadius: "8px",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
  },

  emptyText: {
    padding: "20px 0",
    textAlign: "center",
    color: "#9ca3af",
    fontSize: "13px",
  },

  backBtn: {
    marginTop: "20px",
    border: "none",
    background: "transparent",
    color: "#6b7280",
    fontSize: "13px",
    cursor: "pointer",
  },
};
export default AddCourse;