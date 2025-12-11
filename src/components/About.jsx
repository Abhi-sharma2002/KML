import React, { useEffect, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Facebook,
} from "lucide-react";

const About = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("about");
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
          setShow(true);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      id="about"
      className="relative min-h-screen w-full flex items-center justify-center py-16 px-6"
    >
      {/* CINEMATIC BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?auto=format&fit=crop&w=2000&q=80"
          alt="Cinematic Background"
          className="w-full h-full object-cover brightness-50"
        />
      </div>

      {/* GLASS EFFECT LAYER */}
      <div
        className={`relative z-10 max-w-5xl w-full grid md:grid-cols-2 gap-10 p-6 transition-all duration-700 ${
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* ADDRESS CARD */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl hover:bg-white/20 transition duration-500">
          <h2 className="text-3xl font-bold text-white mb-6">📍 Address</h2>

          <div className="space-y-4 text-gray-200 text-lg">
            <p className="flex items-center gap-3">
              <MapPin className="text-pink-400" />
              Parwalpur, Nalanda, Bihar
            </p>

            <p className="ml-9 -mt-2 text-gray-400 text-sm">
              Near Post Office
            </p>

            <p className="flex items-center gap-3">
              <Phone className="text-green-400" /> 8877710
            </p>

            <p className="flex items-center gap-3">
              <Mail className="text-blue-300" /> contact@example.com
            </p>

            <p className="flex items-center gap-3">
              <MessageCircle className="text-green-500" /> WhatsApp: 8877710
            </p>
          </div>
        </div>

        {/* SOCIAL HANDLES */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl hover:bg-white/20 transition duration-500">
          <h2 className="text-3xl font-bold text-white mb-6">
            🌐 Social Handles
          </h2>

          <div className="space-y-5 text-gray-200 text-lg">
            <a className="flex items-center gap-4 hover:text-blue-400 transition cursor-pointer">
              <Facebook /> Facebook
            </a>

            <a className="flex items-center gap-4 hover:text-pink-400 transition cursor-pointer">
              <Instagram /> Instagram
            </a>

            <a className="flex items-center gap-4 hover:text-green-500 transition cursor-pointer">
              <MessageCircle /> WhatsApp Business
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
