"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Fotoğraflar için tek tip giriş: görünür olduğunda perde gibi aşağıdan açılır.
 * Yalnızca görsellerde kullanılır; metinler hareketsiz kalır.
 */
export function RevealImage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(14% 0% 0% 0% round 1.25rem)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1.25rem)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
