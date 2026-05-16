import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllUsers, registerUser } from "../services/api";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import toast from "react-hot-toast";

const AddTeacher = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim()) {
      return toast.error("Please fill all fields");
    }

    setLoading(true);

    try {
      const res = await getAllUsers();

      const exists = res.data.find((u) => u.email === form.email);

      if (exists) {
        toast.error("Email already exists");
        setLoading(false);
        return;
      }

      await registerUser({
        name: form.name,
        email: form.email,
        password: "",
        role: "teacher",
      });

      toast.success("Teacher created successfully");
      navigate("/dashboard");
    } catch {
      toast.error("Something went wrong");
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
          
          <div style={styles.header}>
            <div>
              <h1 style={styles.title}>Add Teacher</h1>
              <p style={styles.subtitle}>
                Create faculty access account
              </p>
            </div>

            <button
              onClick={() => navigate("/dashboard")}
              style={styles.backBtn}
            >
              Back
            </button>
          </div>

          <div style={styles.card}>
            
            <div style={styles.top}>
              <div style={styles.icon}>👩‍🏫</div>

              <div>
                <div style={styles.cardTitle}>
                  Faculty Registration
                </div>
                <div style={styles.cardSub}>
                  Add new teacher into system
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} style={styles.form}>
              
              <div style={styles.group}>
                <label style={styles.label}>Full Name</label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter teacher name"
                  style={styles.input}
                />
              </div>

              <div style={styles.group}>
                <label style={styles.label}>Email Address</label>

                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="teacher@school.com"
                  style={styles.input}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={styles.submitBtn}
              >
                {loading ? "Creating..." : "Create Teacher"}
              </button>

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
    background: "#f5f7fb",
  },

  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },

  content: {
    padding: "24px",
    maxWidth: "700px",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },

  title: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
    color: "#111827",
  },

  subtitle: {
    marginTop: "4px",
    fontSize: "13px",
    color: "#6b7280",
  },

  backBtn: {
    border: "1px solid #d1d5db",
    background: "#fff",
    padding: "8px 14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "13px",
  },

  card: {
    background: "#fff",
    borderRadius: "18px",
    padding: "24px",
    border: "1px solid #e5e7eb",
  },

  top: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "24px",
  },

  icon: {
    width: "50px",
    height: "50px",
    borderRadius: "14px",
    background: "#111827",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "22px",
  },

  cardTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#111827",
  },

  cardSub: {
    fontSize: "13px",
    color: "#6b7280",
    marginTop: "3px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  group: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#374151",
  },

  input: {
    padding: "12px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    outline: "none",
    background: "#f9fafb",
  },

  submitBtn: {
    marginTop: "8px",
    padding: "12px",
    borderRadius: "12px",
    border: "none",
    background: "#111827",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default AddTeacher;