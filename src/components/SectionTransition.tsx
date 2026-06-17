/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface SectionTransitionProps {
  id: string;
  activeSection: string;
  sectionIdList: string[];
  children: React.ReactNode;
  className?: string;
}

export function SectionTransition({
  id,
  activeSection,
  sectionIdList,
  children,
  className = "",
}: SectionTransitionProps) {
  const prefersReducedMotion = useReducedMotion();
  const currentIndex = sectionIdList.indexOf(id);
  const activeIndex = sectionIdList.indexOf(activeSection);

  // Determine the spatial relational state relative to scroll flow
  let state: "active" | "past" | "upcoming" = "upcoming";
  if (currentIndex === activeIndex) {
    state = "active";
  } else if (currentIndex < activeIndex) {
    state = "past";
  } else {
    state = "upcoming";
  }

  // Animation variants representing "falling into the next chapter"
  const variants = {
    active: {
      opacity: 1,
      y: 0,
      scale: 1.0,
      filter: "blur(0px)",
      pointerEvents: "auto" as const,
      transition: {
        type: "spring",
        stiffness: 90,     // Snappy tension
        damping: 14,       // Controlled speed down
        mass: 0.75,         // Fast downward weight
        restDelta: 0.001,
      },
    },
    // Left-behind sections fall/slump downward and fade
    past: {
      opacity: 0,
      y: 120, // push downwards
      scale: 0.92, // shrink down
      filter: "blur(5px)",
      pointerEvents: "none" as const,
      transition: {
        duration: 0.5,
        ease: [0.32, 0, 0.67, 0], // aggressive ease-in acceleration
      },
    },
    // Upcoming sections wait vertically elevated, slightly larger
    upcoming: {
      opacity: 0,
      y: -120, // wait above
      scale: 1.0,
      filter: "blur(5px)",
      pointerEvents: "none" as const,
      transition: {
        duration: 0.5,
        ease: [0.32, 0, 0.67, 0],
      },
    },
  };

  // Safe fallback variant for low performance devices or accessibility preferences
  const reducedVariants = {
    active: {
      opacity: 1,
      pointerEvents: "auto" as const,
      transition: { duration: 0.35, ease: "easeOut" },
    },
    past: {
      opacity: 0,
      pointerEvents: "none" as const,
      transition: { duration: 0.25, ease: "easeIn" },
    },
    upcoming: {
      opacity: 0,
      pointerEvents: "none" as const,
      transition: { duration: 0.25, ease: "easeIn" },
    },
  };

  return (
    <motion.div
      id={id + "-container"}
      className={`w-full min-h-[100svh] lg:min-h-screen flex flex-col justify-center py-14 md:py-24 relative overflow-x-hidden ${className}`}
      variants={prefersReducedMotion ? reducedVariants : variants}
      animate={state}
      initial={state === "active" ? "active" : state === "past" ? "past" : "upcoming"}
    >
      <div className="w-full relative z-10">
        {children}
      </div>
    </motion.div>
  );
}
