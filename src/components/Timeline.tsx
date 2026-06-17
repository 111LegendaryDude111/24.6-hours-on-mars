/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MISSIONS, MarsMission } from "../data/missions";
import { SourceBadge } from "./SourceBadge";
import { Calendar, Compass, Server, Info, ArrowUpRight, Zap, Orbit, Landmark } from "lucide-react";

export function Timeline() {
  const [expandedMissionId, setExpandedMissionId] = useState<string | null>("perseverance");
  const [filterActive, setFilterActive] = useState<boolean | null>(null); // null = all, true = active, false = completed

  const toggleMission = (id: string) => {
    setExpandedMissionId(expandedMissionId === id ? null : id);
  };

  const filteredMissions = MISSIONS.filter((mission: MarsMission) => {
    if (filterActive === null) return true;
    if (filterActive) return mission.status === "Active";
    return mission.status === "Completed";
  });

  return (
    <div className="bg-stone-950/40 border border-stone-800/80 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
      
      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pb-5 border-b border-stone-800/60">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-stone-100 flex items-center gap-2">
            <Orbit className="w-5 h-5 text-orange-500" />
            Vessels of Exploration
          </h3>
          <p className="text-xs text-stone-400 mt-1">
            Tracking every key spacecraft sent to probe surface soils and orbital thin atmosphere layers since 1965.
          </p>
        </div>

        {/* Status toggles */}
        <div className="flex w-full sm:w-auto flex-wrap items-center gap-1.5 bg-stone-900 border border-stone-800 rounded-lg p-1 text-xs">
          <button
            onClick={() => setFilterActive(null)}
            className={`min-h-11 flex-1 sm:flex-none px-3 py-2.5 rounded-md font-mono transition-all text-center leading-snug ${
              filterActive === null ? "bg-stone-800 text-stone-100 font-bold" : "text-stone-400 hover:text-stone-200"
            }`}
          >
            All missions ({MISSIONS.length})
          </button>
          <button
            onClick={() => setFilterActive(true)}
            className={`min-h-11 flex-1 sm:flex-none px-3 py-2.5 rounded-md font-mono transition-all text-center leading-snug ${
              filterActive === true ? "bg-orange-950/65 text-orange-400 font-bold border border-orange-500/20" : "text-stone-400 hover:text-stone-200"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilterActive(false)}
            className={`min-h-11 flex-1 sm:flex-none px-3 py-2.5 rounded-md font-mono transition-all text-center leading-snug ${
              filterActive === false ? "bg-stone-800/50 text-stone-400 transition-colors" : "text-stone-400 hover:text-stone-200"
            }`}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Vertical Timeline Structure */}
      <div className="relative pl-5 md:pl-10 border-l border-stone-800/90 ml-1 md:ml-2 py-4 max-h-[430px] overflow-y-auto pr-1 sm:pr-3 scrollbar-thin scrollbar-thumb-stone-800 scrollbar-track-transparent">
        <AnimatePresence mode="popLayout">
          {filteredMissions.map((mission: MarsMission, index: number) => {
            const isExpanded = expandedMissionId === mission.id;
            const isActive = mission.status === "Active";

            return (
              <motion.div
                key={mission.id}
                className="relative mb-8 last:mb-0"
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                {/* Timeline node/dot indicator */}
                <span className={`absolute top-1.5 -left-[30px] md:-left-[46px] w-4 h-4 rounded-full border-2 bg-stone-950 transition-all duration-300 flex items-center justify-center ${
                  isActive 
                    ? "border-orange-500 ring-4 ring-orange-500/10 shadow-[0_0_8px_rgba(234,88,12,0.4)]" 
                    : "border-stone-700 hover:border-orange-500"
                }`}>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping" />}
                </span>

                {/* Main Card Content */}
                <div 
                  onClick={() => toggleMission(mission.id)}
                  className={`p-4 sm:p-5 rounded-xl border transition-all cursor-pointer select-none ${
                    isExpanded 
                      ? "bg-stone-900/40 border-orange-500/30 shadow-[0_5px_15px_rgba(0,0,0,0.3)]" 
                      : "bg-stone-900/10 border-stone-800/60 hover:bg-stone-900/25 hover:border-stone-800"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="text-base font-bold text-stone-100 tracking-tight flex items-center gap-2">
                          {mission.name}
                        </h4>
                        <span className={`text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded ${
                          isActive 
                            ? "bg-orange-500/15 text-orange-400 border border-orange-500/20" 
                            : "bg-stone-800 text-stone-400"
                        }`}>
                          {mission.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500 font-mono mt-1">
                        <span>{mission.agency}</span>
                        <span>•</span>
                        <span>{mission.type}</span>
                        <span>•</span>
                        <span>Arr. {mission.marsArrivalDate.replace(" (Flyby)", "")}</span>
                      </div>
                    </div>
                    
                    <span className="text-[10px] font-mono text-stone-500 bg-stone-950/40 px-2 py-1 rounded border border-stone-800/40 self-stretch sm:self-center flex items-center justify-center leading-relaxed break-words">
                      Launch: {mission.launchDate}
                    </span>
                  </div>

                  {/* Collapsed short description snippet */}
                  {!isExpanded && (
                    <p className="text-xs text-stone-400/85 mt-3 line-clamp-1">
                      {mission.purpose}
                    </p>
                  )}

                  {/* Expanded Telemetry Panel */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden mt-4 pt-4 border-t border-stone-850/60"
                      >
                        {/* Highlights Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          {/* Left Panel: Purpose & Discoveries */}
                          <div className="space-y-3.5">
                            <div>
                              <span className="font-mono text-[10px] text-stone-500 block uppercase tracking-wider mb-1">
                                Core Mission Purpose
                              </span>
                              <p className="text-stone-300 leading-relaxed">
                                {mission.purpose}
                              </p>
                            </div>
                            <div>
                              <span className="font-mono text-[10px] text-stone-500 block uppercase tracking-wider mb-1">
                                Main Scientific Discovery
                              </span>
                              <p className="text-stone-300 leading-relaxed border-l-2 border-orange-500/20 pl-3">
                                {mission.scientificDiscovery}
                              </p>
                            </div>
                          </div>

                          {/* Right Panel: Technical and telemetry markers */}
                          <div className="bg-stone-950/40 rounded-lg p-3.5 border border-stone-850/40 flex flex-col justify-between">
                            <div className="space-y-2.5 mb-4">
                              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 text-[11px]">
                                <span className="text-stone-500 font-mono">Telemetry Status:</span>
                                <span className={`font-mono font-medium sm:text-right break-words ${isActive ? "text-orange-400" : "text-stone-400"}`}>
                                  {isActive ? "Telemetry Link Connected" : "Completed / De-commissioned"}
                                </span>
                              </div>
                              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 text-[11px]">
                                <span className="text-stone-500 font-mono">Launch Window:</span>
                                <span className="text-stone-300 font-mono sm:text-right break-words">{mission.launchDate}</span>
                              </div>
                              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 text-[11px]">
                                <span className="text-stone-500 font-mono">Arrival Window:</span>
                                <span className="text-stone-300 font-mono sm:text-right break-words">{mission.marsArrivalDate}</span>
                              </div>
                              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 text-[11px]">
                                <span className="text-stone-500 font-mono">Exploration Stat:</span>
                                <span className="text-orange-300 font-mono font-semibold sm:text-right break-words">{mission.fact.value}</span>
                              </div>
                            </div>

                            <div className="pt-2.5 border-t border-stone-900 flex justify-between items-center">
                              <SourceBadge 
                                name={mission.fact.sourceName} 
                                url={mission.fact.sourceURL} 
                                lastChecked={mission.fact.lastChecked} 
                              />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
