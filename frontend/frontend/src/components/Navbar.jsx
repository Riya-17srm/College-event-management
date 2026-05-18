import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [token, setToken] = useState(localStorage.getItem("token"));
  const [username, setUsername] = useState(localStorage.getItem("username"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  useEffect(() => {
    setToken(localStorage.getItem("token"));
    setUsername(localStorage.getItem("username"));
    setRole(localStorage.getItem("role"));
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const handleLogout = () => {
    localStorage.clear();
    setToken(null);
    setUsername(null);
    setRole(null);
    navigate("/login");
  };

  return (
    <div className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-3 flex justify-between items-center transition-colors duration-300">

      <div
        onClick={() => navigate("/dashboard")}
        className="flex items-center gap-2 cursor-pointer"
      >
        <span className="text-lg">🎓</span>
        <div>
          <h1 className="font-bold text-blue-600">SRM Events</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Campus Event Hub
          </p>
        </div>
      </div>

      <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
        <button onClick={() => navigate("/dashboard")} className="hover:text-blue-600 dark:hover:text-blue-400 transition">
          Dashboard
        </button>

        <button onClick={() => navigate("/events")} className="hover:text-blue-600 dark:hover:text-blue-400 transition">
          Events
        </button>

        <button onClick={() => navigate("/profile")} className="hover:text-blue-600 dark:hover:text-blue-400 transition">
          My Registrations
        </button>
      </div>

      <div className="flex items-center gap-3">

        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 hover:scale-105 transition"
        >
          {dark ? "☀️" : "🌙"}
        </button>

        {!token && (
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm"
          >
            Login
          </button>
        )}

        {token && (
          <>
            {role === "admin" && (
              <button
                onClick={() => navigate("/admin")}
                className="bg-green-100 text-green-600 px-3 py-1 rounded-lg text-sm hover:bg-green-200 transition"
              >
                Admin Panel
              </button>
            )}

            <span className="bg-blue-100 text-blue-600 text-xs px-3 py-1 rounded-full">
              {username || "User"}
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-100 text-red-500 px-3 py-1 rounded-lg text-sm hover:bg-red-200 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}