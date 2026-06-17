/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { SourcedFact } from "../data/sources";
import { SourceBadge } from "./SourceBadge";

interface StatCardProps {
  label: string;
  stat: SourcedFact<string | number>;
  index?: number;
}

export function StatCard({ label, stat, index = 0 }: StatCardProps) {
  return (
    <motion.div
      className="relative flex flex-col justify-between p-4 sm:p-6 bg-stone-900/40 rounded-xl border border-stone-800/60 backdrop-blur-md overflow-hidden group hover:border-orange-500/35 transition-all duration-500"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -4 }}
    >
      {/* Decorative vertical gradient bar */}
      <div className="absolute top-0 left-0 w-[2px] h-0 bg-gradient-to-b from-orange-500 to-amber-600 transition-all duration-500 group-hover:h-full" />

      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-stone-500 block mb-2">
          {label}
        </span>
        <div className="flex flex-wrap items-baseline gap-1.5 mb-3">
          <span className="min-w-0 break-words text-2xl sm:text-3xl md:text-4xl font-black text-stone-100 tracking-tight font-sans">
            {stat.value}
          </span>
          {stat.unit && (
            <span className="text-sm font-mono text-stone-400 font-medium">
              {stat.unit}
            </span>
          )}
        </div>
        <p className="text-xs text-stone-400 pr-2 leading-relaxed mb-6">
          {stat.shortExplanation}
        </p>
      </div>

      <div className="mt-auto pt-4 border-t border-stone-800/40">
        <SourceBadge 
          name={stat.sourceName} 
          url={stat.sourceURL} 
          lastChecked={stat.lastChecked} 
        />
      </div>
    </motion.div>
  );
}
