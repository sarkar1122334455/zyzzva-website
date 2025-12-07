"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SubwayCurtainProps {
  onAnimationComplete?: () => void;
}

const SubwayCurtain = ({ onAnimationComplete }: SubwayCurtainProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Wait 0.5-1s before opening
    const delay = setTimeout(() => {
      setIsOpen(true);
      
      // Call callback when doors start opening
      if (onAnimationComplete) {
        onAnimationComplete();
      }
      
      // Hide component after animation completes (0.8s)
      setTimeout(() => {
        setIsVisible(false);
      }, 800);
    }, 800); // 0.8 second delay

    return () => clearTimeout(delay);
  }, [onAnimationComplete]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Left Panel - Subway Door */}
          <motion.div
            className="absolute inset-0"
            style={{
              width: "50%",
              left: 0,
              background: `
                radial-gradient(circle at 30% 50%, rgba(31, 183, 205, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 70% 30%, rgba(255, 214, 0, 0.1) 0%, transparent 50%),
                repeating-linear-gradient(
                  90deg,
                  #8B8B8B 0px,
                  #8B8B8B 20px,
                  #6B6B6B 20px,
                  #6B6B6B 40px
                )
              `,
              backgroundColor: "#7A7A7A",
            }}
            animate={{
              x: isOpen ? "-100%" : "0%",
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              mass: 1,
            }}
          >
            {/* Graffiti Elements - Left Panel */}
            <div className="absolute inset-0 z-10">
              {/* Large Graffiti Tag */}
              <motion.div
                className="absolute top-1/4 left-1/4"
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ 
                  scale: [0.8, 1, 0.8],
                  rotate: [-10, -15, -10],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div 
                  className="px-6 py-4 border-4 border-black rounded-lg shadow-[6px_6px_0px_#000]"
                  style={{
                    background: "linear-gradient(135deg, #1FB7CD 0%, #00FFFF 100%)",
                  }}
                >
                  <span 
                    className="text-white font-black text-3xl md:text-4xl"
                    style={{
                      fontFamily: 'var(--font-graffiti), "Bangers", cursive',
                      textShadow: "3px 3px 0px #000, -1px -1px 0px #000",
                      WebkitTextStroke: "2px black",
                    }}
                  >
                    SURF
                  </span>
                </div>
              </motion.div>

              {/* Medium Tag */}
              <motion.div
                className="absolute bottom-1/3 left-1/3"
                initial={{ rotate: 8 }}
                animate={{ rotate: [8, 12, 8] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5,
                }}
              >
                <div 
                  className="px-4 py-3 border-3 border-black rounded shadow-[4px_4px_0px_#000]"
                  style={{
                    background: "linear-gradient(135deg, #FFD600 0%, #FFA500 100%)",
                  }}
                >
                  <span 
                    className="text-black font-black text-xl md:text-2xl"
                    style={{
                      fontFamily: 'var(--font-graffiti), "Bangers", cursive',
                    }}
                  >
                    TAG
                  </span>
                </div>
              </motion.div>

              {/* Spray Paint Drips */}
              <div className="absolute inset-0 pointer-events-none">
                <motion.div
                  className="absolute top-1/3 left-1/4 w-2"
                  style={{
                    height: "120px",
                    background: "linear-gradient(to bottom, #1FB7CD, transparent)",
                    transform: "rotate(15deg)",
                  }}
                  animate={{
                    height: ["120px", "140px", "120px"],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.div
                  className="absolute bottom-1/4 left-1/2 w-2"
                  style={{
                    height: "80px",
                    background: "linear-gradient(to bottom, #FFD600, transparent)",
                    transform: "rotate(-10deg)",
                  }}
                  animate={{
                    height: ["80px", "100px", "80px"],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.7,
                  }}
                />
              </div>
            </div>

            {/* Door Handle/Frame */}
            <div 
              className="absolute right-0 top-0 bottom-0 w-3"
              style={{
                background: "linear-gradient(to right, transparent, #4A4A4A, #2A2A2A)",
              }}
            />
          </motion.div>

          {/* Right Panel - Subway Door */}
          <motion.div
            className="absolute inset-0"
            style={{
              width: "50%",
              left: "50%",
              background: `
                radial-gradient(circle at 70% 50%, rgba(31, 183, 205, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 30% 30%, rgba(255, 214, 0, 0.1) 0%, transparent 50%),
                repeating-linear-gradient(
                  90deg,
                  #6B6B6B 0px,
                  #6B6B6B 20px,
                  #8B8B8B 20px,
                  #8B8B8B 40px
                )
              `,
              backgroundColor: "#7A7A7A",
            }}
            animate={{
              x: isOpen ? "100%" : "0%",
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              mass: 1,
            }}
          >
            {/* Graffiti Elements - Right Panel */}
            <div className="absolute inset-0 z-10">
              {/* Large Graffiti Tag */}
              <motion.div
                className="absolute top-1/3 right-1/4"
                initial={{ scale: 0.8, rotate: 10 }}
                animate={{ 
                  scale: [0.8, 1, 0.8],
                  rotate: [10, 15, 10],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.8,
                }}
              >
                <div 
                  className="px-6 py-4 border-4 border-black rounded-lg shadow-[6px_6px_0px_#000]"
                  style={{
                    background: "linear-gradient(135deg, #FFD600 0%, #FFA500 100%)",
                  }}
                >
                  <span 
                    className="text-black font-black text-3xl md:text-4xl"
                    style={{
                      fontFamily: 'var(--font-graffiti), "Bangers", cursive',
                      textShadow: "2px 2px 0px rgba(0,0,0,0.3)",
                    }}
                  >
                    CITY
                  </span>
                </div>
              </motion.div>

              {/* Medium Tag */}
              <motion.div
                className="absolute bottom-1/4 right-1/3"
                initial={{ rotate: -8 }}
                animate={{ rotate: [-8, -12, -8] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              >
                <div 
                  className="px-4 py-3 border-3 border-black rounded shadow-[4px_4px_0px_#000]"
                  style={{
                    background: "linear-gradient(135deg, #1FB7CD 0%, #00FFFF 100%)",
                  }}
                >
                  <span 
                    className="text-white font-black text-xl md:text-2xl"
                    style={{
                      fontFamily: 'var(--font-graffiti), "Bangers", cursive',
                      textShadow: "2px 2px 0px #000",
                    }}
                  >
                    ART
                  </span>
                </div>
              </motion.div>

              {/* Spray Paint Drips */}
              <div className="absolute inset-0 pointer-events-none">
                <motion.div
                  className="absolute top-1/2 right-1/4 w-2"
                  style={{
                    height: "100px",
                    background: "linear-gradient(to bottom, #FFD600, transparent)",
                    transform: "rotate(-15deg)",
                  }}
                  animate={{
                    height: ["100px", "120px", "100px"],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                />
                <motion.div
                  className="absolute bottom-1/3 right-1/2 w-2"
                  style={{
                    height: "90px",
                    background: "linear-gradient(to bottom, #1FB7CD, transparent)",
                    transform: "rotate(10deg)",
                  }}
                  animate={{
                    height: ["90px", "110px", "90px"],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                />
              </div>
            </div>

            {/* Door Handle/Frame */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-3"
              style={{
                background: "linear-gradient(to left, transparent, #4A4A4A, #2A2A2A)",
              }}
            />
          </motion.div>

          {/* Center Coin/Icon - Glowing and Spinning */}
          {!isOpen && (
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
              initial={{ scale: 0, rotate: 0 }}
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 360],
              }}
              transition={{
                scale: {
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                rotate: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
            >
              {/* Glowing Gold Coin */}
              <div
                className="relative w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-black shadow-[8px_8px_0px_#000] flex items-center justify-center"
                style={{
                  background: "radial-gradient(circle at 30% 30%, #FFD600, #FFA500, #FF8C00)",
                  boxShadow: `
                    8px 8px 0px #000,
                    0 0 20px rgba(255, 214, 0, 0.6),
                    0 0 40px rgba(255, 214, 0, 0.4),
                    0 0 60px rgba(255, 214, 0, 0.2)
                  `,
                }}
              >
                <span 
                  className="text-black font-black text-4xl md:text-5xl"
                  style={{
                    textShadow: "2px 2px 0px rgba(255,255,255,0.5)",
                  }}
                >
                  $
                </span>
              </div>
            </motion.div>
          )}

          {/* Optional Loading Text */}
          {!isOpen && (
            <motion.div
              className="absolute left-1/2 top-3/4 -translate-x-1/2 z-20"
              animate={{
                opacity: [0.7, 1, 0.7],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <h3
                className="text-2xl md:text-3xl lg:text-4xl font-black uppercase text-white"
                style={{
                  fontFamily: 'var(--font-bouncy), "Fredoka", sans-serif',
                  textShadow: "4px 4px 0px #000, 2px 2px 0px rgba(0,0,0,0.5), 6px 6px 0px rgba(0,0,0,0.3)",
                  WebkitTextStroke: "2px black",
                }}
              >
                LOADING...
              </h3>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SubwayCurtain;

