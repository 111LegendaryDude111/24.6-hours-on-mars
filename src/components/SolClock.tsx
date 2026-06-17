/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Clock, Sunrise, Sun, Sunset, Moon, Activity, AlertTriangle, Play, Pause } from "lucide-react";

export function SolClock() {
  const [solTime, setSolTime] = useState(12.0); // 12.0 is solar noon on Mars
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<number | null>(null);

  // Auto-running simulated Sol clock
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = window.setInterval(() => {
        setSolTime((prev) => {
          const next = prev + 0.1; // adjust step
          return next >= 24.66 ? 0 : next;
        });
      }, 400); // ticks every 400ms
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Translate hours to a nice hh:mm:ss representation for 24h 39m 35s (24.66 decimal hours)
  const formatSolTime = (decimalHours: number) => {
    const totalSeconds = Math.floor(decimalHours * 3600);
    // Real Mars Sol is 24h 39m 35.244s, which equals 88775.244 Earth seconds
    // We simplify to 24.66 Mars hours
    const h = Math.floor(decimalHours);
    const remainderMinutes = (decimalHours - h) * 60;
    const m = Math.floor(remainderMinutes);
    const s = Math.floor((remainderMinutes - m) * 60);

    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")} MST`;
  };

  // Convert Earth actual time to standard ticking format to show side-by-side
  const [earthTime, setEarthTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setEarthTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Determine atmospheric sky conditions on Mars based on Mars time (1.0 to 24.66)
  // Mars sky is butterscotch/amber during the day, turns light blue/magenta at sunset, and pitch black at night.
  const getMarsSkyColor = (hour: number) => {
    if (hour < 5 || hour > 19.5) {
      return {
        bg: "bg-radial from-stone-950 to-[#0c0503]",
        text: "Deep Night (No Sunlight)",
        skyStyle: "bg-gradient-to-b from-black to-stone-950",
        temp: -85,
        bluePercent: 0,
        scatter: "Nighttime darkness. Temperatures plummet with zero greenhouse CO2 retention."
      };
    } else if (hour >= 5 && hour < 6.5) {
      // Dawn sequence
      return {
        bg: "bg-radial from-[#1e1c3a] to-[#0c0503]",
        text: "Blue Dawn Twilight",
        skyStyle: "bg-gradient-to-b from-amber-950/20 via-[#181d3d] to-[#120805]",
        temp: -78,
        bluePercent: 40,
        scatter: "Fine, microscopic dust particles in the atmosphere scatter blue light ahead of the sun."
      };
    } else if (hour >= 6.5 && hour < 17.5) {
      // Daytime (signature Mars butterscotch atmosphere)
      return {
        bg: "bg-radial from-[#805030] to-[#1a0c06]",
        text: "Dusty Butterscotch Daytime",
        skyStyle: "bg-gradient-to-b from-[#bd713e]/70 via-[#a35c2e]/60 to-[#1c0d06]/90",
        temp: -25,
        bluePercent: 5,
        scatter: "Suspended iron-rich dust absorbs blue wavelengths, scattering a warm peach/butterscotch hue."
      };
    } else if (hour >= 17.5 && hour < 19.5) {
      // Sunset (Signature Blue Sunset of Mars)
      return {
        bg: "bg-radial from-[#223963] to-[#0c0502]",
        text: "Martian Blue Sunset (Scattering Phenom)",
        skyStyle: "bg-gradient-to-b from-[#091b3d] via-[#103063] to-[#734024]/40",
        temp: -52,
        bluePercent: 90,
        scatter: "Due to dust size, scattering of light is heavily forward-directed in the blue band near the solar disc."
      };
    } else {
      return {
        bg: "bg-radial from-[#0d0912] to-[#050308]",
        text: "Post-Sunset Cooling",
        skyStyle: "bg-gradient-to-b from-stone-950 to-amber-950/10",
        temp: -70,
        bluePercent: 20,
        scatter: "Sudden thermal cooling as the thermal infrared radiation leaks easily into space."
      };
    }
  };

  const currentSky = getMarsSkyColor(solTime);

  // Calculating degrees for the clock dials
  const marsAngle = (solTime / 24.66) * 360;
  // Earth clock hours translated to visual progress
  const earthDecimal = earthTime.getHours() + earthTime.getMinutes() / 60 + earthTime.getSeconds() / 3600;
  const earthAngle = (earthDecimal / 24) * 360;

  return (
    <div className="bg-stone-950/70 border border-stone-800 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-stone-100 flex items-center gap-2">
            <Clock className="w-5 h-5 text-orange-500 animate-pulse" />
            Active Sol Simulator
          </h3>
          <p className="text-xs text-stone-400 mt-1">
            Understand how 24.6 Hours on Mars shapes solar light, sky coloration, and extreme temperature variations.
          </p>
        </div>
        <div className="flex w-full sm:w-auto flex-wrap items-center gap-2 bg-stone-900 border border-stone-800 rounded-lg p-1">
          <button
            onClick={() => setIsPlaying(false)}
            className={`min-h-11 flex flex-1 sm:flex-none items-center justify-center gap-1 px-3 py-2.5 rounded-md text-xs font-mono font-medium transition-colors ${
              !isPlaying ? "bg-orange-500/20 text-orange-400 border border-orange-500/30" : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <Pause className="w-3.5 h-3.5" /> Manual Scrub
          </button>
          <button
            onClick={() => setIsPlaying(true)}
            className={`min-h-11 flex flex-1 sm:flex-none items-center justify-center gap-1 px-3 py-2.5 rounded-md text-xs font-mono font-medium transition-colors ${
              isPlaying ? "bg-orange-500/10 text-orange-400 border border-orange-500/20" : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <Play className="w-3.5 h-3.5" /> Play Time
          </button>
        </div>
      </div>

      {/* Grid: Clock circles & Simulated Env Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
        
        {/* Left column: Circular dual progress tracks representing Sol vs Day */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-3 sm:p-4 bg-stone-900/30 rounded-xl border border-stone-800/40">
          <div className="relative w-60 h-60 sm:w-64 sm:h-64 flex items-center justify-center select-none">
            {/* Background decorative outer track */}
            <div className="absolute w-full h-full rounded-full border-4 border-stone-900/50" />
            
            {/* Mars Outer Circular Progress Ring (24.66 Sols) */}
            <svg className="absolute w-full h-full -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="110"
                stroke="rgba(30, 30, 30, 0.4)"
                strokeWidth="4"
                fill="transparent"
              />
              <circle
                cx="128"
                cy="128"
                r="110"
                stroke="#ea580c"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 110}
                strokeDashoffset={2 * Math.PI * 110 * (1 - solTime / 24.66)}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
            </svg>
            
            {/* Earth Inner Circular Progress Ring (24h) */}
            <svg className="absolute w-5/6 h-5/6 -rotate-90">
              <circle
                cx="106"
                cy="106"
                r="80"
                stroke="rgba(30, 30, 30, 0.4)"
                strokeWidth="3"
                fill="transparent"
              />
              <circle
                cx="106"
                cy="106"
                r="80"
                stroke="#0284c7"
                strokeWidth="4"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 80}
                strokeDashoffset={2 * Math.PI * 80 * (1 - earthDecimal / 24)}
                strokeLinecap="round"
              />
            </svg>

            {/* Inner text indicators */}
            <div className="text-center z-10 p-4 bg-stone-950/80 rounded-full w-36 h-36 sm:w-40 sm:h-40 flex flex-col justify-center border border-stone-800 shadow-xl">
              <span className="font-mono text-[9px] tracking-widest text-orange-500 uppercase font-bold">
                Martian Sol
              </span>
              <span className="text-lg sm:text-xl font-bold font-sans tracking-tight text-stone-100 my-0.5">
                {formatSolTime(solTime)}
              </span>
              <div className="h-[1px] w-12 bg-stone-800 mx-auto my-1.5" />
              <span className="font-mono text-[9px] tracking-widest text-sky-500 uppercase">
                Earth Local
              </span>
              <span className="text-xs font-mono font-medium text-stone-300">
                {earthTime.toLocaleTimeString()}
              </span>
            </div>

            {/* Orbit Dial Markers (Hands) */}
            {/* Mars Marker */}
            <div 
              className="absolute w-full h-full pointer-events-none transition-transform duration-300"
              style={{ transform: `rotate(${marsAngle}deg)` }}
            >
              <div className="absolute top-1 left-12 w-3 h-3 bg-orange-600 rounded-full border-2 border-stone-950 shadow-md transform -translate-x-1.5 -translate-y-1.5" />
            </div>

            {/* Earth Marker */}
            <div 
              className="absolute w-5/6 h-5/6 pointer-events-none"
              style={{ transform: `rotate(${earthAngle}deg)` }}
            >
              <div className="absolute top-1.5 left-10 w-2.5 h-2.5 bg-sky-500 rounded-full border border-stone-950 shadow-md transform -translate-x-1.25 -translate-y-1.25" />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-5">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block" />
              <span className="text-[10px] font-mono text-stone-400">Mars Sol (24.6h)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block" />
              <span className="text-[10px] font-mono text-stone-400">Earth Day (24.0h)</span>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Scrub Card & Simulated Sky Conditions */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          
          {/* Simulated Atmospheric Window */}
          <div className={`p-4 sm:p-5 rounded-xl border border-stone-800 transition-all duration-700 ${currentSky.bg} min-h-44 flex flex-col justify-between relative overflow-hidden group`}>
            {/* Visual Sky Gradient box at top right */}
            <div className={`absolute top-0 right-0 w-1/3 h-full opacity-45 pointer-events-none blur-3xl transition-all duration-700 ${currentSky.skyStyle} z-0`} />

            <div className="z-10">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                <span className="text-[10px] font-mono bg-stone-950/60 text-orange-400/90 px-2 py-0.5 rounded border border-orange-500/10 uppercase tracking-widest font-semibold flex items-center gap-1 leading-relaxed">
                  <Activity className="w-3 h-3 text-orange-500" />
                  Live Atmospheric Sim
                </span>
                <span className="text-xs font-mono text-stone-200 bg-stone-900/80 px-2 py-1 rounded">
                  {currentSky.temp} °C / {Math.round(currentSky.temp * 1.8 + 32)} °F
                </span>
              </div>

              <h4 className="text-lg font-bold text-stone-100 tracking-tight mt-3">
                {currentSky.text}
              </h4>
              <p className="text-xs text-stone-300 mt-1.5 max-w-lg leading-relaxed">
                {currentSky.scatter}
              </p>
            </div>

            {/* Simulated environmental stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4 pt-3 border-t border-stone-800/60 z-10">
              <div>
                <span className="text-[9px] font-mono text-stone-500 uppercase block">Blue Scattering</span>
                <span className="text-xs font-mono font-semibold text-stone-200">{currentSky.bluePercent}% intensity</span>
              </div>
              <div>
                <span className="text-[9px] font-mono text-stone-500 uppercase block">UV Radiation</span>
                <span className="text-xs font-mono font-semibold text-stone-200">
                  {solTime > 6 && solTime < 18 ? "Extreme (Thin CO2)" : "Zero (Night)"}
                </span>
              </div>
              <div>
                <span className="text-[9px] font-mono text-stone-500 uppercase block">Wind & Dust</span>
                <span className="text-xs font-mono font-semibold text-stone-200">Active (4.5 m/s)</span>
              </div>
            </div>
          </div>

          {/* Time scrubber slider */}
          <div className="mt-5 p-3 sm:p-4 bg-stone-900/20 border border-stone-800/40 rounded-xl">
            <div className="flex flex-wrap justify-between gap-2 text-xs font-mono text-stone-400 mb-2">
              <span className="flex items-center gap-1"><Sunrise className="w-3.5 h-3.5 text-stone-500" /> Dawn (06:00)</span>
              <span className="flex items-center gap-1"><Sun className="w-3.5 h-3.5 text-orange-500" /> Solar Noon (12:33)</span>
              <span className="flex items-center gap-1"><Sunset className="w-3.5 h-3.5 text-indigo-400" /> Blue Sunset (18:50)</span>
            </div>

            <input
              type="range"
              min="0"
              max="24.66"
              step="0.05"
              value={solTime}
              onChange={(e) => {
                setIsPlaying(false); // Stop play state immediately during user drag
                setSolTime(parseFloat(e.target.value));
              }}
              className="w-full accent-orange-500 cursor-pointer h-2 bg-stone-800 rounded-lg outline-hidden appearance-none focus:ring-1 focus:ring-orange-500"
            />

            <div className="flex flex-wrap justify-between gap-2 font-mono text-[10px] text-stone-500 mt-2">
              <span>00.00 SOL START</span>
              <span className="text-orange-400 font-semibold bg-orange-950/20 px-1.5 rounded">{solTime.toFixed(1)} SOL HOURS</span>
              <span>24.66 SOL CONCLUDED</span>
            </div>
          </div>
        </div>
      </div>

      {/* Simplified educational note */}
      <div className="mt-6 flex items-start gap-2.5 p-3 rounded-lg bg-orange-950/10 border border-orange-500/10">
        <AlertTriangle className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
        <p className="text-[10px] font-mono text-orange-400/85 leading-relaxed">
          <strong>SIMULATION NOTE:</strong> This is a simplified educational clock synced to an arbitrary starting epoch to illustrate ambient scattering behavior. On Mars, the exact sunrise/sunset times, sky tones, and temperatures vary significantly based on planetary seasons (areocentric longitude), local dust storm densities, and geographic latitude (e.g. Jezero crater vs polar plains).
        </p>
      </div>
    </div>
  );
}
