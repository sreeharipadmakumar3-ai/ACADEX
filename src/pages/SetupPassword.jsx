
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { updatePassword } from "../services/api";

const SetupPassword = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const pendingUser = JSON.parse(sessionStorage.getItem("pendingUser"));

  // ✅ SAFE navigation (no navigate inside render)
  useEffect(() => {
    if (!pendingUser) {
      navigate("/login", { replace: true });
    }
  }, [pendingUser, navigate]);

  const handleSetup = async (e) => {
    e.preventDefault();
    setError("");

    if (!pendingUser) {
      navigate("/login", { replace: true });
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      // ✅ Update only password field (PATCH)
      await updatePassword(pendingUser.id, password);

      // clear temp session
      sessionStorage.removeItem("pendingUser");

      // login user with updated password
      const updatedUser = {
        ...pendingUser,
        password,
      };

      login(updatedUser);

      // redirect based on role
      navigate("/students", { replace: true });
    } catch (err) {
      setError("Failed to save password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Prevent UI crash if user is missing
  if (!pendingUser) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">

        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🔐</div>
          <h1 className="text-2xl font-bold text-gray-800">
            Set Your Password
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Welcome, <strong>{pendingUser.name}</strong>. Create a password to continue.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSetup} className="space-y-4">

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              New Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save Password & Continue"}
          </button>

        </form>
      </div>
    </div>
  );
};

export default SetupPassword;