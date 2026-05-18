import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function EventCard({ event = {}, onDelete }) {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");


  const handleDelete = async (e) => {
    e.stopPropagation();

    if (!window.confirm("Delete this event?")) return;

    try {
      const res = await axios.delete(
        `http://127.0.0.1:8000/events/${event.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message || "Deleted");

      if (onDelete) onDelete(event.id);

    } catch (err) {
      alert(err.response?.data?.detail || "Delete failed");
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => navigate(`/event/${event.id}`)}
      className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-4 cursor-pointer relative hover:shadow-md transition-all duration-200"
    >

     
      {role === "admin" && (
        <button
          onClick={handleDelete}
          className="absolute top-3 right-3 bg-red-100 dark:bg-red-500/20 text-red-500 px-2 py-1 text-xs rounded hover:bg-red-200 dark:hover:bg-red-500/30 transition"
        >
          Delete
        </button>
      )}

      {/* 🔹 HEADER */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-xl">
          
        </div>

        <div>
          <p className="text-xs font-semibold text-blue-600 uppercase">
            {event.type || "EVENT"}
          </p>

          <h3 className="font-semibold text-gray-800 dark:text-white line-clamp-1">
            {event.name || "Untitled Event"}
          </h3>
        </div>
      </div>

     
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
        📅{" "}
        {event.date
          ? new Date(event.date).toLocaleDateString()
          : "No date"}{" "}
        &nbsp;  {event.time || "TBD"}
      </p>

  
      <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-3">
        {event.description || "No description available"}
      </p>

     
      {event.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {event.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      
      <div className="flex justify-between items-center mt-2">

        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/event/${event.id}`);
          }}
          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm transition"
        >
          View Details →
        </button>

        <span className="text-green-600 dark:text-green-400 font-medium text-sm">
          {event.price === 0 || event.price === "0"
            ? "Free Entry"
            : event.price
            ? `₹${event.price}`
            : "N/A"}
        </span>
      </div>
    </motion.div>
  );
}