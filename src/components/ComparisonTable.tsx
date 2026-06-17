/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { COMPARATIVE_STATS, ComparisonFact } from "../data/marsFacts";
import { SourceBadge } from "./SourceBadge";
import { Globe, RefreshCw, BarChart2 } from "lucide-react";

export function ComparisonTable() {
  const [hoveredParam, setHoveredParam] = useState<string | null>(null);

  return (
    <div className="bg-stone-950/40 border border-stone-800/80 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-stone-100 flex items-center gap-2">
            <Globe className="w-5 h-5 text-indigo-400" />
            Comparison: Earth vs Mars
          </h3>
          <p className="text-xs text-stone-400 mt-1">
            Analyzing structural, environmental, and chemical indexes side-by-side. 
          </p>
        </div>
        <div className="max-w-full text-[10px] font-mono text-stone-500 uppercase tracking-widest bg-stone-900 border border-stone-800 px-3 py-1 rounded-md leading-relaxed break-words">
          Sourced Telemetry // NASA Fact Sheet
        </div>
      </div>

      {/* Side-by-side Planetary Header */}
      <div className="hidden md:grid grid-cols-12 gap-4 items-center py-4 border-b border-stone-800/60 font-mono text-xs uppercase tracking-widest text-stone-500 font-bold">
        <div className="col-span-4 md:col-span-4">PLANETARY PARAMETER</div>
        <div className="col-span-4 md:col-span-4 text-sky-400 flex items-center gap-1.5 justify-center md:justify-start">
          <span className="w-2 h-2 rounded-full bg-sky-500" /> EARTH
        </div>
        <div className="col-span-4 md:col-span-4 text-orange-400 flex items-center gap-1.5 justify-center md:justify-start">
          <span className="w-2 h-2 rounded-full bg-orange-500" /> MARS
        </div>
      </div>

      {/* Scrollable / Interactive Rows */}
      <div className="divide-y divide-stone-900">
        {COMPARATIVE_STATS.map((item: ComparisonFact, index: number) => {
          const isHovered = hoveredParam === item.parameter;
          return (
            <motion.div
              key={item.parameter}
              className={`grid grid-cols-12 gap-3 md:gap-4 items-center py-4 md:py-5 transition-colors cursor-default ${
                isHovered ? "bg-stone-900/30" : "hover:bg-stone-900/10"
              }`}
              onMouseEnter={() => setHoveredParam(item.parameter)}
              onMouseLeave={() => setHoveredParam(null)}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              {/* Parameter Name */}
              <div className="col-span-12 md:col-span-4 flex min-w-0 flex-col pr-2">
                <span className="text-sm font-bold text-stone-100 tracking-tight">
                  {item.parameter}
                </span>
                <span className="text-[10px] font-mono text-stone-500 mt-1 leading-relaxed md:block hidden">
                  {item.mars.shortExplanation}
                </span>
              </div>

              {/* Earth Value */}
              <div className="col-span-6 md:col-span-4 min-w-0 text-center md:text-left bg-sky-950/5 md:bg-transparent p-3 md:p-0 rounded-lg border border-sky-950/10 md:border-none">
                <span className="font-mono text-stone-400 text-xs uppercase tracking-wider block md:hidden mb-1">
                  Earth Index
                </span>
                <span className="text-sm font-semibold text-stone-200 break-words">
                  {item.earth.value}
                </span>
                <span className="text-[10px] text-stone-500 mt-1 leading-relaxed block md:hidden">
                  {item.earth.shortExplanation}
                </span>
              </div>

              {/* Mars Value */}
              <div className="col-span-6 md:col-span-4 min-w-0 text-center md:text-left bg-orange-950/5 md:bg-transparent p-3 md:p-0 rounded-lg border border-orange-950/10 md:border-none">
                <span className="font-mono text-stone-400 text-xs uppercase tracking-wider block md:hidden mb-1">
                  Mars Index
                </span>
                <span className="text-sm font-semibold text-orange-300 break-words">
                  {item.mars.value}
                </span>
                <span className="text-[10px] text-orange-500/80 mt-1 leading-relaxed block md:hidden">
                  {item.mars.shortExplanation}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Table Footer containing general info */}
      <div className="mt-8 pt-6 border-t border-stone-800/60 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex min-w-0 items-center gap-2">
          <BarChart2 className="w-4 h-4 text-orange-500" />
          <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest leading-relaxed break-words">
            Last audit verified with NASA Planetary Space Science Sheets
          </span>
        </div>
        <SourceBadge 
          name="NASA Space Science Data Coordinated Archive" 
          url="https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html"
          lastChecked="2026-06-15"
        />
      </div>
    </div>
  );
}
