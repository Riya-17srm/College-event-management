import { useState } from "react";

export default function SidebarFilter({ onApply }) {
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [date, setDate] = useState("");

  return (
    <div className="w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 p-5 min-h-screen">

   
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-6">
        Filters
      </h2>

      <div className="mb-4">
        <label className="text-xs text-gray-500 dark:text-gray-400">
          Event Type
        </label>
        <input
          placeholder="tech, music..."
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full mt-1 px-3 py-2 text-sm border rounded-lg 
                     bg-white dark:bg-gray-800 
                     text-gray-800 dark:text-white 
                     border-gray-300 dark:border-gray-600 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="mb-4">
        <label className="text-xs text-gray-500 dark:text-gray-400">
          Location
        </label>
        <input
          placeholder="auditorium..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full mt-1 px-3 py-2 text-sm border rounded-lg 
                     bg-white dark:bg-gray-800 
                     text-gray-800 dark:text-white 
                     border-gray-300 dark:border-gray-600 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      
      <div className="mb-4">
        <label className="text-xs text-gray-500 dark:text-gray-400">
          Price Range
        </label>

        <div className="flex gap-2 mt-1">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-1/2 px-3 py-2 text-sm border rounded-lg 
                       bg-white dark:bg-gray-800 
                       text-gray-800 dark:text-white 
                       border-gray-300 dark:border-gray-600 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-1/2 px-3 py-2 text-sm border rounded-lg 
                       bg-white dark:bg-gray-800 
                       text-gray-800 dark:text-white 
                       border-gray-300 dark:border-gray-600 
                       focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

    
      <div className="mb-6">
        <label className="text-xs text-gray-500 dark:text-gray-400">
          Date
        </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full mt-1 px-3 py-2 text-sm border rounded-lg 
                     bg-white dark:bg-gray-800 
                     text-gray-800 dark:text-white 
                     border-gray-300 dark:border-gray-600 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* APPLY BUTTON */}
      <button
        onClick={() =>
          onApply({
            type,
            location,
            minPrice,
            maxPrice,
            date,
          })
        }
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm transition"
      >
        Apply Filters
      </button>
    </div>
  );
}