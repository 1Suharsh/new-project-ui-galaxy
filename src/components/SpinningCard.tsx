"use client";

import { motion, useAnimation } from "framer-motion";
import { useEffect, ReactNode } from "react";

interface SpinningCardProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export default function SpinningCard({ 
  children, 
  delay = 0, 
  duration = 3,
  className = "" 
}: SpinningCardProps) {
  const controls = useAnimation();

  useEffect(() => {
    const sequence = async () => {
      // Initial entrance animation
      await controls.start({
        opacity: 1,
        rotateY: 0,
        scale: 1,
        transition: {
          delay,
          duration: 0.8,
          ease: "easeOut"
        }
      });

      // Start continuous spinning after entrance
      await controls.start({
        rotateY: [0, 360, 0],
        transition: {
          duration,
          repeat: Infinity,
          ease: "linear"
        }
      });
    };

    sequence();
  }, [controls, delay, duration]);

  return (
    <motion.div
      initial={{ opacity: 0, rotateY: -90, scale: 0.8 }}
      animate={controls}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.3 }
      }}
      className={className}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1000px"
      }}
    >
      {children}
    </motion.div>
  );
}