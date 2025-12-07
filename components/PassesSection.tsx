"use client";

import { FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";

interface PassItem {
  name: string;
  price: number;
  type: string;
  includedItems: string[];
}

const passes: PassItem[] = [
  {
    name: "Popcorn",
    price: 399,
    type: "COMBO PASS",
    includedItems: ["Informals Access"],
  },
  {
    name: "Arcade",
    price: 499,
    type: "COMBO PASS",
    includedItems: ["All Gaming Events"],
  },
  {
    name: "Diva",
    price: 349,
    type: "EVENTS PASS",
    includedItems: ["Face of Saarang", "Anybody Can Design"],
  },
  {
    name: "Phoenix",
    price: 799,
    type: "WORKSHOP PASS",
    includedItems: ["Robotics Workshop", "AI & ML Workshop"],
  },
  {
    name: "Spectrum",
    price: 999,
    type: "MEGA PASS",
    includedItems: ["All Cultural Contests", "All Technical Contests"],
  },
  {
    name: "Legacy",
    price: 1299,
    type: "VIP PASS",
    includedItems: ["Pro-Show Entry", "Priority Line Access"],
  },
];

export default function PassesSection() {
  return (
    <section className="bg-[#0f0f0f] py-16">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-5xl md:text-6xl font-bold text-[#C2AD77] uppercase mb-4 medieval-heading">
            PASSES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {passes.map((pass, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
                ease: [0.25, 0.25, 0, 1],
              }}
              className="relative bg-[#1a1a1a] border-2 border-[#718096] hover:border-[#C2AD77] transition-all duration-300 overflow-hidden group iron-border"
              style={{ minHeight: "450px", width: "100%" }}
            >
              {/* Price Tag - Top Right */}
              <div className="absolute top-0 right-0 bg-[#86090A] px-4 py-2 z-10">
                <span className="text-white font-bold text-lg">
                  ₹{pass.price}
                </span>
              </div>

              {/* Content Container */}
              <div className="relative z-10 p-6 flex flex-col h-full">
                {/* Header Section */}
                <div className="mb-6 mt-2">
                  <div className="text-[#C2AD77] text-xs font-bold uppercase tracking-widest mb-3 medieval-subheading">
                    SAARANG 2026
                  </div>
                  
                  {/* Title with Gold Accent Line */}
                  <div className="flex items-center mb-3">
                    <div className="w-1 h-12 bg-[#C2AD77] mr-3"></div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-tight medieval-subheading">
                      {pass.name}
                    </h3>
                  </div>

                  {/* Badge */}
                  <div className="inline-block bg-[#86090A] px-3 py-1.5 mt-2">
                    <span className="text-white text-xs font-bold uppercase tracking-widest">
                      {pass.type}
                    </span>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 mb-6"></div>

                {/* Included Section */}
                <div className="mb-6 flex-grow">
                  <div className="mb-3">
                    <span className="text-[#C2AD77] text-xs font-bold uppercase tracking-widest medieval-subheading">
                      EVENTS INCLUDED
                    </span>
                  </div>
                  
                  <ul className="space-y-2">
                    {pass.includedItems.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start text-white text-sm font-sans">
                        <span className="text-[#C2AD77] mr-2 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Register Button */}
                <button className="mt-auto w-full bg-[#86090A] hover:bg-[#a00b0c] text-white font-bold py-3 px-4 uppercase tracking-widest transition-colors duration-300 flex items-center justify-center gap-2 group/button">
                  <span className="text-sm md:text-base">REGISTER NOW</span>
                  <div className="flex items-center gap-1">
                    <FaChevronRight className="w-3 h-3" />
                    <FaChevronRight className="w-3 h-3" />
                  </div>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

