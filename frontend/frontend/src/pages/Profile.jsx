import { useEffect, useState } from "react";
import axios from "axios";

export default function Profile() {
  const [bookings, setBookings] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        setBookings(res.data.data || []);
      })
      .catch((err) => console.log(err));
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-8 transition-colors duration-300">

      {/* 🔹 HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
          My Registrations
        </h1>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          {bookings.length} event{bookings.length !== 1 && "s"} registered
        </p>
      </div>

      {/* 🔹 EMPTY STATE */}
      {bookings.length === 0 ? (
        <div className="text-gray-500 dark:text-gray-400 mt-10">
          No bookings yet
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">

          {bookings.map((b, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 rounded-xl shadow-sm flex gap-4 items-center transition"
            >

              {/* 🖼 IMAGE */}
              <img
                src={b.event?.image || "https://via.placeholder.com/150"}
                alt="event"
                className="w-20 h-20 object-cover rounded-lg"
              />

              {/* 📄 DETAILS */}
              <div className="flex-1">

                <h3 className="font-semibold text-gray-800 dark:text-white">
                  {b.event?.name || "Untitled Event"}
                </h3>

                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  📍 {b.event?.location || "Unknown"}
                </p>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  ⏰ {b.event?.time || "TBD"}
                </p>

                <div className="flex justify-between items-center mt-2 text-sm">

                  <span className="text-gray-600 dark:text-gray-300">
                    Tickets: {b.tickets || 1}
                  </span>

                  <span className="text-green-600 dark:text-green-400 font-medium">
                    {b.event?.price === 0 || b.event?.price === "0"
                      ? "Free"
                      : b.event?.price
                      ? `₹${b.event.price}`
                      : "N/A"}
                  </span>

                </div>
              </div>

              {/* ✅ STATUS */}
              <span className="text-xs bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 px-2 py-1 rounded-full">
                Confirmed
              </span>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}