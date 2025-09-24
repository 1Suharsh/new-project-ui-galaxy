"use client";

import { motion } from "framer-motion";

interface SpaceTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function SpaceText({ children, className = "", delay = 0 }: SpaceTextProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}