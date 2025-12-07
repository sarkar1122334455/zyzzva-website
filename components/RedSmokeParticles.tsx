"use client";

import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";

export default function RedSmokeParticles() {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full" style={{ filter: 'blur(1.5px)' }}>
      <Particles
        id="red-smoke-particles"
        init={particlesInit}
        className="absolute inset-0 w-full h-full"
        options={{
        background: {
          color: {
            value: "transparent",
          },
        },
        fpsLimit: 120,
        particles: {
          number: {
            value: 100,
            density: {
              enable: true,
              area: 800,
            },
          },
          color: {
            value: ["#dc2626", "#ef4444", "#f87171", "#991b1b", "#b91c1c", "#7f1d1d"], // Various red shades for smoke
          },
          shape: {
            type: "circle",
          },
          opacity: {
            value: { min: 0.4, max: 0.8 },
            animation: {
              enable: true,
              speed: 1,
              sync: false,
            },
          },
          size: {
            value: { min: 50, max: 150 },
            animation: {
              enable: true,
              speed: 2,
              sync: false,
            },
          },
          move: {
            enable: true,
            direction: "none",
            outModes: {
              default: "bounce",
            },
            random: true,
            speed: { min: 0.5, max: 2 },
            straight: false,
            attract: {
              enable: false,
            },
            drift: {
              enable: true,
              random: {
                enable: true,
              },
              value: 1,
            },
          },
          twinkle: {
            particles: {
              enable: true,
              frequency: 0.03,
              opacity: 0.4,
            },
          },
        },
        interactivity: {
          detectsOn: "parent",
          events: {
            onHover: {
              enable: true,
              mode: "repulse",
            },
            onClick: {
              enable: true,
              mode: "push",
            },
            resize: true,
          },
          modes: {
            repulse: {
              distance: 250,
              duration: 0.4,
              factor: 4,
              speed: 2,
              easing: "ease-out-quad",
            },
            push: {
              quantity: 2,
            },
            remove: {
              quantity: 2,
            },
          },
        },
        detectRetina: true,
        smooth: true,
      }}
      />
    </div>
  );
}

