"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Street Art Collection",
    category: "Graffiti",
    image: "gradient-1",
  },
  {
    id: 2,
    title: "Tag Gallery",
    category: "Art",
    image: "gradient-2",
  },
  {
    id: 3,
    title: "Urban Vibes",
    category: "Culture",
    image: "gradient-3",
  },
  {
    id: 4,
    title: "Spray Paint Works",
    category: "Street",
    image: "gradient-4",
  },
  {
    id: 5,
    title: "City Canvas",
    category: "Urban",
    image: "gradient-5",
  },
];

export default function GalleryShowcase() {
  return (
    <section id="gallery" className="relative w-full py-20 overflow-hidden bg-black">
      {/* Graffiti Wall Background - Chaotic Tagged Wall */}
      <div className="absolute inset-0 z-0">
        {/* Base Dark Wall */}
        <div className="absolute inset-0 bg-[#0a0a0a]"></div>
        
        {/* Chaotic Graffiti Tags Layer 1 - Cyan */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 400px 300px at 15% 20%, #00FFFF 0%, transparent 50%),
              radial-gradient(ellipse 350px 250px at 85% 30%, #00FFFF 0%, transparent 50%),
              radial-gradient(ellipse 300px 400px at 50% 60%, #00FFFF 0%, transparent 50%),
              radial-gradient(ellipse 250px 300px at 25% 80%, #00FFFF 0%, transparent 50%)
            `,
            mixBlendMode: 'screen',
            opacity: 0.4,
          }}
        />
        
        {/* Chaotic Graffiti Tags Layer 2 - Purple */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 380px 280px at 70% 15%, #9D00FF 0%, transparent 50%),
              radial-gradient(ellipse 320px 350px at 30% 50%, #9D00FF 0%, transparent 50%),
              radial-gradient(ellipse 280px 300px at 75% 70%, #9D00FF 0%, transparent 50%),
              radial-gradient(ellipse 350px 250px at 10% 90%, #9D00FF 0%, transparent 50%)
            `,
            mixBlendMode: 'screen',
            opacity: 0.35,
          }}
        />
        
        {/* Chaotic Graffiti Tags Layer 3 - Lime Green */}
        <div 
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 360px 320px at 45% 25%, #39FF14 0%, transparent 50%),
              radial-gradient(ellipse 300px 280px at 80% 55%, #39FF14 0%, transparent 50%),
              radial-gradient(ellipse 340px 300px at 20% 75%, #39FF14 0%, transparent 50%),
              radial-gradient(ellipse 290px 350px at 60% 90%, #39FF14 0%, transparent 50%)
            `,
            mixBlendMode: 'screen',
            opacity: 0.4,
          }}
        />
        
        {/* Additional Random Tags for Chaos */}
        {[...Array(20)].map((_, i) => {
          const colors = ['#00FFFF', '#9D00FF', '#39FF14', '#FFD600', '#FF00FF'];
          const color = colors[i % colors.length];
          const sizeX = 150 + Math.random() * 200;
          const sizeY = 100 + Math.random() * 200;
          const x = Math.random() * 100;
          const y = Math.random() * 100;
          const rotation = Math.random() * 360;
          
          return (
            <div
              key={`chaos-tag-${i}`}
              className="absolute"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: `${sizeX}px`,
                height: `${sizeY}px`,
                background: `radial-gradient(ellipse at center, ${color} 0%, transparent 60%)`,
                mixBlendMode: 'screen',
                opacity: 0.2 + Math.random() * 0.2,
                transform: `rotate(${rotation}deg)`,
                filter: 'blur(15px)',
              }}
            />
          );
        })}
        
        {/* Dark Overlay for Readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-20 container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 relative z-20">
          <h2 
            className="text-6xl md:text-7xl lg:text-8xl font-black uppercase mb-6"
            style={{
              fontFamily: 'var(--font-graffiti), "Permanent Marker", "Rubik Spray Paint", cursive',
              background: 'linear-gradient(135deg, #00FFFF 0%, #9D00FF 50%, #39FF14 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            GLIMPSE OF US
          </h2>
        </div>

        {/* 3D Carousel */}
        <div className="relative z-20">
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            navigation={true}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            modules={[EffectCoverflow, Navigation, Pagination, Autoplay]}
            className="gallery-swiper"
            style={{
              paddingTop: '60px',
              paddingBottom: '60px',
            }}
          >
            {galleryItems.map((item, index) => {
              // Determine if this is the center card
              const isCenter = index === 2 || index === Math.floor(galleryItems.length / 2);
              const borderGradient = isCenter 
                ? 'linear-gradient(135deg, #FF4500, #FFD600)' 
                : 'linear-gradient(135deg, #00FFFF, #39FF14)';
              const borderGlow = isCenter
                ? '0 0 30px rgba(255, 69, 0, 0.8), 0 0 60px rgba(255, 214, 0, 0.5)'
                : '0 0 20px rgba(0, 255, 255, 0.6), 0 0 40px rgba(57, 255, 20, 0.4)';
              
              return (
                <SwiperSlide
                  key={item.id}
                  style={{
                    width: '300px',
                    height: '400px',
                  }}
                >
                  <div className="relative w-full h-full group cursor-pointer">
                    {/* Card - Dark Metal Texture */}
                    <div
                      className="relative w-full h-full overflow-hidden"
                      style={{
                        background: `
                          repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(100,100,100,0.05) 1px, rgba(100,100,100,0.05) 2px),
                          repeating-linear-gradient(90deg, transparent, transparent 1px, rgba(80,80,80,0.05) 1px, rgba(80,80,80,0.05) 2px),
                          radial-gradient(circle at 30% 30%, rgba(60,60,60,0.2) 0%, transparent 50%),
                          linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 50%, #1a1a1a 100%)
                        `,
                        border: '4px solid',
                        borderImage: `${borderGradient} 1`,
                        boxShadow: `${borderGlow}, 8px 8px 0px #000`,
                      }}
                    >
                      {/* Metal Rivets in Corners */}
                      <div className="absolute top-2 left-2 w-3 h-3 bg-gray-600 rounded-full border border-gray-800 shadow-inner"></div>
                      <div className="absolute top-2 right-2 w-3 h-3 bg-gray-600 rounded-full border border-gray-800 shadow-inner"></div>
                      <div className="absolute bottom-2 left-2 w-3 h-3 bg-gray-600 rounded-full border border-gray-800 shadow-inner"></div>
                      <div className="absolute bottom-2 right-2 w-3 h-3 bg-gray-600 rounded-full border border-gray-800 shadow-inner"></div>

                      {/* Content */}
                      <div className="relative z-10 h-full flex flex-col justify-center items-center p-6">
                        <div className="mb-4">
                          <span 
                            className="text-white/60 text-xs font-bold uppercase tracking-widest"
                            style={{
                              fontFamily: 'var(--font-bouncy)',
                              textShadow: '2px 2px 0px #000',
                            }}
                          >
                            {item.category}
                          </span>
                        </div>
                        <h3 
                          className="text-3xl md:text-4xl font-black text-center uppercase mb-4"
                          style={{
                            fontFamily: 'var(--font-graffiti), "Permanent Marker", "Rubik Spray Paint", cursive',
                            background: 'linear-gradient(135deg, #00FFFF 0%, #9D00FF 50%, #39FF14 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            textShadow: '3px 3px 0px rgba(0,0,0,0.8)',
                            filter: 'drop-shadow(0 0 10px rgba(0, 255, 255, 0.5))',
                            lineHeight: '1.2',
                            WebkitTextStroke: '2px transparent',
                          }}
                        >
                          {item.title}
                        </h3>
                        <div 
                          className="w-20 h-1 mb-4"
                          style={{
                            background: 'linear-gradient(90deg, #00FFFF, #9D00FF, #39FF14)',
                            boxShadow: '0 0 10px rgba(0, 255, 255, 0.6)',
                          }}
                        />
                        <p 
                          className="text-white/80 text-sm font-bold text-center"
                          style={{
                            textShadow: '2px 2px 0px #000',
                            fontFamily: 'var(--font-bouncy)',
                          }}
                        >
                          View Collection →
                        </p>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>

      {/* Foreground Paint Splatters - BEHIND CARDS (z-index: 0) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Large Yellow/Orange Paint Splat - Bottom Right */}
        <div 
          className="absolute bottom-0 right-0 w-[500px] h-[400px] opacity-80"
          style={{
            background: `
              radial-gradient(ellipse 300px 250px at 60% 40%, #FFD600 0%, transparent 50%),
              radial-gradient(ellipse 200px 180px at 70% 50%, #FF4500 0%, transparent 50%),
              radial-gradient(ellipse 150px 120px at 80% 60%, #FF8C00 0%, transparent 50%)
            `,
            filter: 'blur(20px)',
            transform: 'rotate(-25deg)',
            clipPath: 'polygon(40% 0%, 100% 0%, 100% 60%, 90% 80%, 70% 100%, 30% 100%, 10% 80%, 0% 60%, 0% 20%, 20% 0%)',
          }}
        />
        
        {/* Additional Orange/Yellow Splatter Details */}
        <div 
          className="absolute bottom-10 right-20 w-64 h-64 opacity-70"
          style={{
            background: 'radial-gradient(ellipse at center, #FFD600 0%, #FF4500 40%, transparent 70%)',
            filter: 'blur(15px)',
            transform: 'rotate(15deg)',
          }}
        />

        {/* Cyan Drip - Left Side Running Down */}
        <div 
          className="absolute top-0 left-0 w-24 h-full opacity-60"
          style={{
            background: `
              linear-gradient(to bottom, #00FFFF 0%, #00FFFF 15%, transparent 100%)
            `,
            filter: 'blur(10px)',
            clipPath: 'polygon(0% 0%, 100% 0%, 80% 10%, 100% 20%, 70% 30%, 100% 40%, 60% 50%, 100% 60%, 70% 70%, 100% 80%, 50% 90%, 100% 100%, 0% 100%)',
          }}
        />
        
        {/* Additional Cyan Drip Details */}
        <div 
          className="absolute top-20 left-5 w-16 h-3/4 opacity-50"
          style={{
            background: 'linear-gradient(to bottom, #00FFFF 0%, transparent 100%)',
            filter: 'blur(8px)',
            clipPath: 'polygon(20% 0%, 100% 0%, 70% 25%, 100% 40%, 60% 55%, 100% 70%, 50% 85%, 100% 100%, 0% 100%)',
          }}
        />
        
        <div 
          className="absolute top-40 left-8 w-12 h-2/3 opacity-45"
          style={{
            background: 'linear-gradient(to bottom, #00FFFF 0%, transparent 100%)',
            filter: 'blur(6px)',
            clipPath: 'polygon(30% 0%, 100% 0%, 60% 30%, 100% 50%, 50% 70%, 100% 100%, 0% 100%)',
          }}
        />

        {/* Additional Small Splatters for Extra Messiness */}
        <div 
          className="absolute top-1/4 left-1/3 w-48 h-48 opacity-60"
          style={{
            background: 'radial-gradient(ellipse at center, #9D00FF 0%, transparent 70%)',
            filter: 'blur(12px)',
            transform: 'rotate(45deg)',
          }}
        />
        
        <div 
          className="absolute bottom-1/3 left-1/2 w-56 h-56 opacity-55"
          style={{
            background: 'radial-gradient(ellipse at center, #39FF14 0%, transparent 70%)',
            filter: 'blur(14px)',
            transform: 'rotate(-30deg)',
          }}
        />
      </div>

      {/* Custom Navigation Button Styles - Yellow Chevrons with Black Outline */}
      <style jsx global>{`
        .gallery-swiper .swiper-button-next,
        .gallery-swiper .swiper-button-prev {
          color: #FFD600 !important;
          background: rgba(0, 0, 0, 0.9) !important;
          width: 60px !important;
          height: 60px !important;
          border: 4px solid #000 !important;
          border-radius: 8px !important;
          box-shadow: 4px 4px 0px #000, 0 0 20px rgba(255, 214, 0, 0.8) !important;
        }
        
        .gallery-swiper .swiper-button-next::after,
        .gallery-swiper .swiper-button-prev::after {
          font-size: 28px !important;
          font-weight: 900 !important;
          -webkit-text-stroke: 3px #000 !important;
          text-stroke: 3px #000 !important;
          filter: drop-shadow(2px 2px 0px #000) !important;
        }
        
        .gallery-swiper .swiper-button-next:hover,
        .gallery-swiper .swiper-button-prev:hover {
          background: rgba(255, 214, 0, 0.2) !important;
          box-shadow: 4px 4px 0px #000, 0 0 30px rgba(255, 214, 0, 1) !important;
          transform: scale(1.1) !important;
        }
        
        .gallery-swiper .swiper-pagination-bullet {
          background: #FFD600 !important;
          border: 3px solid #000 !important;
          box-shadow: 2px 2px 0px #000, 0 0 10px rgba(255, 214, 0, 0.6) !important;
          width: 14px !important;
          height: 14px !important;
        }
        
        .gallery-swiper .swiper-pagination-bullet-active {
          background: #FF4500 !important;
          box-shadow: 2px 2px 0px #000, 0 0 20px rgba(255, 69, 0, 1) !important;
        }
      `}</style>
    </section>
  );
}

