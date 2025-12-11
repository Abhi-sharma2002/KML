import { useState } from "react";
import { motion } from "framer-motion";
import HeroVd from "../assets/HeroVd.mp4";

const Hero = () => {
  const [isMuted, setIsMuted] = useState(true);

  const toggleSound = () => {
    setIsMuted(!isMuted);
  };

  return (
    <section className="h-screen w-full flex flex-col md:flex-row relative">

      {/* LEFT SIDE — NAME */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center bg-black/40 z-10">
        <div className="text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            Sidharth <span className="text-purple-600">Sharma</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="mt-3 text-lg md:text-2xl text-gray-200"
          >
            Kajal Mixing Lab
          </motion.h2>
        </div>
      </div>

      {/* RIGHT SIDE — VIDEO */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden">
        <motion.video
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 3.5, ease: "easeOut" }}
        >
          <source src={HeroVd} type="video/mp4" />
        </motion.video>

        {/* Overlay for cinematic effect */}
        <div className="absolute inset-0 bg-black/25"></div>

        {/* Sound toggle button */}
        <button
          onClick={toggleSound}
          className="absolute bottom-5 right-5 bg-purple-500/80 text-white px-4 py-2 rounded-md hover:bg-purple-600 transition"
        >
          {isMuted ? "Unmute" : "Mute"}
        </button>
      </div>

    </section>
  );
};

export default Hero;
