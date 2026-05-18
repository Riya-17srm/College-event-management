import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-r from-black via-gray-900 to-black flex items-center justify-center px-4">

      {/* HERO */}
      <div
        className="relative w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1501281668745-f7f57925c3b4")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

        {/* CONTENT */}
        <div className="relative z-10 p-10 md:p-16 text-center text-white">

          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Discover Amazing Events
          </h1>

          <p className="text-gray-300 mb-6 text-lg">
            Concerts, fests, workshops — all in one place
          </p>

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-pink-500 px-6 py-3 rounded-lg hover:scale-105 transition"
          >
            Explore Now
          </button>

        </div>
      </div>
    </div>
  );
}