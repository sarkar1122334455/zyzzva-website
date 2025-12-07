"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

interface CastMember {
  id: number;
  name: string;
  image: string;
}

const AboutSection = () => {
  const [activeCast, setActiveCast] = useState<number>(1);

  const castMembers: CastMember[] = [
    {
      id: 1,
      name: "TOM HARDY",
      image: "/cast/tom-hardy.jpg"
    },
    {
      id: 2,
      name: "MICHELLE WILLIAMS",
      image: "/cast/michelle-williams.jpg"
    },
    {
      id: 3,
      name: "RIZ AHMED",
      image: "/cast/riz-ahmed.jpg"
    },
    {
      id: 4,
      name: "REID SCOTT",
      image: "/cast/reid-scott.jpg"
    },
    {
      id: 5,
      name: "WOODY HARRELSON",
      image: "/cast/woody-harrelson.jpg"
    }
  ];

  return (
    <section id="about" className="relative w-full h-screen bg-[#0f0f0f] flex flex-col md:flex-row">
      {/* Column 1: Character Image (40%) */}
      <div className="w-full md:w-[40%] h-[50vh] md:h-screen relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/venom-character.jpg"
            alt="Venom"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient overlay at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/80 to-transparent" />
        </div>
      </div>

      {/* Column 2: Vertical Divider with "ABOUT" (10%) */}
      <div className="w-full md:w-[10%] h-20 md:h-screen bg-blue-950/30 flex items-center justify-center relative">
        <h2
          className="carved-stone text-6xl md:text-8xl tracking-widest"
          style={{
            writingMode: 'vertical-rl',
            textOrientation: 'mixed',
            transform: 'rotate(180deg)',
          }}
        >
          ABOUT
        </h2>
      </div>

      {/* Column 3: Content Area (50%) */}
      <div className="w-full md:w-[50%] bg-[#0f0f0f] px-6 md:px-12 lg:px-16 py-12 md:py-16 lg:py-20 flex flex-col justify-center">
        {/* Description Text */}
        <motion.div
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-white text-base md:text-lg lg:text-xl leading-relaxed max-w-xl font-light font-sans">
            One of Marvel&apos;s most enigmatic, complex and badass characters comes to the big screen,
            starring Academy Award® nominated actor Tom Hardy as the lethal protector Venom. Investigative
            journalist Eddie Brock attempts a comeback following a scandal, but his life takes a dangerous
            turn when he becomes the host of an alien symbiote that gives him a violent super alter-ego:
            Venom. Soon, he must rely on his newfound powers to protect the world from a shadowy organization
            seeking a symbiote of their own.
          </p>
        </motion.div>

        {/* Cast Section - Horizontal Row of Circles */}
        <motion.div
          className="flex flex-wrap items-end gap-4 md:gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {castMembers.map((member, index) => {
            const isActive = activeCast === member.id;
            return (
              <div
                key={member.id}
                className="flex flex-col items-center cursor-pointer"
                onClick={() => setActiveCast(member.id)}
              >
                {/* Avatar Circle */}
                <div
                  className={`relative rounded-full overflow-hidden transition-all duration-300 ${
                    isActive
                      ? 'w-24 h-24 gold-border torch-flicker'
                      : 'w-16 h-16 opacity-60 grayscale'
                  }`}
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                  {/* Placeholder for missing images */}
                  <div
                    className={`absolute inset-0 flex items-center justify-center font-bold text-white ${
                      isActive ? 'bg-[#C2AD77]/20' : 'bg-gray-800'
                    }`}
                  >
                    {member.name.charAt(0)}
                  </div>
                </div>

                {/* Name - Only show for active member (Tom Hardy) */}
                {isActive && (
                  <motion.p
                    className="mt-4 text-white font-bold text-sm md:text-base uppercase tracking-wide font-sans"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {member.name}
                  </motion.p>
                )}
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;

