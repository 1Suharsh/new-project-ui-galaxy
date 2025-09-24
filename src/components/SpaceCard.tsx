"use client";

import { motion } from "framer-motion";

interface SpaceCardProps {
  children: React.ReactNode;
  delay?: number;
}

export default function SpaceCard({ children, delay = 0 }: SpaceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        delay, 
        duration: 0.6, 
        ease: "easeOut"
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
    >
      {children}
    </motion.div>
  );
}