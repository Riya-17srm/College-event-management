import { useState } from "react";

export default function Booking() {
  const [success, setSuccess] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">

      {/* CARD */}
      <div className="bg-white border shadow-sm rounded-xl p-6 w-full max-w-md text-center">

        <h2 className="text-lg font-semibold text-gray-800 mb-2">
          Confirm Your Booking
        </h2>

        <p className="text-sm text-gray-500 mb-5">
          Click below to reserve your spot for this event.
        </p>

      
        <button
          onClick={() => setSuccess(true)}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm transition"
        >
          Confirm Booking
        </button>

        
        {success && (
          <div className="mt-4 bg-green-100 text-green-600 text-sm py-2 rounded-lg">
            ✅ Booking successful
          </div>
        )}
      </div>
    </div>
  );
}