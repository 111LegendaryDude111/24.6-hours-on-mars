/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LANDMARKS, Landmark } from "../data/landmarks";
import { SourceBadge } from "./SourceBadge";
import { Compass, Maximize2, MapPin, Layers, LayoutGrid } from "lucide-react";

export function Landmarks() {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>("olympus-mons");

  const activeLandmark = LANDMARKS.find((lm) => lm.id === selectedLandmarkId) || LANDMARKS[0];

  return (
    <div className="bg-stone-950/40 border border-stone-800/80 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-stone-100 flex items-center gap-2">
            <Layers className="w-5 h-5 text-orange-500" />
            Topographic Landmarks
          </h3>
          <p className="text-xs text-stone-400 mt-1">
            Analyzing extreme physical architecture: massive volcanic peaks, colossal gashes, and prehistoric deltas.
          </p>
        </div>
        <div className="max-w-full text-[10px] font-mono text-stone-500 uppercase tracking-widest bg-stone-900 border border-stone-800 px-3 py-1 rounded-md flex items-center gap-1 leading-relaxed break-words">
          <Compass className="w-3 h-3 text-orange-500" /> Coordinates Loaded
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8">
        
        {/* Left Side: Landmark selector list (scannable menu) */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="font-mono text-[9px] text-stone-500 uppercase tracking-widest font-semibold block mb-1">
            Select Planetary Coordinates
          </span>
          <div className="flex flex-row overflow-x-auto lg:flex-col gap-2.5 pb-2 lg:pb-0 scrollbar-thin">
            {LANDMARKS.map((lm: Landmark) => {
              const works = lm.id === selectedLandmarkId;
              return (
                <button
                  key={lm.id}
                  onClick={() => setSelectedLandmarkId(lm.id)}
                  className={`min-h-20 w-64 max-w-[82vw] flex-shrink-0 lg:w-auto lg:max-w-none lg:flex-shrink text-left p-4 rounded-xl border transition-all duration-300 ${
                    works
                      ? "bg-stone-900/55 border-orange-500/40 text-stone-100 shadow-md"
                      : "bg-stone-900/10 border-stone-800/60 text-stone-400 hover:bg-stone-900/20 hover:text-stone-300"
                  }`}
                >
                  <div className="flex items-center gap-2 justify-between">
                    <span className="font-sans font-bold text-sm tracking-tight">{lm.name}</span>
                    <span className="font-mono text-[9px] text-orange-500 uppercase hidden sm:inline">
                      {lm.id === "olympus-mons" ? "Peak" : lm.id === "valles-marineris" ? "Canyon" : "Crater"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-mono text-stone-500 mt-1.5">
                    <MapPin className="w-3 h-3 text-stone-600" />
                    <span>{lm.coordinates}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Detailed visual explorer feed */}
        <div className="lg:col-span-8 bg-stone-900/25 border border-stone-800/50 rounded-xl p-4 sm:p-5 md:p-6 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLandmark.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="space-y-5"
            >
              {/* Header metrics */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-stone-800/50 pb-4">
                <div>
                  <h4 className="text-xl md:text-2xl font-black text-stone-100 tracking-tight">
                    {activeLandmark.name}
                  </h4>
                  <p className="text-xs font-mono text-orange-400 mt-0.5 uppercase tracking-wider">
                    {activeLandmark.subtitle}
                  </p>
                </div>
                <div className="bg-stone-950/60 border border-stone-800/40 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold text-stone-300 leading-relaxed break-words">
                  {activeLandmark.elevationOrSize}
                </div>
              </div>

              {/* Main Descriptive content */}
              <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
                {activeLandmark.description}
              </p>

              {/* Stat callout details */}
              <div className="p-4 bg-orange-950/15 border border-orange-500/10 rounded-xl">
                <span className="font-mono text-[9px] text-orange-400 block uppercase tracking-widest font-semibold mb-1">
                  Scientific Comparison Index
                </span>
                <span className="text-xs font-mono font-medium text-stone-300 block leading-relaxed pr-2">
                  {activeLandmark.fact.shortExplanation}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 pt-4 border-t border-stone-800/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-stone-500" />
              <span className="font-mono text-[10px] text-stone-500 uppercase break-words [overflow-wrap:anywhere]">
                Location Coordinates: {activeLandmark.coordinates}
              </span>
            </div>
            <SourceBadge 
              name={activeLandmark.fact.sourceName} 
              url={activeLandmark.fact.sourceURL} 
              lastChecked={activeLandmark.fact.lastChecked} 
            />
          </div>

        </div>

      </div>
    </div>
  );
}
