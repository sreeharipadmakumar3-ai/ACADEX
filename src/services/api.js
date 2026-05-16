// FILE: src/services/api.js

import axios from "axios";

const BASE_URL = "http://localhost:3000";

const api = axios.create({
  baseURL: BASE_URL,
});

/* ─────────────────────────────
   USERS / AUTH
───────────────────────────── */

export const getAllUsers = () => api.get("/users");

export const getUserById = (id) => api.get(`/users/${id}`);

export const registerUser = async (userData) => {
  const { data } = await getAllUsers();

  const maxId = data.reduce((max, u) => Math.max(max, Number(u.id)), 0);

  return api.post("/users", {
    id: String(maxId + 1),
    ...userData,
    status: "active", // ✅ default active
  });
};

export const updateUser = (id, data) =>
  api.patch(`/users/${id}`, data);

export const updatePassword = (id, password) =>
  updateUser(id, { password });

export const deleteUser = (id) =>
  api.delete(`/users/${id}`);

/* ─────────────────────────────
   🔥 NEW: BLOCK / UNBLOCK TEACHER
───────────────────────────── */

export const blockUser = (id) =>
  api.patch(`/users/${id}`, { status: "blocked" });

export const unblockUser = (id) =>
  api.patch(`/users/${id}`, { status: "active" });

/* ─────────────────────────────
   TEACHERS
───────────────────────────── */

export const getAllTeachers = () =>
  api.get("/users?role=teacher");

/* ─────────────────────────────
   STUDENTS
───────────────────────────── */

export const getAllStudents = () => api.get("/students");

export const getStudentById = (id) =>
  api.get(`/students/${id}`);

export const addStudent = async (studentData) => {
  const { data } = await getAllStudents();

  const maxId = data.reduce((max, s) => Math.max(max, Number(s.id)), 0);

  return api.post("/students", {
    id: String(maxId + 1),
    ...studentData,
  });
};

export const updateStudent = (id, data) =>
  api.put(`/students/${id}`, data);

export const deleteStudent = (id) =>
  api.delete(`/students/${id}`);

export const toggleStudentStatus = (id, status) =>
  api.patch(`/students/${id}`, { status });

/* ─────────────────────────────
   COURSES
───────────────────────────── */

export const getAllCourses = () => api.get("/courses");

export const addCourse = async (courseData) => {
  const { data } = await getAllCourses();

  const maxId = data.reduce((max, c) => Math.max(max, Number(c.id)), 0);

  return api.post("/courses", {
    id: String(maxId + 1),
    ...courseData,
  });
};

export const deleteCourse = (id) =>
  api.delete(`/courses/${id}`);