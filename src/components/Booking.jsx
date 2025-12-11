import React from "react";

const Booking = () => {
  const services = [
    {
      title: "Book Cinematic Video",
      description:
        "Capture your special moments like never before. Our cinematic videos turn memories into storytelling masterpieces that last a lifetime.",
      color: "#a78bfa",
      badge: "Popular",
      link: "https://www.google.com/search?q=cinematic+video+services",
    },
    {
      title: "Book Events",
      description:
        "From weddings to grand celebrations, we make your events unforgettable with seamless coverage and attention to detail.",
      color: "#818cf8",
      badge: "Hot",
      link: "https://www.google.com/search?q=event+booking+services",
    },
    {
      title: "Book Camera",
      description:
        "High-quality camera rentals for your photography or videography needs. Crystal-clear shots for every occasion.",
      color: "#f9a8d4",
      badge: "Best Seller",
      link: "https://www.google.com/search?q=camera+rental+services",
    },
    {
      title: "Book Album",
      description:
        "Preserve memories beautifully with custom-designed albums. Elegant layouts and premium prints for every moment.",
      color: "#60a5fa",
      badge: "Top Choice",
      link: "https://www.google.com/search?q=photo+album+services",
    },
    {
      title: "Book Drone",
      description:
        "Take your shots to new heights with aerial drone photography. Stunning overhead views and cinematic angles.",
      color: "#34d399",
      badge: "Trending",
      link: "https://www.google.com/search?q=drone+photography+services",
    },
    {
      title: "Book Special Shots",
      description:
        "Unique shots for extraordinary moments. Slow-motion magic, time-lapse artistry, and creative excellence in every frame.",
      color: "#fcd34d",
      badge: "Exclusive",
      link: "https://www.google.com/search?q=special+shot+photography",
    },
  ];

  return (
    <div className="bg-gradient-to-br from-[#8c7bd9] to-[#6d5fc4] min-h-screen flex flex-col items-center py-10">
      {/* Our Services Card */}
      <div className="w-full max-w-6xl bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-10 flex flex-col items-center justify-center mb-10">
        <h1 className="text-5xl font-bold text-white text-center">
          Our Services
        </h1>
      </div>

      {/* Horizontal Scroll Cards */}
      <div
        id="tasklist"
        className="w-full max-w-6xl flex gap-5 overflow-x-auto px-2"
      >
        {services.map((service, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-72 h-80 p-5 rounded-2xl shadow-lg text-white flex flex-col justify-start"
            style={{ backgroundColor: service.color }}
          >
            <div className="flex justify-between items-center">
              <h3 className="bg-red-600 text-sm px-3 py-1 rounded">Trending</h3>
              <h4 className="text-sm">#{index + 1}</h4>
            </div>
            <h2 className="mt-5 text-2xl font-semibold">{service.title}</h2>
            <p className="text-sm mt-2">{service.description}</p>
            <a
              href={"#"}
              target="_blank"
              className="mt-auto mx-auto bg-white text-black px-4 py-2 rounded-lg font-semibold cursor-pointer hover:bg-gray-200 transition"
            >
              Click Me
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Booking;
