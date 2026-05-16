
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getAllUsers, updateUser } from "../services/api";
import toast from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [tab, setTab] = useState("login");
  const [loading, setLoading] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const [regForm, setRegForm] = useState({
    email: "",
    name: "",
    password: "",
    confirmPassword: "",
  });

  // LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await getAllUsers();

      const user = res.data.find(
        (u) => u.email === loginForm.email
      );

      if (!user) {
        toast.error("Account not found");
        return;
      }

      if (user.password !== loginForm.password) {
        toast.error("Invalid credentials");
        return;
      }

      login(user);

      toast.success(`Welcome back ${user.name}`);

      navigate(
        user.role === "admin"
          ? "/dashboard"
          : "/students"
      );
    } catch {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  // REGISTER
  const handleRegister = async (e) => {
    e.preventDefault();

    if (
      regForm.password !== regForm.confirmPassword
    ) {
      return toast.error(
        "Passwords do not match"
      );
    }

    setLoading(true);

    try {
      const res = await getAllUsers();

      const existing = res.data.find(
        (u) => u.email === regForm.email
      );

      if (!existing)
        return toast.error(
          "Email not pre-approved by admin"
        );

      if (existing.password)
        return toast.error("Already registered");

      await updateUser(existing.id, {
        name: regForm.name,
        password: regForm.password,
      });

      toast.success("Account created!");

      setTab("login");
    } catch {
      toast.error("Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050816] overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute w-[600px] h-[600px] bg-blue-600 blur-[120px] opacity-30 rounded-full top-[-150px] left-[-150px]" />

        <div className="absolute w-[500px] h-[500px] bg-purple-600 blur-[120px] opacity-30 rounded-full bottom-[-150px] right-[-120px]" />
      </div>

      {/* CARD */}
      <div className="relative w-full max-w-4xl mx-4 grid md:grid-cols-2 rounded-3xl overflow-hidden border border-white/10 shadow-2xl backdrop-blur-2xl bg-white/5">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center p-10 text-white bg-gradient-to-br from-blue-600/20 to-purple-600/20">

          {/* LOGO + TITLE */}
          <div className="flex items-center gap-4 mb-10">

            {/* ROUND ICON */}
            <div className="w-16 h-16 rounded-full overflow-hidden border border-white/20 bg-white/10 backdrop-blur-md shadow-lg">
              <img
                src="./icon.png"
                alt="Acadex Logo"
                className="w-full h-full object-cover"
              />
            </div>

            {/* TITLE */}
            <div>
              <h1 className="text-4xl font-bold leading-tight">
                Acadex
              </h1>

              <p className="text-sm text-white/60 mt-1">
                Management System
              </p>
            </div>

          </div>

          {/* DESCRIPTION */}
          <p className="mt-4 text-white/70">
            A powerful and modern platform for
            seamless management of students,
            teachers, and courses.
          </p>

          {/* FEATURES */}
          <div className="mt-10 space-y-3 text-sm text-white/60">
            <p>
              ⚡ Fast, smooth, and responsive user
              experience
            </p>

            <p>
              🔐 Secure authentication with
              protected access
            </p>

            <p>
              📊 Smart analytics for real-time
              decision making
            </p>

            <p>
              🎓 Role-based system for structured
              access control
            </p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 md:p-12 text-white">

          {/* TITLE */}
          <div className="text-center mb-8">

            <h2 className="text-3xl font-bold tracking-wide">
              {tab === "login"
                ? "Welcome Back"
                : "Create Account"}
            </h2>

            <p className="text-white/50 text-sm mt-2">
              {tab === "login"
                ? "Sign in to continue to dashboard"
                : "Register new teacher account"}
            </p>

          </div>

          {/* TABS */}
          <div className="flex mb-6 bg-white/10 rounded-xl p-1">

            <button
              onClick={() => setTab("login")}
              className={`flex-1 py-2 rounded-lg text-sm transition ${
                tab === "login"
                  ? "bg-white text-black font-semibold"
                  : "text-white/60"
              }`}
            >
              Login
            </button>

            <button
              onClick={() => setTab("register")}
              className={`flex-1 py-2 rounded-lg text-sm transition ${
                tab === "register"
                  ? "bg-white text-black font-semibold"
                  : "text-white/60"
              }`}
            >
              Register
            </button>

          </div>

          {/* LOGIN FORM */}
          {tab === "login" && (
            <form
              onSubmit={handleLogin}
              className="space-y-4"
            >

              <input
                type="email"
                placeholder="Email address"
                value={loginForm.email}
                onChange={(e) =>
                  setLoginForm({
                    ...loginForm,
                    email: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 focus:ring-2 focus:ring-blue-400 outline-none"
              />

              <input
                type="password"
                placeholder="Password"
                value={loginForm.password}
                onChange={(e) =>
                  setLoginForm({
                    ...loginForm,
                    password: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 focus:ring-2 focus:ring-blue-400 outline-none"
              />

              <button
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 font-semibold hover:scale-[1.02] transition"
              >
                {loading
                  ? "Signing in..."
                  : "Sign In"}
              </button>

            </form>
          )}

          {/* REGISTER FORM */}
          {tab === "register" && (
            <form
              onSubmit={handleRegister}
              className="space-y-4"
            >

              <input
                type="email"
                placeholder="Admin approved email"
                value={regForm.email}
                onChange={(e) =>
                  setRegForm({
                    ...regForm,
                    email: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10"
              />

              <input
                type="text"
                placeholder="Full name"
                value={regForm.name}
                onChange={(e) =>
                  setRegForm({
                    ...regForm,
                    name: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10"
              />

              <input
                type="password"
                placeholder="Password"
                value={regForm.password}
                onChange={(e) =>
                  setRegForm({
                    ...regForm,
                    password: e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10"
              />

              <input
                type="password"
                placeholder="Confirm password"
                value={regForm.confirmPassword}
                onChange={(e) =>
                  setRegForm({
                    ...regForm,
                    confirmPassword:
                      e.target.value,
                  })
                }
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10"
              />

              <button
                disabled={loading}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 font-semibold hover:scale-[1.02] transition"
              >
                {loading
                  ? "Creating..."
                  : "Create Account"}
              </button>

            </form>
          )}

        </div>
      </div>
    </div>
  );
};

export default Login;