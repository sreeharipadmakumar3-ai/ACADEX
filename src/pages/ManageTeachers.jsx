// FILE: src/pages/ManageTeachers.jsx

import { useEffect, useState } from "react";
import {
  getAllTeachers,
  registerUser,
  getAllUsers,
  deleteUser,
  blockUser,
  unblockUser,
} from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import toast from "react-hot-toast";

const ManageTeachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({ name: "", email: "" });
  const [adding, setAdding] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    load();
  }, []);

  const load = () => {
    setLoading(true);
    getAllTeachers()
      .then((res) => setTeachers(res.data))
      .catch(() => toast.error("Unable to fetch teachers"))
      .finally(() => setLoading(false));
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!form.email.trim()) {
      toast.error("Email is required");
      return;
    }

    setAdding(true);

    try {
      const users = await getAllUsers();
      const exists = users.data.find((u) => u.email === form.email);

      if (exists) {
        toast.error("Email already exists in system");
        return;
      }

      await registerUser({
        name: form.name.trim() || "Teacher",
        email: form.email.trim(),
        password: "",
        role: "teacher",
        status: "active",
      });

      toast.success("Teacher invitation created");
      setForm({ name: "", email: "" });
      setShowForm(false);
      load();
    } catch {
      toast.error("Failed to create teacher");
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = (t) => {
    if (!window.confirm(`Remove ${t.email}?`)) return;

    toast.promise(deleteUser(t.id).then(load), {
      loading: "Removing teacher...",
      success: "Teacher removed successfully",
      error: "Failed to remove teacher",
    });
  };

  const handleBlockToggle = async (teacher) => {
    try {
      if (teacher.status === "blocked") {
        await unblockUser(teacher.id);
        toast.success("Teacher activated");
      } else {
        await blockUser(teacher.id);
        toast.success("Teacher blocked");
      }
      load();
    } catch {
      toast.error("Action failed");
    }
  };

  const active = teachers.filter(
    (t) => t.password && t.status !== "blocked"
  );

  const blocked = teachers.filter((t) => t.status === "blocked");

  const pending = teachers.filter((t) => !t.password);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-6 max-w-7xl mx-auto w-full">

          {/* HEADER */}
          <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Teacher Management
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Admin control center for managing teacher accounts
              </p>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition shadow-sm"
            >
              {showForm ? "Close" : "+ Invite Teacher"}
            </button>
          </div>

          {/* FORM */}
          {showForm && (
            <div className="bg-white p-6 rounded-2xl shadow border mb-6 max-w-md">
              <h2 className="text-lg font-semibold mb-4 text-gray-800">
                Invite New Teacher
              </h2>

              <form onSubmit={handleAdd} className="space-y-3">

                <input
                  placeholder="Teacher name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-300 outline-none"
                />

                <input
                  placeholder="Email address"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-300 outline-none"
                />

                <button
                  disabled={adding}
                  className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
                >
                  {adding ? "Creating..." : "Send Invitation"}
                </button>
              </form>
            </div>
          )}

          {/* GRID */}
          <div className="grid md:grid-cols-3 gap-6">

            {/* ACTIVE */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border">
              <h2 className="text-lg font-bold text-green-600 mb-4">
                Active Teachers ({active.length})
              </h2>

              {active.length === 0 ? (
                <p className="text-gray-400 text-sm">No active teachers</p>
              ) : (
                active.map((t) => (
                  <div
                    key={t.id}
                    className="flex justify-between items-center p-3 rounded-xl bg-gray-50 border hover:shadow-sm transition mb-3"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.email}</p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleBlockToggle(t)}
                        className="px-3 py-1 text-xs rounded-lg bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                      >
                        Block
                      </button>

                      <button
                        onClick={() => handleDelete(t)}
                        className="px-3 py-1 text-xs rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* BLOCKED */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border">
              <h2 className="text-lg font-bold text-red-600 mb-4">
                Blocked Teachers ({blocked.length})
              </h2>

              {blocked.length === 0 ? (
                <p className="text-gray-400 text-sm">No blocked teachers</p>
              ) : (
                blocked.map((t) => (
                  <div
                    key={t.id}
                    className="flex justify-between items-center p-3 rounded-xl bg-red-50 border mb-3"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.email}</p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleBlockToggle(t)}
                        className="px-3 py-1 text-xs rounded-lg bg-green-100 text-green-700 hover:bg-green-200"
                      >
                        Activate
                      </button>

                      <button
                        onClick={() => handleDelete(t)}
                        className="px-3 py-1 text-xs rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* PENDING */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border">
              <h2 className="text-lg font-bold text-blue-600 mb-4">
                Pending Invitations ({pending.length})
              </h2>

              {pending.length === 0 ? (
                <p className="text-gray-400 text-sm">No pending invites</p>
              ) : (
                pending.map((t) => (
                  <div
                    key={t.id}
                    className="flex justify-between items-center p-3 rounded-xl bg-blue-50 border mb-3"
                  >
                    <div>
                      <p className="text-sm font-medium">{t.email}</p>
                      <p className="text-xs text-gray-400">
                        Waiting for setup
                      </p>
                    </div>

                    <button
                      onClick={() => handleDelete(t)}
                      className="px-3 py-1 text-xs rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

          </div>
        </main>
      </div>
    </div>
  );
};

export default ManageTeachers;