import { useState } from "react";

export default function FilterBar({ onApply }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");

  return (
    <div className="flex flex-col md:flex-row gap-3 mb-6">

      <div className="flex-1 relative">
        <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
          🔍
        </span>
        <input
          placeholder="Search events by name, club, or keyword..."
          className="w-full pl-9 pr-3 py-2 text-sm border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

     
      <select
        className="px-3 py-2 text-sm border rounded-lg bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
        onChange={(e) => setType(e.target.value)}
      >
        <option value="">All Clubs</option>
        <option value="music">Music</option>
        <option value="tech">Tech</option>
        <option value="sports">Sports</option>
      </select>

     
      <select
        className="px-3 py-2 text-sm border rounded-lg bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="">All Events</option>
        <option value="workshop">Workshop</option>
        <option value="competition">Competition</option>
      </select>

     
      <button
        onClick={() => onApply({ search, type })}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 text-sm rounded-lg"
      >
        Apply
      </button>
    </div>
  );
}