"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { pageTransition, easing } from "@/lib/animations";

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export default function PageTransition({ children, className }: PageTransitionProps) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Composant pour les sections avec animation au scroll
interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const directionMap = {
    up: { y: 30, x: 0 },
    down: { y: -30, x: 0 },
    left: { x: -30, y: 0 },
    right: { x: 30, y: 0 },
  };

  const offset = directionMap[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: easing.outExpo,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Composant pour les listes avec stagger
interface StaggerListProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerList({ children, className, staggerDelay = 0.1 }: StaggerListProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.1,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Composant pour les items dans une liste stagger
interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: easing.outExpo,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Composant pour les cartes avec hover lift
interface CardHoverProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
}

export function CardHover({ children, className, as: Component = "div" }: CardHoverProps) {
  const MotionComponent = motion[Component];

  return (
    <MotionComponent
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      variants={{
        rest: {
          y: 0,
          boxShadow: "0 0 0 rgba(0,0,0,0)",
        },
        hover: {
          y: -4,
          boxShadow: "0 12px 40px -12px rgba(0,0,0,0.5)",
          transition: {
            duration: 0.25,
            ease: easing.outExpo,
          },
        },
        tap: {
          y: 0,
          scale: 0.98,
          transition: {
            duration: 0.15,
            ease: easing.outQuart,
          },
        },
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}

// Composant pour les icônes interactives
interface IconMotionProps {
  children: ReactNode;
  className?: string;
}

export function IconMotion({ children, className }: IconMotionProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25,
      }}
      className={className}
    >
      {children}
    </motion.span>
  );
}
