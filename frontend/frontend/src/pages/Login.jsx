import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!username) {
      alert("Enter username");
      return;
    }

    if (password.length < 4 || password.length > 12) {
      alert("Password must be 4–12 characters");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/login", {
        username,
        password,
      });

      if (!res.data.success) {
        alert(res.data.message);
        return;
      }

      const { token, role, username: name } = res.data.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("username", name);

      navigate("/dashboard");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">

      <div className="bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm rounded-xl p-6 w-full max-w-sm">

        <h2 className="text-xl font-semibold text-gray-800 dark:text-white text-center mb-4">
          Welcome Back 👋
        </h2>

        <input
          type="text"
          placeholder="Enter username"
          className="w-full mb-3 px-3 py-2 border rounded-lg text-xs text-gray-500 dark:text-gray-400"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter your password"
          className="w-full mb-4 px-3 py-2 border rounded-lg text-xs text-gray-500 dark:text-gray-400"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-white py-2 rounded-lg"
        >
          Login
        </button>

        <p className="text-xs text-center mt-4">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-blue-600 cursor-pointer"
          >
            Sign up
          </span>
        </p>

      </div>
    </div>
  );
}