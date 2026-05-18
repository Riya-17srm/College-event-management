import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);

  const navigate = useNavigate();

  const username = localStorage.getItem("username");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchEvents();
    fetchBookings();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/events");
      const data = res.data.data || [];
      setEvents(data);

      console.log("EVENTS:", data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/bookings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setBookings(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const upcomingEvents = events.filter((e) => {
    if (!e.date) return false;

    const eventDate = new Date(e.date);
    const today = new Date();

    eventDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    return eventDate >= today;
  });

  const upcomingPreview = upcomingEvents.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-8 transition">

      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-6 mb-6 flex justify-between items-center shadow-lg">
        <div>
          <h2 className="text-xl font-semibold">
            Good Morning! 
          </h2>
          <p className="text-sm opacity-90">
            Here's what's happening on campus today.
          </p>

          {username && (
            <span className="mt-2 inline-block bg-white/20 px-3 py-1 rounded text-xs">
              {username}
            </span>
          )}
        </div>

        <div className="text-4xl opacity-20">🎓</div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">

        <Stat title="Total Events" value={events.length} icon="📅" />

        <Stat
          title="Upcoming Events"
          value={upcomingEvents.length}
          icon="🟢"
        />

        <Stat
          title="My Registrations"
          value={bookings.length}
          icon="✅"
        />

      </div>

      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold text-gray-800 dark:text-white">
         Upcoming Events
        </h3>

        <button
          onClick={() => navigate("/events")}
          className="text-sm border border-gray-300 dark:border-gray-600 px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          View All →
        </button>
      </div>

      {upcomingPreview.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">
          No events available
        </p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {upcomingPreview.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      )}
    </div>
  );
}

function Stat({ title, value, icon }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 rounded-xl flex items-center gap-3 shadow-sm">
      <div className="text-2xl">{icon}</div>

      <div>
        <p className="text-lg font-semibold text-gray-800 dark:text-white">
          {value}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {title}
        </p>
      </div>
    </div>
  );
}