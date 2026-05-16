import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllStudents,
  getAllTeachers,
  getAllCourses,
} from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

/* ─────────────────────────────────────────────
   SIMPLE COUNTER
───────────────────────────────────────────── */

const useCounter = (target) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;

    const step = Math.ceil(target / 40);

    const timer = setInterval(() => {
      current += step;

      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [target]);

  return count;
};

/* ─────────────────────────────────────────────
   SIMPLE CHART
───────────────────────────────────────────── */

const MiniBar = ({ value, color }) => (
  <div style={styles.barWrap}>
    <div
      style={{
        ...styles.bar,
        width: `${value}%`,
        background: color,
      }}
    />
  </div>
);

/* ─────────────────────────────────────────────
   STAT CARD
───────────────────────────────────────────── */

const StatCard = ({
  title,
  value,
  icon,
  color,
  percent,
}) => {
  const count = useCounter(value);

  return (
    <div style={styles.statCard}>
      <div style={styles.statTop}>
        <div
          style={{
            ...styles.iconBox,
            background: color,
          }}
        >
          {icon}
        </div>

        <div style={styles.percent}>
          {percent}%
        </div>
      </div>

      <div style={styles.statValue}>
        {count}
      </div>

      <div style={styles.statLabel}>
        {title}
      </div>

      <MiniBar value={percent} color={color} />
    </div>
  );
};

/* ─────────────────────────────────────────────
   ACTION CARD
───────────────────────────────────────────── */

const ActionCard = ({
  title,
  desc,
  icon,
  onClick,
}) => (
  <div
    style={styles.actionCard}
    onClick={onClick}
  >
    <div style={styles.actionIcon}>
      {icon}
    </div>

    <div style={styles.actionTitle}>
      {title}
    </div>

    <div style={styles.actionDesc}>
      {desc}
    </div>
  </div>
);
/* ─────────────────────────────────────────────
   DASHBOARD
───────────────────────────────────────────── */

const Dashboard = () => {
  const navigate = useNavigate();

  const { user } = useAuth();

  const [students, setStudents] =
    useState([]);

  const [teachers, setTeachers] =
    useState(0);

  const [courses, setCourses] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    Promise.all([
      getAllStudents(),
      getAllTeachers(),
      getAllCourses(),
    ])
      .then(([s, t, c]) => {
        setStudents(s.data);
        setTeachers(t.data.length);
        setCourses(c.data.length);
      })
      .finally(() => setLoading(false));
  }, []);

  const total = students.length;

  const active = students.filter(
    (s) => s.status === "active"
  ).length;

  const blocked = students.filter(
    (s) => s.status === "blocked"
  ).length;

  const activePercent = total
    ? Math.round((active / total) * 100)
    : 0;

  return (
    <div style={styles.layout}>
      <Sidebar />

      <div style={styles.main}>
        <Navbar />

        <div style={styles.content}>
          {/* HERO */}

          <div style={styles.hero}>
            <div>
              <div style={styles.heroSmall}>
                Welcome back 👋
              </div>

              <div style={styles.heroTitle}>
                {user?.name}
              </div>

              <div style={styles.heroSub}>
                Academic Management Dashboard
              </div>
            </div>

            <div style={styles.live}>
              🟢 System Live
            </div>
          </div>

          {/* STATS */}

          {loading ? (
            <div style={styles.loading}>
              Loading...
            </div>
          ) : (
            <div style={styles.statsGrid}>
              <StatCard
                title="Students"
                value={total}
                color="#111827"
                percent={100}
              />

              <StatCard
                title="Active"
                value={active}
                color="#22c55e"
                percent={activePercent}
              />

              <StatCard
                title="Blocked"
                value={blocked}
                color="#ef4444"
                percent={30}
              />

              <StatCard
                title="Teachers"
                value={teachers}
                color="#f59e0b"
                percent={70}
              />

              <StatCard
                title="Courses"
                value={courses}
                color="#8b5cf6"
                percent={60}
              />
            </div>
          )}

          {/* BOTTOM */}

          <div style={styles.bottomGrid}>
            {/* ACTIONS */}

            <div style={styles.panel}>
              <div style={styles.sectionTitle}>
                Quick Actions
              </div>

              <div style={styles.actionsGrid}>
                <ActionCard
                  icon="👨‍🎓"
                  title="Students"
                  desc="Manage all students"
                  onClick={() =>
                    navigate("/students")
                  }
                />

                <ActionCard
                  icon="➕"
                  title="Add Student"
                  desc="Create student profile"
                  onClick={() =>
                    navigate("/add-student")
                  }
                />

                <ActionCard
                  icon="👩‍🏫"
                  title="Teachers"
                  desc="Manage teachers"
                  onClick={() =>
                    navigate(
                      "/manage-teachers"
                    )
                  }
                />

                <ActionCard
                  icon="📚"
                  title="Courses"
                  desc="Manage courses"
                  onClick={() =>
                    navigate("/add-course")
                  }
                />
              </div>
            </div>

            {/* ACTIVITY */}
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

  hero: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "20px",
    padding: "24px",
    marginBottom: "24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "16px",
  },

  heroSmall: {
    fontSize: "13px",
    color: "#9ca3af",
    fontWeight: "700",
  },

  heroTitle: {
    fontSize: "32px",
    fontWeight: "900",
    color: "#111827",
    marginTop: "6px",
  },

  heroSub: {
    marginTop: "8px",
    color: "#6b7280",
    fontSize: "14px",
  },

  live: {
    background: "#dcfce7",
    color: "#166534",
    padding: "10px 16px",
    borderRadius: "999px",
    fontWeight: "700",
    fontSize: "12px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(220px,1fr))",
    gap: "18px",
    marginBottom: "24px",
  },

  statCard: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "20px",
    padding: "20px",
  },

  statTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconBox: {
    width: "52px",
    height: "52px",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "22px",
  },

  percent: {
    fontSize: "13px",
    fontWeight: "700",
    color: "#6b7280",
  },

  statValue: {
    fontSize: "34px",
    fontWeight: "900",
    color: "#111827",
    marginTop: "18px",
  },

  statLabel: {
    fontSize: "12px",
    color: "#9ca3af",
    marginTop: "4px",
    fontWeight: "700",
    textTransform: "uppercase",
  },

  barWrap: {
    width: "100%",
    height: "8px",
    background: "#f3f4f6",
    borderRadius: "999px",
    marginTop: "18px",
    overflow: "hidden",
  },

  bar: {
    height: "100%",
    borderRadius: "999px",
  },

  bottomGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "20px",
  },

  panel: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "20px",
    padding: "20px",
  },

  sectionTitle: {
    fontSize: "16px",
    fontWeight: "800",
    color: "#111827",
    marginBottom: "20px",
  },

  actionsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "14px",
  },

  actionCard: {
    border: "1px solid #e5e7eb",
    borderRadius: "16px",
    padding: "16px",
    background: "#fff",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    minHeight: "150px",
    transition: "0.2s",
  },

  actionIcon: {
    width: "46px",
    height: "46px",
    borderRadius: "12px",
    background: "#111827",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    marginBottom: "14px",
  },

  actionTitle: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "6px",
  },

  actionDesc: {
    fontSize: "12px",
    color: "#6b7280",
    lineHeight: "1.4",
  },

  loading: {
    padding: "40px",
    textAlign: "center",
    color: "#6b7280",
  },
};
export default Dashboard;