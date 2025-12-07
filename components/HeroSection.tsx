"use client";

import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Cartoon Sky Background */}
      <div className="absolute inset-0 z-0" style={{
        background: 'radial-gradient(ellipse at center, #00BFFF 0%, #87CEEB 50%, #A9A9A9 100%)',
      }}></div>
      
      {/* Train Car - Left Side */}
      <div className="absolute left-0 bottom-0 w-[400px] md:w-[500px] h-[300px] md:h-[400px] z-10 transform -rotate-12 float-slow">
        <Image
          src="/train-car.png"
          alt="Subway Train"
          fill
          className="object-contain"
          priority
        />
        {/* Fallback if image doesn't exist */}
        <div className="w-full h-full bg-gradient-to-br from-spray-cyan to-subway-blue rounded-lg border-4 border-black shadow-[8px_8px_0px_#000] flex items-center justify-center">
          <span className="text-white text-2xl font-bold graffiti-text">🚆 TRAIN</span>
        </div>
      </div>

      {/* Cop and Dog - Right Side */}
      <div className="absolute right-0 bottom-0 w-[200px] md:w-[300px] h-[250px] md:h-[350px] z-5 float-slow" style={{ animationDelay: '1s' }}>
        <Image
          src="/cop-and-dog.png"
          alt="Cop and Dog"
          fill
          className="object-contain"
          priority
        />
        {/* Fallback if image doesn't exist */}
        <div className="w-full h-full bg-gradient-to-br from-brick-red to-tag-pink rounded-lg border-4 border-black shadow-[8px_8px_0px_#000] flex items-center justify-center">
          <span className="text-white text-xl font-bold graffiti-text">👮 COP</span>
        </div>
      </div>

      {/* Main Content - Center */}
      <div className="relative z-20 w-full h-full flex flex-col justify-center items-center px-6 md:px-10 py-20">
        {/* Main Title - Graffiti Style */}
        <h1 className="text-6xl md:text-8xl lg:text-9xl graffiti-text mb-8 text-center">
          SURF THE SUBWAY!
        </h1>
        
        {/* Subtitle */}
        <div className="text-2xl md:text-3xl lg:text-4xl font-bold mb-8 text-center" style={{
          color: '#FFD700',
          textShadow: '3px 3px 0px #000, -1px -1px 0px #000, 1px -1px 0px #000, -1px 1px 0px #000',
          fontFamily: 'var(--font-bouncy)',
        }}>
          Ride the Rails • Dodge the Cops • Collect Coins
        </div>
        
        {/* Hoverboard CTA Button */}
        <button className="hoverboard-button text-lg md:text-xl lg:text-2xl font-bold uppercase tracking-wide">
          START SURFING
        </button>
      </div>

      {/* Floating Coins Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1]">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 40 + 20}px`,
              height: `${Math.random() * 40 + 20}px`,
              backgroundColor: '#FFD700',
              border: '3px solid black',
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
              boxShadow: '2px 2px 0px #000',
            }}
          >
            <span className="absolute inset-0 flex items-center justify-center text-black font-bold">$</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
