/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";

interface SectionHeaderProps {
  id?: string;
  number: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ id, number, title, subtitle }: SectionHeaderProps) {
  return (
    <div id={id} className="mb-7 sm:mb-10 select-none">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-orange-500 uppercase tracking-widest bg-orange-950/30 px-2 py-0.5 rounded border border-orange-500/10">
          SEC // {number}
        </span>
        <div className="h-[1px] flex-1 bg-stone-800" />
      </div>
      <motion.h2 
        className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-stone-100 tracking-tight mt-4 font-sans"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p 
          className="text-stone-400 font-mono text-xs sm:text-sm max-w-2xl mt-2 tracking-wide uppercase leading-relaxed break-words"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
