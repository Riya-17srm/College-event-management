import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!username) {
      alert("Enter username");
      return;
    }

    if (!email.includes("@gmail.com")) {
      alert("Please enter a valid Gmail");
      return;
    }

    if (password.length < 4 || password.length > 12) {
      alert("Password must be 4–12 characters");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://127.0.0.1:8000/signup", {
        username,
        email,
        password,
        role,
      });

      if (!res.data.success) {
        alert(res.data.message);
        setLoading(false);
        return;
      }

      alert("Signup successful ✅");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">

      <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm rounded-xl p-6 w-full max-w-sm">

        <h2 className="text-xl font-semibold text-gray-800 dark:text-white text-center mb-4">
          Create Account
        </h2>

        <input
          type="text"
          placeholder="Enter username"
          className="w-full mb-3 px-3 py-2 border rounded-lg text-xs text-gray-500 dark:text-gray-400"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full mb-3 px-3 py-2 border rounded-lg text-xs text-gray-500 dark:text-gray-400"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Create password"
          className="w-full mb-3 px-3 py-2 border rounded-lg text-xs text-gray-500 dark:text-gray-400"
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full mb-4 px-3 py-2 border rounded-lg"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button
          onClick={handleSignup}
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded-lg"
        >
          {loading ? "Creating..." : "Sign Up"}
        </button>

        <p className="text-xs text-center mt-4">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 cursor-pointer"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}