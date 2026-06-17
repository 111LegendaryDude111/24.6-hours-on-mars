/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SourceBadge } from "./SourceBadge";
import { Droplet, Wind, ShieldCheck, HelpCircle, Thermometer, ShieldAlert } from "lucide-react";
import { SCIENCE_SOURCES } from "../data/sources";

export function WaterComparison() {
  const [activeEra, setActiveEra] = useState<"ancient" | "modern">("modern");

  return (
    <div className="bg-stone-950/40 border border-stone-800/80 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-4 border-b border-stone-800/40">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-stone-100 flex items-center gap-2">
            <Droplet className="w-5 h-5 text-sky-400" />
            Planetary Metamorphosis
          </h3>
          <p className="text-xs text-stone-400 mt-1">
            Comparing prehistoric water-abundance against the modern dry Martian desert.
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex w-full sm:w-auto flex-wrap items-center gap-1.5 bg-stone-900 border border-stone-800 rounded-lg p-1 text-xs font-mono">
          <button
            onClick={() => setActiveEra("ancient")}
            className={`min-h-11 flex-1 sm:flex-none px-3 py-2.5 rounded-md transition-all text-center leading-snug ${
              activeEra === "ancient"
                ? "bg-sky-500/15 text-sky-400 font-bold border border-sky-500/20"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            Ancient (3.8B Years Ago)
          </button>
          <button
            onClick={() => setActiveEra("modern")}
            className={`min-h-11 flex-1 sm:flex-none px-3 py-2.5 rounded-md transition-all text-center leading-snug ${
              activeEra === "modern"
                ? "bg-orange-500/15 text-orange-400 font-bold border border-orange-500/20"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            Modern (Today)
          </button>
        </div>
      </div>

      {/* Main visualization display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
        
        {/* Left Column: Visual description box */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {activeEra === "ancient" ? (
              <motion.div
                key="ancient-desc"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="p-3 bg-sky-950/20 border border-sky-500/20 rounded-lg inline-flex max-w-full items-center gap-2 text-sky-400 text-xs font-mono lowercase">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                  Noachian Epoch (Warm & Wet)
                </div>
                <h4 className="text-xl font-bold text-stone-100 tracking-tight font-sans">
                  The Ocean of Arabia Terra
                </h4>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Billions of years ago, Mars was protected by a thick, greenhouse-trapped atmospheric canopy. Under this shield, safe surface pressure allowed stable liquid water oceans covering the northern lowlands, carving giant lake basins like Jezero crater, and feeding active river deltas.
                </p>
                <div className="text-xs text-sky-400 font-mono bg-sky-950/15 p-3 rounded-lg border border-sky-500/10 leading-relaxed break-words">
                  <strong>Atmospheric Shield:</strong> Active volcanic plumes replenished carbon dioxide, shielding the liquid water from boiling directly into space.
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="modern-desc"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="p-3 bg-orange-950/20 border border-orange-500/20 rounded-lg inline-flex max-w-full items-center gap-2 text-orange-400 text-xs font-mono lowercase">
                  <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                  Amazonian Epoch (Hyper-Arid)
                </div>
                <h4 className="text-xl font-bold text-stone-100 tracking-tight font-sans">
                  The Freeze-Dried Desert
                </h4>
                <p className="text-xs text-stone-300 leading-relaxed">
                  As the core cooled, Mars lost its protective global magnetic field (magnetosphere). Direct solar wind stripped the atmosphere, collapsing surface pressures down to the triple-point of water (6.1 mbar). Today, liquid water boils instantly. Only subsurface permafrost and polar water-ice remain.
                </p>
                <div className="text-xs text-orange-400 font-mono bg-orange-950/15 p-3 rounded-lg border border-orange-500/10 leading-relaxed break-words">
                  <strong>The Sublimation Crisis:</strong> At 6.1 mbar, ice heated up does not melt—it skips the liquid phase and sublimates straight to vapor gas.
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-6 md:mt-0 pt-4 border-t border-stone-850/60 flex items-center justify-between">
            <SourceBadge 
              name={SCIENCE_SOURCES.NASA_EXPLORATION_PROGRAM.name} 
              url="https://science.nasa.gov/mars/facts/" 
              lastChecked="2026-06-15"
            />
          </div>
        </div>

        {/* Right Column: Comparative matrix details */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Parameter card: Water existence */}
          <div className="p-4 sm:p-5 rounded-xl bg-stone-900/30 border border-stone-800/40 hover:border-stone-850 transition-colors flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                  <Droplet className="w-3.5 h-3.5 text-sky-400" /> Aqueous State
                </span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed">
                {activeEra === "ancient"
                  ? "Vast northern liquid ocean up to 500-1000m deep. Extensive networks of surface lakes, flowing rivers, and deep sedimentary clay delta valleys."
                  : "No stable surface liquid water. Subsurface permafrost locks massive deep ice volumes, with seasonal ice deposits capped with solid CO2 dry ice at poles."}
              </p>
            </div>
            <div className="font-mono text-[10px] text-stone-500 mt-4 pt-3 border-t border-stone-850/40">
              State: {activeEra === "ancient" ? "Liquid Oceans Present" : "Solid Ice / Sublimated Vapor Only"}
            </div>
          </div>

          {/* Parameter card: Atmosphere */}
          <div className="p-4 sm:p-5 rounded-xl bg-stone-900/30 border border-stone-800/40 hover:border-stone-850 transition-colors flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                  <Wind className="w-3.5 h-3.5 text-neutral-400" /> Atmosphere density
                </span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed">
                {activeEra === "ancient"
                  ? "Thick envelope (estimated between 0.5 to 1.5 bar) rich in CO2, nitrogen, and localized high water-vapor levels trapping planetary solar heat."
                  : "Extremely thin envelope (approximately 0.006 bar / 6 mbar). Too thin to shield extreme solar radiation or maintain greenhouse warming effects."}
              </p>
            </div>
            <div className="font-mono text-[10px] text-stone-500 mt-4 pt-3 border-t border-stone-850/40">
              Pressure: {activeEra === "ancient" ? "~100,000 Pa (1.0 bar)" : "~610 Pa (0.006 bar)"}
            </div>
          </div>

          {/* Parameter card: Temperature ranges */}
          <div className="p-4 sm:p-5 rounded-xl bg-stone-900/30 border border-stone-800/40 hover:border-stone-850 transition-colors flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                  <Thermometer className="w-3.5 h-3.5 text-orange-400" /> Temperature
                </span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed">
                {activeEra === "ancient"
                  ? "Milder, estimated global averages of +5°C to +15°C, allowing persistent rainfall cycles, storm patterns, and liquid water run-offs."
                  : "Severe, fluctuating global average of -62°C. Drop-offs reach -140°C during polar winter nights, warming to up to 20°C briefly at equator summer noon."}
              </p>
            </div>
            <div className="font-mono text-[10px] text-stone-500 mt-4 pt-3 border-t border-stone-850/40">
              Climatic Vibe: {activeEra === "ancient" ? "Rainfall & Lake cycle" : "Extreme Thermic Fluctuations"}
            </div>
          </div>

          {/* Parameter card: Habitation factors */}
          <div className="p-4 sm:p-5 rounded-xl bg-stone-900/30 border border-stone-800/40 hover:border-stone-850 transition-colors flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                  {activeEra === "ancient" ? (
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                  )}
                  Habitability Rating
                </span>
              </div>
              <p className="text-xs text-stone-300 leading-relaxed">
                {activeEra === "ancient"
                  ? "Highly suitable. Presence of geothermal vents, nutrient-rich lake beds, organic compounds, and stable liquid solvents provide optimal conditions."
                  : "Hostile on surface. Cosmic rays, stellar UV radiation, oxidizing soils (perchlorates), and complete lack of water solvent freeze-dry standard organic cells."}
              </p>
            </div>
            <div className="font-mono text-[10px] text-stone-500 mt-4 pt-3 border-t border-stone-850/40">
              Suitability: {activeEra === "ancient" ? "High Potential (Microbes)" : "Subsurface Target Only"}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
