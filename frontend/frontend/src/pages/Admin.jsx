import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const [form, setForm] = useState({
    name: "",
    type: "",
    price: "",
    time: "",
    date: "",
    capacity: "",
    location: "",
    artist: "",
    description: "",
  });

  const [file, setFile] = useState(null);

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // 🔒 Admin check
  if (role !== "admin") {
    return (
      <div className="p-6">
        <h2 className="text-red-500 font-medium">Access denied</h2>
      </div>
    );
  }

  // 🔄 Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🚀 Create event
  const createEvent = async () => {
    if (!file) {
      alert("Please upload an image");
      return;
    }

    if (
      !form.name ||
      !form.type ||
      !form.price ||
      !form.time ||
      !form.date ||
      !form.capacity ||
      !form.location ||
      !form.artist ||
      !form.description
    ) {
      alert("Please fill all fields");
      return;
    }

    const formData = new FormData();

    formData.append("name", form.name);
    formData.append("type", form.type);
    formData.append("price", Number(form.price));
    formData.append("time", form.time);
    formData.append("date", form.date);
    formData.append("capacity", Number(form.capacity));
    formData.append("location", form.location);
    formData.append("artist", form.artist);
    formData.append("description", form.description);
    formData.append("file", file);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/events/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.data.success) {
        alert(res.data.message);
        return;
      }

      alert("Event created successfully ✅");
      navigate("/events");

    } catch (err) {
      alert(JSON.stringify(err.response?.data));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">

      {/* HEADER */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">
        Create Event
      </h1>

      {/* FORM CARD */}
      <div className="bg-white shadow-sm border rounded-xl p-6 max-w-2xl">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <Input name="name" placeholder="Event Name" onChange={handleChange} />
          <Input name="type" placeholder="Event Type" onChange={handleChange} />
          <Input name="price" placeholder="Price" onChange={handleChange} />
          <Input name="time" placeholder="Time" onChange={handleChange} />

        
          <input
            type="date"
            name="date"
            onChange={handleChange}
            className="input text-sm text-gray-600 block mb-1"
          />

          <Input name="capacity" placeholder="Capacity" onChange={handleChange} />
          <Input name="location" placeholder="Location" onChange={handleChange} />
          <Input name="artist" placeholder="Organizer / Artist" onChange={handleChange} />

        </div>

   
        <textarea
          name="description"
          placeholder="Event Description"
          onChange={handleChange}
          className="text-xs text-gray-500 dark:text-gray-400 text-sm text-gray-600 block mb-1"
        />

        {/* FILE UPLOAD */}
        <div className="mt-4">
          <label className="text-xs text-gray-500 dark:text-gray-400 text-sm text-gray-600 block mb-1">
            Upload Image
          </label>
          <input 
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="text-xs text-gray-500 dark:text-gray-400 text-sm text-gray-600 block mb-1"
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={createEvent}
          className="text-xs text-gray-500 dark:text-gray-400 mt-6 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm transition"
        >
          Create Event
        </button>

      </div>
    </div>
  );
}


function Input({ name, placeholder, onChange }) {
  return (
    <input
      name={name}
      placeholder={placeholder}
      onChange={onChange}
      className="input text-xs text-gray-500 dark:text-gray-400"
    />
  );
}