"use client";

import { useEffect, useRef } from "react";

interface Meteor {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  angle: number;
}

export default function Meteors() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Create meteors
    const meteors: Meteor[] = [];
    const meteorCount = 5;

    for (let i = 0; i < meteorCount; i++) {
      meteors.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.5,
        length: Math.random() * 80 + 40,
        speed: Math.random() * 10 + 5,
        opacity: 0,
        angle: Math.random() * 30 + 30 // 30-60 degrees
      });
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      meteors.forEach((meteor, index) => {
        // Randomly trigger meteors
        if (Math.random() < 0.005) {
          meteor.opacity = 1;
          meteor.x = Math.random() * canvas.width;
          meteor.y = Math.random() * canvas.height * 0.3;
        }

        if (meteor.opacity > 0) {
          // Calculate end position based on angle
          const angleRad = (meteor.angle * Math.PI) / 180;
          const endX = meteor.x + meteor.length * Math.cos(angleRad);
          const endY = meteor.y + meteor.length * Math.sin(angleRad);

          // Create gradient for meteor trail
          const gradient = ctx.createLinearGradient(meteor.x, meteor.y, endX, endY);
          gradient.addColorStop(0, `rgba(255, 255, 255, ${meteor.opacity})`);
          gradient.addColorStop(0.5, `rgba(147, 197, 253, ${meteor.opacity * 0.8})`);
          gradient.addColorStop(1, `rgba(147, 197, 253, 0)`);

          // Draw meteor
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(endX, endY);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 2;
          ctx.lineCap = "round";
          ctx.stroke();

          // Move meteor
          meteor.x += meteor.speed * Math.cos(angleRad);
          meteor.y += meteor.speed * Math.sin(angleRad);

          // Fade out
          meteor.opacity -= 0.01;

          // Reset if faded out or off screen
          if (meteor.opacity <= 0 || meteor.x > canvas.width || meteor.y > canvas.height) {
            meteor.opacity = 0;
          }
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full -z-5 pointer-events-none"
    />
  );
}