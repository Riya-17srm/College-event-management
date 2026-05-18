import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/EventCard";
import SidebarFilter from "../components/SidebarFilter";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/events");
      const data = res.data.data || [];

      setEvents(data);
      setFiltered(data);

    } catch (err) {
      console.log("Fetch error:", err);
    }
  };


  const handleDelete = (id) => {
    const updated = events.filter((e) => e.id !== id);
    setEvents(updated);
    setFiltered(updated);
  };

  const applyFilters = ({
    type,
    location,
    minPrice,
    maxPrice,
    date,
  }) => {
    let temp = [...events];

    if (type) {
      temp = temp.filter((e) =>
        (e.type || "").toLowerCase().includes(type.toLowerCase())
      );
    }

    if (location) {
      temp = temp.filter((e) =>
        (e.location || "").toLowerCase().includes(location.toLowerCase())
      );
    }

    if (minPrice) {
      temp = temp.filter((e) =>
        Number(e.price) >= Number(minPrice)
      );
    }

    if (maxPrice) {
      temp = temp.filter((e) =>
        Number(e.price) <= Number(maxPrice)
      );
    }

    if (date) {
      temp = temp.filter((e) =>
        e.date?.startsWith(date)
      );
    }

    setFiltered(temp);
  };

  return (
    <div className="flex bg-gray-50 dark:bg-gray-900 min-h-screen">

      <SidebarFilter onApply={applyFilters} />


      <div className="flex-1 p-6">

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">
            Campus Events
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Discover events happening at SRM
          </p>
        </div>

        {/* EVENTS */}
        {filtered.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 mt-6">
            No events found
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filtered.map((e) => (
              <EventCard
                key={e.id}
                event={e}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}