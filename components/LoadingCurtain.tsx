"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingCurtain() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Start animation immediately
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200); // Animation duration + small buffer

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Left Panel */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{
          duration: 1,
          ease: [0.65, 0, 0.35, 1], // Custom easing for smooth animation
        }}
        className="w-1/2 h-full bg-[#0f0f0f] border-r-2 border-[#C2AD77] relative"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#2c241b] to-[#0f0f0f]"></div>
      </motion.div>

      {/* Right Panel */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "100%" }}
        transition={{
          duration: 1,
          ease: [0.65, 0, 0.35, 1], // Custom easing for smooth animation
        }}
        className="w-1/2 h-full bg-[#0f0f0f] border-l-2 border-[#C2AD77] relative"
      >
        <div className="absolute inset-0 bg-gradient-to-l from-[#2c241b] to-[#0f0f0f]"></div>
      </motion.div>
    </div>
  );
}

