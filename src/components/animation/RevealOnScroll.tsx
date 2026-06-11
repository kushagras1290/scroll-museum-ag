"use client";

import { motion } from "framer-motion";

export default function RevealOnScroll({ 
  children, 
  delay = 0,
  className = ""
}: { 
  children: React.ReactNode, 
  delay?: number,
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80, scale: 0.96, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
