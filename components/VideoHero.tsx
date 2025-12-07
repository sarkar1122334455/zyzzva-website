"use client";

import { useState, useRef, useEffect } from "react";

interface VideoHeroProps {
  shouldPlay?: boolean;
}

const VideoHero = ({ shouldPlay = false }: VideoHeroProps) => {
  const [isVideoDone, setIsVideoDone] = useState(false);
  const [isMuted, setIsMuted] = useState(true); // Default: muted (toggled on)
  const videoRef = useRef<HTMLVideoElement>(null);

  // Ensure video is muted on mount
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  }, []);

  // Play video when shouldPlay becomes true
  useEffect(() => {
    if (shouldPlay && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.muted = true; // Ensure muted when starting
      setIsMuted(true);
      
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.error("Auto-play was prevented:", error);
        });
      }
    }
  }, [shouldPlay]);

  const handleVideoEnd = () => {
    // Pause the video on the last frame
    if (videoRef.current) {
      videoRef.current.pause();
    }
    // Delay the UI fade-in to keep the final frame visible longer
    setTimeout(() => {
      setIsVideoDone(true);
    }, 1500); // 1.5 second delay before UI appears
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {/* Full-Screen Video */}
      <video
        ref={videoRef}
        muted={isMuted}
        playsInline
        preload="auto"
        poster="/hero-poster.jpg"
        onEnded={handleVideoEnd}
        className="object-cover w-full h-full absolute inset-0 z-0"
        style={{ WebkitPlaysinline: true } as React.CSSProperties}
      >
        <source src="/hero-intro.webm" type="video/webm" />
        <source src="/hero-intro.mp4" type="video/mp4" />
        {/* Fallback if video doesn't exist */}
        Your browser does not support the video tag.
      </video>

      {/* Mute/Unmute Toggle Button */}
      <button
        onClick={toggleMute}
        className="absolute top-4 right-4 md:top-6 md:right-6 z-30 bg-black/50 hover:bg-black/70 rounded-full p-3 transition-all duration-300 border-2 border-white/30 hover:border-white"
        aria-label={isMuted ? "Unmute video" : "Mute video"}
      >
        {isMuted ? (
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
            />
          </svg>
        ) : (
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
            />
          </svg>
        )}
      </button>

      {/* UI Elements Container - Fades in after video */}
      <div
        className={`relative z-10 h-full flex flex-col transition-opacity duration-1000 ease-in-out ${
          isVideoDone ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Navbar - Absolute Top */}
        <nav className="absolute top-0 left-0 right-0 flex justify-between items-center px-6 md:px-10 py-4 md:py-6 z-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slime-green transform rotate-45"></div>
            <div className="text-xl md:text-2xl font-bold tracking-widest text-white uppercase graffiti-text">
              EUPHONIOUS X ZYZZVA
            </div>
          </div>

          {/* Navigation Links - Centered */}
          <ul className="hidden lg:flex space-x-6 xl:space-x-8 text-xs md:text-sm font-semibold uppercase tracking-wide text-white">
            <li className="hover:text-slime-green cursor-pointer transition-colors" style={{ fontFamily: 'var(--font-bouncy)' }}>EVENTS</li>
            <li className="hover:text-slime-green cursor-pointer transition-colors" style={{ fontFamily: 'var(--font-bouncy)' }}>GALLERY</li>
            <li className="hover:text-slime-green cursor-pointer transition-colors" style={{ fontFamily: 'var(--font-bouncy)' }}>ABOUT</li>
            <li className="hover:text-slime-green cursor-pointer transition-colors" style={{ fontFamily: 'var(--font-bouncy)' }}>TICKETS</li>
            <li className="hover:text-slime-green cursor-pointer transition-colors" style={{ fontFamily: 'var(--font-bouncy)' }}>TEAM</li>
          </ul>

          {/* CTA Right */}
          <div className="flex items-center gap-4 md:gap-6">
            <span className="text-white text-xs md:text-sm font-semibold uppercase cursor-pointer hover:text-slime-green transition-colors" style={{ fontFamily: 'var(--font-bouncy)' }}>
              LOGIN
            </span>
            <button className="hoverboard-button text-xs md:text-sm px-4 py-2">
              REGISTER
            </button>
          </div>
        </nav>

        {/* CTA Button - Bottom Center */}
        <div className="flex-1 flex items-end justify-center pb-12 md:pb-16">
          <button 
            onClick={() => {
              const gallerySection = document.getElementById('gallery');
              if (gallerySection) {
                gallerySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="hoverboard-button text-lg md:text-xl lg:text-2xl font-bold uppercase tracking-wide px-8 py-4"
          >
            CULTURE MEETS CHAOS
          </button>
        </div>
      </div>
    </section>
  );
};

export default VideoHero;

