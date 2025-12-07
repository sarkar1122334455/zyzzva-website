"use client";

import RedSmokeParticles from "@/components/RedSmokeParticles";

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Long Night Background - Deep Dark Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0505] to-black z-0">
        {/* Atmospheric Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#86090A]/10 rounded-full blur-3xl"></div>
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#86090A]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[600px] h-[400px] bg-[#1a0505]/20 rounded-full blur-3xl"></div>
        </div>
        
        {/* Red Smoke Particles Animation - Behind everything */}
        <div className="absolute inset-0 z-[1]">
          <RedSmokeParticles />
        </div>
        
        {/* Atmospheric Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 z-[2]"></div>
        
        {/* Medieval Texture */}
        <div className="absolute inset-0 opacity-20 z-[2]" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(44, 36, 27, 0.2) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      {/* Main Content with Ornate Border */}
      <div className="relative z-20 w-full h-full flex flex-col justify-center items-center px-6 md:px-10 py-20">
        {/* Top Right Subtitle */}
        <div className="absolute top-20 right-6 md:right-10 text-right">
          <p className="text-xs md:text-sm text-[#C2AD77]/80 font-light uppercase tracking-widest medieval-subheading">
            Asia&apos;s Largest Cultural Extravaganza
          </p>
        </div>
        
        {/* Center Content with Double Border */}
        <div className="flex-1 flex flex-col justify-center items-center text-center border-double border-4 border-[#C2AD77] p-8 md:p-12 lg:p-16 torch-flicker">
          {/* Main Title - Valyrian Steel Effect */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tight mb-8" data-text="Euphonious X Zyzzva">
            <span className="valyrian-steel">Euphonious </span>
            <span className="text-[#86090A] font-black" style={{ textShadow: '0 0 20px rgba(134, 9, 10, 0.6)' }}>X</span>
            <span className="valyrian-steel"> Zyzzva</span>
          </h1>
          
          {/* Date */}
          <div className="text-2xl md:text-3xl lg:text-4xl text-[#C2AD77] font-light tracking-widest mb-8 medieval-subheading">
            21 - 23 MARCH
          </div>
          
          {/* Tagline */}
          <div className="max-w-3xl">
            <p className="text-lg md:text-xl lg:text-2xl text-white/90 font-light leading-relaxed italic font-sans">
              Where Art Meets Euphoria. Witness the Grandest Stage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
