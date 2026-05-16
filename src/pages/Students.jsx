import { useEffect, useMemo, useRef, useState } from "react";
import {
  getAllStudents,
  deleteStudent,
  toggleStudentStatus,
  getAllCourses,
} from "../services/api";

import StudentTable from "../components/StudentTable";
import Pagination from "../components/Pagination";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import toast from "react-hot-toast";

const STUDENTS_PER_PAGE = 5;

const Students = () => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);

  const filterRef = useRef(null);

  // -----------------------------
  // Data fetching
  // -----------------------------
  useEffect(() => {
    loadStudents();
    loadCourses();
  }, []);

  const loadStudents = () => {
    setLoading(true);

    getAllStudents()
      .then((res) => {
        const sorted = res.data.sort(
          (a, b) => Number(a.id) - Number(b.id)
        );
        setStudents(sorted);
      })
      .catch(() => toast.error("Failed to load students."))
      .finally(() => setLoading(false));
  };

  const loadCourses = () => {
    getAllCourses()
      .then((res) => setCourses(res.data))
      .catch(() => {});
  };

  // -----------------------------
  // Close filter dropdown on outside click
  // -----------------------------
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // -----------------------------
  // Actions
  // -----------------------------
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this student?"))
      return;

    toast.promise(deleteStudent(id).then(loadStudents), {
      loading: "Deleting student...",
      success: "Student deleted successfully.",
      error: "Failed to delete student.",
    });
  };

  const handleToggleStatus = (student) => {
    const newStatus =
      student.status === "active" ? "blocked" : "active";

    toast.promise(
      toggleStudentStatus(student.id, newStatus).then(loadStudents),
      {
        loading: "Updating status...",
        success: `Student ${newStatus} successfully.`,
        error: "Failed to update status.",
      }
    );
  };

  // -----------------------------
  // Filtering logic
  // -----------------------------
  const filteredStudents = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();

    return students.filter((student) => {
      const matchesSearch =
        !query ||
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        String(student.id).includes(query);

      const matchesCourse =
        courseFilter === "All" ||
        student.course === courseFilter;

      const matchesStatus =
        statusFilter === "All" ||
        student.status === statusFilter;

      return matchesSearch && matchesCourse && matchesStatus;
    });
  }, [students, searchQuery, courseFilter, statusFilter]);

  // -----------------------------
  // Pagination
  // -----------------------------
  const totalPages = Math.ceil(
    filteredStudents.length / STUDENTS_PER_PAGE
  );

  const safePage = Math.min(currentPage, totalPages || 1);

  const paginatedStudents = filteredStudents.slice(
    (safePage - 1) * STUDENTS_PER_PAGE,
    safePage * STUDENTS_PER_PAGE
  );

  // -----------------------------
  // Helpers
  // -----------------------------
  const activeFilterCount = useMemo(() => {
    return [courseFilter !== "All", statusFilter !== "All"].filter(
      Boolean
    ).length;
  }, [courseFilter, statusFilter]);

  const resetFilters = () => {
    setCourseFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-6">

          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">
              👨‍🎓 Students
            </h2>

            <span className="text-sm text-gray-400">
              {filteredStudents.length} result
              {filteredStudents.length !== 1 && "s"}
            </span>
          </div>

          {/* Search + Filter */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-4 flex flex-wrap gap-3 items-center">

            <input
              value={searchQuery}
              onChange={handleSearch}
              placeholder="Search by ID, name or email..."
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm flex-1 min-w-[200px] focus:outline-none focus:ring-2 focus:ring-blue-300"
            />

            {/* Filters */}
            <div className="relative" ref={filterRef}>

              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className={`flex items-center gap-2 border rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeFilterCount
                    ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                ⚙️ Filters
                {activeFilterCount > 0 && (
                  <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {filterOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white border rounded-xl shadow-lg p-4 z-20">
                  {/* Course filter */}
                  <select
                    value={courseFilter}
                    onChange={(e) => {
                      setCourseFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full border rounded-lg p-2 text-sm mb-3"
                  >
                    <option value="All">All Courses</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>

                  {/* Status filter */}
                  <div className="flex gap-2 mb-3">
                    {["All", "active", "blocked"].map((s) => (
                      <button
                        key={s}
                        onClick={() => {
                          setStatusFilter(s);
                          setCurrentPage(1);
                        }}
                        className={`flex-1 text-xs py-1.5 rounded-lg border ${
                          statusFilter === s
                            ? "bg-blue-100 text-blue-700"
                            : "text-gray-500"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>

                  {activeFilterCount > 0 && (
                    <button
                      onClick={resetFilters}
                      className="w-full text-sm text-red-500"
                    >
                      Clear Filters
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-xl shadow-sm p-4">

            {loading ? (
              <p className="text-center text-gray-400 py-8">
                Loading students...
              </p>
            ) : (
              <>
                <StudentTable
                  students={paginatedStudents}
                  onDelete={handleDelete}
                  onToggle={handleToggleStatus}
                />

                <Pagination
                  currentPage={safePage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            )}

          </div>
        </main>
      </div>
    </div>
  );
};

export default Students;