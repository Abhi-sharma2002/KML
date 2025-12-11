import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Cursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* Outer Glow Circle */}
      <motion.div
        className="fixed top-0 left-0 w-16 h-16 rounded-full pointer-events-none z-[999]"
        style={{
          background:
            "radial-gradient(circle, #00f0ff50 0%, transparent 70%)",
          backdropFilter: "blur(10px)",
        }}
        animate={{
          x: pos.x - 32,
          y: pos.y - 32,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      />

      {/* Inner Neon Dot */}
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[1000]"
        style={{
          background: "#00f0ff",
          boxShadow: "0 0 12px #00f0ff, 0 0 24px #00f0ff80",
        }}
        animate={{
          x: pos.x - 8,
          y: pos.y - 8,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />
    </>
  );
};

export default Cursor;
