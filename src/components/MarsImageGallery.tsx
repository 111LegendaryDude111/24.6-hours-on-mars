/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Calendar, Info, Shield, Camera } from "lucide-react";
import { REAL_MARS_IMAGES } from "../data/marsImages";

export function MarsImageGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageError, setImageError] = useState<Record<string, boolean>>({});
  const [thumbnailError, setThumbnailError] = useState<Record<string, boolean>>({});

  const activeImage = REAL_MARS_IMAGES[activeIndex];

  // Enable keyboard arrow navigation when in view
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        navigate(-1);
      } else if (e.key === "ArrowRight") {
        navigate(1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  const navigate = (direction: number) => {
    let nextIndex = activeIndex + direction;
    if (nextIndex < 0) {
      nextIndex = REAL_MARS_IMAGES.length - 1;
    } else if (nextIndex >= REAL_MARS_IMAGES.length) {
      nextIndex = 0;
    }
    setActiveIndex(nextIndex);
  };

  const handleImageError = (id: string) => {
    setImageError((prev) => ({ ...prev, [id]: true }));
  };

  const handleThumbnailError = (id: string) => {
    setThumbnailError((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="max-w-full min-w-0 space-y-6 select-none bg-stone-950/40 p-4 md:p-8 rounded-2xl border border-stone-900 backdrop-blur-md">
      
      {/* Console Header Indicators */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-900 pb-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-600 animate-pulse" />
          <div>
            <span className="font-mono text-xs font-black tracking-widest text-[#df5d2c] block uppercase">
              NASA // PL-IMAGE REEL
            </span>
            <span className="font-mono text-[9px] text-stone-500 block uppercase">
              VERIFIED ARCHIVES // NON-SIMULATED IMAGERY
            </span>
          </div>
        </div>
        <div className="flex min-h-11 items-center gap-2 font-mono text-[10px] text-stone-400 bg-stone-900/50 px-3 py-1.5 rounded-lg border border-stone-850">
          <Camera className="w-3.5 h-3.5 text-orange-500" />
          <span>MISSION FRAMES: {activeIndex + 1} / {REAL_MARS_IMAGES.length}</span>
        </div>
      </div>

      {/* Main Cinematic Visualizer Display */}
      <div className="grid min-w-0 grid-cols-1 lg:grid-cols-12 gap-6 items-stretch lg:min-h-[460px]">
        
        {/* Left Col: High-Res Image Display Screen */}
        <div className="lg:col-span-7 min-w-0 relative h-[240px] sm:h-[360px] lg:h-auto bg-stone-950 rounded-xl overflow-hidden border border-stone-850 group flex flex-col justify-center">
          
          {/* Scientific Corner Guidelines */}
          <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-stone-700/60 pointer-events-none z-10" />
          <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-stone-700/60 pointer-events-none z-10" />
          <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-stone-700/60 pointer-events-none z-10" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-stone-700/60 pointer-events-none z-10" />

          {/* Image Node and Error Fallbacks */}
          {imageError[activeImage.id] ? (
            <div className="absolute inset-0 bg-stone-900/60 p-4 sm:p-6 flex flex-col items-center justify-center text-center gap-4 z-10">
              <Camera className="w-10 h-10 text-stone-500 opacity-60" />
              <div>
                <span className="font-mono text-xs text-stone-300 font-bold uppercase tracking-wider block">
                  Image Preview Unavailable
                </span>
                <p className="text-[10px] text-stone-500 max-w-xs mt-1.5 leading-relaxed font-sans normal-case">
                  This Mars snapshot is currently not loading directly in the browser. You can view the verified photographic telemetry record directly on the NASA / JPL archive.
                </p>
              </div>
              <a
                href={activeImage.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 px-4 py-2 bg-orange-950/40 border border-orange-500/20 text-orange-400 hover:text-orange-300 hover:bg-orange-950/60 rounded-lg text-xxs font-mono uppercase tracking-widest transition-all flex items-center justify-center gap-2 pointer-events-auto shadow-sm leading-relaxed"
              >
                <span>Image unavailable — open source</span>
                <ExternalLink className="w-3 h-3 text-orange-400" />
              </a>
            </div>
          ) : (
            <img
              key={activeImage.id}
              src={activeImage.imageUrl}
              alt={activeImage.title}
              referrerPolicy="no-referrer"
              onError={() => handleImageError(activeImage.id)}
              decoding="async"
              className="w-full h-full object-contain select-none opacity-95 transition-opacity duration-500 ease-out"
            />
          )}

          {/* Hover Overlay Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/20 opacity-70 pointer-events-none" />

          {/* Mission Designation Floating Tag */}
          <div className="absolute top-4 left-4 max-w-[calc(100%-2rem)] font-mono text-[9px] bg-stone-900/90 hover:bg-stone-900 text-stone-100 rounded-md px-2.5 py-1 border border-stone-800 backdrop-blur-xs flex items-center gap-1.5 z-10">
            <Shield className="w-3 h-3 text-orange-500" />
            <span className="truncate">{activeImage.mission.toUpperCase()}</span>
          </div>

          {/* Navigation Overlay Arrows */}
          <button
            onClick={() => navigate(-1)}
            className="absolute left-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 inline-flex items-center justify-center rounded-full bg-stone-950/60 hover:bg-orange-500 text-stone-400 hover:text-stone-950 transition-all border border-stone-800 hover:scale-110 z-10 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate(1)}
            className="absolute right-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 inline-flex items-center justify-center rounded-full bg-stone-950/60 hover:bg-orange-500 text-stone-400 hover:text-stone-950 transition-all border border-stone-800 hover:scale-110 z-10 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Image Credit overlay */}
          <div className="absolute bottom-3 right-4 z-10 max-w-[calc(100%-2rem)] truncate font-mono text-[8px] text-stone-400 bg-stone-950/80 px-2 py-0.5 rounded border border-stone-800">
            CREDIT: {activeImage.credit}
          </div>
        </div>

        {/* Right Col: Science Metadata Text Column */}
        <div className="lg:col-span-5 min-w-0 flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            <div>
              <span className="font-mono text-[9px] text-[#df5d2c] tracking-widest block uppercase font-bold">
                TELEMETRY CAPTURED // {activeImage.date}
              </span>
              <h3 className="text-xl md:text-2xl font-black text-stone-100 uppercase tracking-tight leading-tight mt-1">
                {activeImage.title}
              </h3>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed font-sans">
              {activeImage.description}
            </p>

            {/* Scientific details checklist block */}
            <div className="space-y-2.5 pt-4 border-t border-stone-900">
              <div className="flex flex-wrap items-center gap-2 text-xxs text-stone-400 font-mono">
                <Calendar className="w-3.5 h-3.5 text-[#df5d2c]" />
                <span className="text-stone-500 uppercase">Capture Date:</span>
                <span className="text-stone-200">{activeImage.date}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xxs text-[#bfbfbf] font-mono">
                <Info className="w-3.5 h-3.5 text-[#df5d2c]" />
                <span className="text-stone-500 uppercase">Operational Mission:</span>
                <span className="text-stone-200">{activeImage.mission}</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-900 flex flex-wrap gap-3 items-center justify-between">
            <a
              href={activeImage.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 max-w-full px-4 py-2 bg-stone-900 border border-stone-800 hover:border-orange-500/40 text-stone-300 hover:text-stone-100 rounded-lg text-xxs font-mono uppercase tracking-widest transition-all flex items-center justify-center gap-2 leading-relaxed break-words [overflow-wrap:anywhere]"
            >
              <span>Verify Official NASA Source</span>
              <ExternalLink className="w-3 h-3 text-orange-500" />
            </a>
            
            {/* Visual sound-wave like technical coordinates placeholder */}
            <div className="hidden sm:flex items-center gap-1 opacity-20 pointer-events-none font-mono text-[8px] text-stone-500">
              <span>H-FREQ // LOC_LOCK_[JKR_0928]</span>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Film Strip Ribbon of Thumbnails */}
      <div className="min-w-0 max-w-full space-y-2">
        <span className="font-mono text-[8px] tracking-widest text-stone-500 block uppercase">
          FRAME CATALOG RIBBON // CLK STREAM TO VIEW
        </span>
        <div className="flex min-w-0 max-w-full overflow-x-auto gap-3 pb-2 scrollbar-thin scrollbar-thumb-stone-800 scrollbar-track-transparent overscroll-x-contain">
          {REAL_MARS_IMAGES.map((img, i) => {
            const isSelected = i === activeIndex;
            return (
              <button
                key={img.id}
                onClick={() => setActiveIndex(i)}
                aria-pressed={isSelected}
                className={`flex-shrink-0 w-24 h-16 rounded-lg overflow-hidden border transition-all text-left relative focus:outline-hidden ${
                  isSelected
                    ? "border-orange-500 ring-2 ring-orange-950/50 scale-[1.03]"
                    : "border-stone-900 grayscale opacity-45 hover:opacity-85 hover:grayscale-0"
                }`}
              >
                <div className="absolute inset-0 flex items-center justify-center bg-stone-950">
                  <Camera className="w-4 h-4 text-stone-600" />
                </div>
                <img
                  src={img.thumbnailUrl}
                  alt={img.title}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  onError={() => handleThumbnailError(img.id)}
                  className={`relative w-full h-full object-contain pointer-events-none transition-opacity duration-300 ${
                    thumbnailError[img.id] ? "opacity-0" : "opacity-100"
                  }`}
                />
                <div className="absolute inset-0 bg-stone-950/30 hover:bg-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-1 bg-stone-950/90 border-t border-stone-850 truncate font-mono text-[7px] text-stone-400">
                  {img.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
