"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

const EDITORIAL_EASE = [0.23, 1, 0.32, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Спокойное однократное появление редакционных блоков при прокрутке.
 * Уважает prefers-reduced-motion (оставляет мягкий opacity-fade без смещения).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some", margin: "-40px" }}
      transition={{
        duration: reduce ? 0.2 : 0.46,
        delay: reduce ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface PhotoRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Плавное «проявление» фотографий (мягкий clip-path + лёгкий масштаб без рывка).
 */
export function PhotoReveal({
  children,
  className,
  delay = 0,
}: PhotoRevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0.01, clipPath: "inset(0 0 8% 0)", scale: 1.02 }
      }
      whileInView={
        reduce
          ? { opacity: 1 }
          : { opacity: 1, clipPath: "inset(0 0 0% 0)", scale: 1 }
      }
      viewport={{ once: true, amount: "some", margin: "-48px" }}
      transition={{
        duration: reduce ? 0.22 : 0.56,
        delay: reduce ? 0 : delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
