import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [tickets, setTickets] = useState(1);

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/events")
      .then((res) => {
        const found = res.data.data.find((e) => e.id == id);
        setEvent(found);
      })
      .catch((err) => console.log(err));
  }, [id]);

  
  const handleBooking = async () => {
    if (!token) {
      alert("Please login first");
      return;
    }

    if (tickets < 1) {
      alert("Invalid ticket count");
      return;
    }

    if (tickets > event.seats_left) {
      alert("Not enough seats available");
      return;
    }

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/book",
        {
          event_id: event.id,
          tickets: Number(tickets),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);
      navigate("/profile");

    } catch (err) {
      alert(JSON.stringify(err.response?.data));
    }
  };

  if (!event) {
    return (
      <div className="p-6 text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">

      {/* MAIN CONTAINER */}
      <div className="max-w-5xl mx-auto">

        {/* IMAGE */}
        <img
          src={event.image || "https://via.placeholder.com/800"}
          className="w-full h-80 object-cover rounded-xl shadow-sm"
        />

        {/* CONTENT */}
        <div className="mt-6 grid md:grid-cols-3 gap-6">

          {/* LEFT: DETAILS */}
          <div className="md:col-span-2 bg-white border rounded-xl p-6 shadow-sm">

            <h1 className="text-2xl font-semibold text-gray-800 mb-3">
              {event.name}
            </h1>

            <div className="text-sm text-gray-600 space-y-2">
              <p><span className="font-medium">Type:</span> {event.type}</p>
              <p><span className="font-medium">Location:</span> {event.location}</p>

              <p>
                <span className="font-medium">Date:</span>{" "}
                {event.date
                  ? new Date(event.date).toLocaleDateString()
                  : "Not specified"}
              </p>

              <p><span className="font-medium">Time:</span> {event.time}</p>

              <p>
                <span className="font-medium">Price:</span>{" "}
                {event.price === 0 || event.price === "0"
                  ? "Free Entry"
                  : `₹${event.price}`}
              </p>

              <p>
                <span className="font-medium">Seats Left:</span>{" "}
                {event.seats_left}
              </p>
            </div>

            {/* DESCRIPTION */}
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                Description
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                {event.description}
              </p>
            </div>
          </div>

          {/* RIGHT: BOOKING CARD */}
          <div className="bg-white border rounded-xl p-5 shadow-sm h-fit">

            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Book Tickets
            </h2>

            {/* TICKET INPUT */}
            <div className="mb-4">
              <label className="text-sm text-gray-500 block mb-1">
                Number of Tickets
              </label>
              <input
                type="number"
                min="1"
                max={event.seats_left}
                value={tickets}
                onChange={(e) => setTickets(e.target.value)}
                className="w-full px-3 py-2 text-sm text-gray-500 dark:text-gray-400 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* BOOK BUTTON */}
            <button
              onClick={handleBooking}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm transition"
            >
              Book Now
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}