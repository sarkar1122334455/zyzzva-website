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
    title: "Cultural Fest Showcase",
    category: "Performance",
    image: "gradient-1",
  },
  {
    id: 2,
    title: "Digital Gallery",
    category: "Art",
    image: "gradient-2",
  },
  {
    id: 3,
    title: "Concert Moments",
    category: "Music",
    image: "gradient-3",
  },
  {
    id: 4,
    title: "Festival Vibes",
    category: "Culture",
    image: "gradient-4",
  },
  {
    id: 5,
    title: "Stage Performances",
    category: "Entertainment",
    image: "gradient-5",
  },
];

const gradientClasses = [
  "bg-gradient-to-br from-[#86090A] via-[#2c241b] to-black",
  "bg-gradient-to-br from-[#86090A] via-[#1a0505] to-black",
  "bg-gradient-to-br from-[#C2AD77] via-[#2c241b] to-black",
  "bg-gradient-to-br from-[#718096] via-[#1a1a1a] to-black",
  "bg-gradient-to-br from-[#86090A] via-black to-[#2c241b]",
];

export default function GalleryShowcase() {
  return (
    <section className="relative w-full py-20 overflow-hidden bg-black">
      {/* Floating Particles/Stars Background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              backgroundColor: ['#86090A', '#C2AD77', '#718096', '#1a0505'][Math.floor(Math.random() * 4)],
              opacity: Math.random() * 0.4 + 0.2,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>

      {/* Glowing Orbs - Medieval Theme */}
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-[#86090A]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-[#C2AD77]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-[#86090A]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold text-[#C2AD77] uppercase mb-4 medieval-heading">
            EXPLORE GALLERIES
          </h2>
          <p className="text-[#718096]/80 text-sm uppercase tracking-widest medieval-subheading">Digital Gallery</p>
        </div>

        {/* 3D Carousel */}
        <div className="relative">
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
            {galleryItems.map((item, index) => (
              <SwiperSlide
                key={item.id}
                style={{
                  width: '300px',
                  height: '400px',
                }}
              >
                <div
                  className={`relative w-full h-full rounded-lg overflow-hidden group cursor-pointer iron-border ${
                    index === 1 ? 'torch-flicker' : ''
                  }`}
                  style={{
                    boxShadow: index === 1 
                      ? '0 0 30px rgba(255, 241, 144, 0.5), 0 0 60px rgba(194, 173, 119, 0.3), inset 0 0 20px rgba(134, 9, 10, 0.2)'
                      : '0 0 15px rgba(0, 0, 0, 0.8), inset 0 0 10px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  {/* Halftone/Map Effect Overlay - Sepia Tint */}
                  <div 
                    className="absolute inset-0 opacity-20 z-[5] mix-blend-multiply"
                    style={{
                      backgroundImage: `
                        radial-gradient(circle at 1px 1px, rgba(194, 173, 119, 0.3) 0.5px, transparent 0),
                        radial-gradient(circle at 5px 5px, rgba(134, 9, 10, 0.2) 0.8px, transparent 0)
                      `,
                      backgroundSize: '8px 8px, 12px 12px',
                      backgroundPosition: '0 0, 2px 2px',
                    }}
                  ></div>

                  {/* Glowing Border Animation - Gold or Fire Red */}
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{
                    background: index === 1 
                      ? 'rgba(255, 241, 144, 0.2)' 
                      : 'rgba(134, 9, 10, 0.2)',
                    filter: 'blur(10px)',
                  }}></div>

                  {/* Card Image/Background */}
                  <div className={`absolute inset-0 ${gradientClasses[index % gradientClasses.length]} opacity-90`}>
                    <div className="absolute inset-0 bg-black/50"></div>
                  </div>

                  {/* Glowing Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-end p-6">
                    <div className="mb-2">
                      <span className="text-[#C2AD77] text-xs font-bold uppercase tracking-widest medieval-subheading">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white uppercase tracking-tight mb-2 medieval-subheading">
                      {item.title}
                    </h3>
                    <div className="w-12 h-1 bg-[#C2AD77] mb-4"></div>
                    <p className="text-[#718096]/70 text-sm font-sans">
                      View Collection →
                    </p>
                  </div>

                  {/* Active Glow Effect - Gold or Fire Red */}
                  {index === 1 && (
                    <div className="absolute -inset-1 rounded-lg opacity-70 blur-xl bg-amber-500/50 torch-flicker"></div>
                  )}
                  {index !== 1 && (
                    <div className="absolute -inset-1 rounded-lg opacity-30 group-hover:opacity-50 blur-xl transition-opacity duration-300 bg-red-900/50"></div>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

    </section>
  );
}

