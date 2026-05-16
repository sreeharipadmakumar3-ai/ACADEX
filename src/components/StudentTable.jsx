
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const StudentTable = ({
  students,
  onDelete,
  onToggle,
}) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const isAdmin = user?.role === "admin";

  const [selected, setSelected] =
    useState(null);

  if (!students.length) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyTitle}>
          No Student Records
        </div>

        <div style={styles.emptySub}>
          Try adjusting filters
        </div>
      </div>
    );
  }

  return (
    <div style={styles.layout}>
      {/* LEFT */}
      <div style={styles.listPanel}>
        <div style={styles.header}>
          Students
        </div>

        {students.map((student) => (
          <div
            key={student.id}
            onClick={() =>
              setSelected(student)
            }
            style={{
              ...styles.row,
              ...(selected?.id ===
              student.id
                ? styles.activeRow
                : {}),
            }}
          >
            <div style={styles.leftInfo}>
              <div style={styles.avatar}>
                {student.name
                  ?.charAt(0)
                  .toUpperCase()}
              </div>

              <div>
                <div style={styles.name}>
                  {student.name}
                </div>

                <div style={styles.meta}>
                  #{student.id} •{" "}
                  {student.course}
                </div>
              </div>
            </div>

            <span
              style={{
                ...styles.status,
                ...(student.status ===
                "active"
                  ? styles.active
                  : styles.inactive),
              }}
            >
              {student.status}
            </span>
          </div>
        ))}
      </div>

      {/* RIGHT */}
      <div style={styles.detailPanel}>
        {selected ? (
          <>
            <div style={styles.profile}>
              <div style={styles.bigAvatar}>
                {selected.name
                  ?.charAt(0)
                  .toUpperCase()}
              </div>

              <div>
                <div
                  style={styles.profileName}
                >
                  {selected.name}
                </div>

                <div
                  style={styles.profileId}
                >
                  Student #{selected.id}
                </div>
              </div>
            </div>

            <div style={styles.info}>
              <div>
                📧 {selected.email}
              </div>

              <div>
                📱 {selected.phone}
              </div>

              <div>
                📚 {selected.course}
              </div>

              <div>
                Status :
                <span
                  style={{
                    marginLeft: "6px",
                    fontWeight: "600",
                    color:
                      selected.status ===
                      "active"
                        ? "#16a34a"
                        : "#dc2626",
                  }}
                >
                  {selected.status}
                </span>
              </div>
            </div>

            <div style={styles.actions}>
              <button
                onClick={() =>
                  navigate(
                    `/edit-student/${selected.id}`
                  )
                }
                style={styles.editBtn}
              >
                Edit
              </button>

              <button
                onClick={() =>
                  onToggle(selected)
                }
                style={{
                  ...styles.toggleBtn,
                  ...(selected.status ===
                  "active"
                    ? styles.blockBtn
                    : styles.unblockBtn),
                }}
              >
                {selected.status ===
                "active"
                  ? "Block"
                  : "Activate"}
              </button>

              {isAdmin && (
                <button
                  onClick={() =>
                    onDelete(selected.id)
                  }
                  style={styles.deleteBtn}
                >
                  Delete
                </button>
              )}
            </div>
          </>
        ) : (
          <div style={styles.placeholder}>
            Select a student
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  layout: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "16px",
  },

  listPanel: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    overflow: "hidden",
  },

  header: {
    padding: "14px",
    fontSize: "14px",
    fontWeight: "700",
    borderBottom: "1px solid #f1f5f9",
  },

  row: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px",
    cursor: "pointer",
    borderBottom: "1px solid #f3f4f6",
    transition: "0.2s",
  },

  activeRow: {
    background: "#f8fafc",
  },

  leftInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "10px",
    background: "#111827",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
  },

  name: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#111827",
  },

  meta: {
    fontSize: "11px",
    color: "#9ca3af",
    marginTop: "2px",
  },

  status: {
    padding: "4px 10px",
    borderRadius: "999px",
    fontSize: "11px",
    fontWeight: "600",
  },

  active: {
    background: "#dcfce7",
    color: "#166534",
  },

  inactive: {
    background: "#fee2e2",
    color: "#991b1b",
  },

  detailPanel: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    padding: "18px",
  },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "18px",
  },

  bigAvatar: {
    width: "50px",
    height: "50px",
    borderRadius: "12px",
    background: "#111827",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "700",
    fontSize: "18px",
  },

  profileName: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#111827",
  },

  profileId: {
    fontSize: "12px",
    color: "#9ca3af",
  },

  info: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    fontSize: "13px",
    color: "#4b5563",
  },

  actions: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  editBtn: {
    height: "40px",
    border: "none",
    borderRadius: "10px",
    background: "#111827",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600",
  },

  toggleBtn: {
    height: "40px",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
  },

  blockBtn: {
    background: "#fef3c7",
    color: "#92400e",
  },

  unblockBtn: {
    background: "#dcfce7",
    color: "#166534",
  },

  deleteBtn: {
    height: "40px",
    border: "none",
    borderRadius: "10px",
    background: "#fee2e2",
    color: "#991b1b",
    cursor: "pointer",
    fontWeight: "600",
  },

  placeholder: {
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#9ca3af",
    fontSize: "14px",
  },

  empty: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "14px",
    padding: "60px 20px",
    textAlign: "center",
  },

  emptyTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#111827",
  },

  emptySub: {
    fontSize: "13px",
    color: "#9ca3af",
    marginTop: "6px",
  },
};

export default StudentTable;