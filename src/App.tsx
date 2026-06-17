/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import {
  Compass,
  MapPin,
  Orbit,
  Globe,
  Database,
  Wind,
  Cpu,
  AlertTriangle,
  ArrowRight,
  Clock,
  ChevronDown,
  Menu,
  X,
  Droplet,
  Zap,
  Layers,
  Rocket,
  Camera,
} from "lucide-react";

// Local dataset imports
import { OVERVIEW_STATS, ATMOSPHERE_COMPOSITION } from "./data/marsFacts";
import { LANDMARKS } from "./data/landmarks";
import { MISSIONS } from "./data/missions";
import { SCIENCE_SOURCES } from "./data/sources";

// Component imports
import { SourceBadge } from "./components/SourceBadge";
import { SectionHeader } from "./components/SectionHeader";
import { StatCard } from "./components/StatCard";
import { AnimatedMarsBackground } from "./components/AnimatedMarsBackground";
import { SectionTransition } from "./components/SectionTransition";
import { SolClock } from "./components/SolClock";
import { ComparisonTable } from "./components/ComparisonTable";
import { WaterComparison } from "./components/WaterComparison";
import { Landmarks } from "./components/Landmarks";
import { Timeline } from "./components/Timeline";
import { MarsImageGallery } from "./components/MarsImageGallery";

// Sections defined for the Cinematic HUD Navigation
const SECTIONS = [
  { id: "hero", label: "01 // HERO" },
  { id: "overview", label: "02 // OVERVIEW" },
  { id: "sol-time", label: "03 // SOL TIME" },
  { id: "comparison", label: "04 // COMPARE" },
  { id: "atmosphere", label: "05 // ATMOSPHERE" },
  { id: "water", label: "06 // WATER" },
  { id: "landmarks", label: "07 // LANDMARKS" },
  { id: "real-images", label: "08 // NASA IMAGES" },
  { id: "missions", label: "09 // EXPLORERS" },
  { id: "future", label: "10 // FUTURE" },
];

const SECTION_IDS = SECTIONS.map((s) => s.id);

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const appContainerRef = useRef<HTMLDivElement>(null);

  // Framer Motion scroll progress indicator (top line) tied directly to scroll snapshot canvas container
  const { scrollYProgress } = useScroll({ container: appContainerRef });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Track active section using a mathematically precise IntersectionObserver centered in the viewer
  useEffect(() => {
    const observerOptions = {
      root: appContainerRef.current,
      rootMargin: "-45% 0px -45% 0px", // Strict center screen activation boundary
      threshold: 0.05,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(
      handleIntersection,
      observerOptions,
    );

    SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  // Set up Page snaps/smooth jump scrolling when pressing up/down keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        const activeIdx = SECTION_IDS.indexOf(activeSection);
        if (e.key === "ArrowDown" && activeIdx < SECTION_IDS.length - 1) {
          e.preventDefault();
          scrollTo(SECTION_IDS[activeIdx + 1]);
        } else if (e.key === "ArrowUp" && activeIdx > 0) {
          e.preventDefault();
          scrollTo(SECTION_IDS[activeIdx - 1]);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSection]);

  // Viewport jump mechanism
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element && appContainerRef.current) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
      setActiveSection(id);
    }
  };

  return (
    <div
      ref={appContainerRef}
      className="h-screen w-full overflow-y-auto overflow-x-hidden lg:snap-y lg:snap-mandatory bg-[#070403] text-stone-300 font-sans selection:bg-orange-850 selection:text-orange-205 scroll-smooth relative m-0 p-0"
    >
      {/* Cinematic 3D backdrop rendering Mars states */}
      <AnimatedMarsBackground activeSection={activeSection} />

      {/* Grid lines layout overlay */}
      <div className="absolute inset-x-0 h-full bg-[radial-gradient(#1c0d08_1px,transparent_1px)] [background-size:32px_32px] opacity-15 pointer-events-none z-10" />

      {/* Global animated core progress timeline ribbon at the very top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-orange-600 via-orange-500 to-indigo-500 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Unified HUD Space Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-stone-950/80 backdrop-blur-md border-b border-stone-900/60 z-40 flex items-center justify-between px-4 sm:px-6 md:px-12 pointer-events-auto">
        <div
          className="flex min-w-0 items-center gap-2.5 cursor-pointer"
          onClick={() => scrollTo("hero")}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping flex-shrink-0" />
          <span className="truncate font-mono text-xs font-black uppercase tracking-widest text-stone-100">
            24.6 Hours on Mars
          </span>
          <span className="hidden sm:inline-block font-mono text-[9px] text-stone-500 border border-stone-800 px-1.5 py-0.5 rounded uppercase">
            ACTIVE SOL // ARCHIVES
          </span>
        </div>

        {/* Global Nav Targets */}
        <nav className="hidden lg:flex items-center gap-6">
          <button
            onClick={() => scrollTo("sol-time")}
            className="text-[10px] font-mono tracking-wider text-stone-400 hover:text-orange-400 transition-colors cursor-pointer"
          >
            SOL CHRONOMETER
          </button>
          <button
            onClick={() => scrollTo("comparison")}
            className="text-[10px] font-mono tracking-wider text-stone-400 hover:text-orange-400 transition-colors cursor-pointer"
          >
            PLANET SPECS
          </button>
          <button
            onClick={() => scrollTo("real-images")}
            className="text-[10px] font-mono tracking-wider text-stone-400 hover:text-orange-400 transition-colors cursor-pointer"
          >
            NASA IMAGES
          </button>
          <button
            onClick={() => scrollTo("missions")}
            className="text-[10px] font-mono tracking-wider text-stone-400 hover:text-orange-400 transition-colors cursor-pointer"
          >
            EXPLORATION ROBOTS
          </button>
          <a
            href="https://science.nasa.gov/mars/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[10px] font-mono text-orange-400/95 hover:text-orange-300 transition-colors bg-orange-950/30 px-3 py-1.5 rounded border border-orange-500/15"
          >
            <span>OFFICIAL NASA</span>
            <ArrowRight className="w-3 h-3 text-orange-500" />
          </a>
        </nav>

        {/* Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden min-h-11 min-w-11 inline-flex items-center justify-center rounded-md text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
          aria-label={mobileMenuOpen ? "Close section menu" : "Open section menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </header>

      {/* Expanded Mobile Menu panel */}
      {mobileMenuOpen && (
        <div className="fixed inset-y-0 right-0 w-[min(20rem,calc(100vw-1rem))] max-w-[calc(100vw-1rem)] bg-stone-950/95 border-l border-stone-900/90 z-55 p-4 sm:p-6 flex flex-col gap-2 pt-20 shadow-2xl backdrop-blur-lg overflow-y-auto">
          <span className="font-mono text-[9px] text-stone-500 uppercase tracking-widest block mb-1">
            Section Nav Deck
          </span>
          {SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => scrollTo(sec.id)}
              className={`min-h-11 flex items-center text-left font-mono text-xs tracking-wider px-2 py-2 border-b border-stone-900/60 transition-colors break-words ${
                activeSection === sec.id
                  ? "text-orange-400 font-bold"
                  : "text-stone-400 hover:text-stone-200"
              }`}
            >
              {sec.label}
            </button>
          ))}
          <a
            href="https://science.nasa.gov/mars/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 flex items-center justify-between gap-3 text-[11px] font-mono text-orange-400 mt-3 pt-3 border-t border-stone-800"
          >
            <span>NASA SCIENCE PAGE</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Side Floating HUD Rail (Desktop) */}
      <div className="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 z-40 flex-col gap-4.5 select-none pointer-events-auto">
        <div className="h-10 w-[1px] bg-stone-800/80 mb-2 self-center" />
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => scrollTo(sec.id)}
              className="flex items-center gap-3.5 group text-left cursor-pointer outline-hidden focus:ring-0"
            >
              <div className="relative flex items-center justify-center">
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-orange-500 scale-150"
                      : "bg-stone-700/85 group-hover:bg-stone-300"
                  }`}
                />
                {isActive && (
                  <span className="absolute w-3.5 h-3.5 border border-orange-500/50 rounded-full animate-ping" />
                )}
              </div>
              <span
                className={`font-mono text-[9px] tracking-widest uppercase transition-all duration-300 ${
                  isActive
                    ? "text-orange-400 opacity-100 font-bold translate-x-1"
                    : "text-stone-600 opacity-0 group-hover:opacity-100 translate-x-0"
                }`}
              >
                {sec.label.replace(/^\d+\s\/\/\s/, "")}
              </span>
            </button>
          );
        })}
        <div className="h-10 w-[1px] bg-stone-800/80 mt-2 self-center" />
      </div>

      {/* Main Page Scroll Canvas - Full viewport layout snapping */}
      <main className="relative z-20 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:pl-48 lg:pr-12 pointer-events-none">
        {/* SECTION 1: HERO */}
        <section
          id="hero"
          className="pointer-events-auto lg:snap-start scroll-mt-0"
        >
          <SectionTransition
            id="hero"
            activeSection={activeSection}
            sectionIdList={SECTION_IDS}
          >
            <div className="min-h-[calc(100svh-64px)] flex flex-col justify-center space-y-6 max-w-2xl text-left">
              <div className="space-y-3">
                <span className="max-w-full font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#df5d2c] font-black bg-orange-950/20 px-3.5 py-1 rounded-md border border-orange-500/10 inline-block leading-relaxed whitespace-normal break-words">
                  TELEMETRIC LOCK // SOLS OF IMAGINATION
                </span>
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-sans font-black text-stone-100 tracking-tight leading-none uppercase">
                  24.6 Hours <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-amber-600">
                    On Mars
                  </span>
                </h1>
              </div>

              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Enter an immersive, interactive documentary portal. Watch Mars
                shift, zoom, and rotate in response to your journey through
                Martian time, geological wonders, and authentic rover telemetry
                grids.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => scrollTo("sol-time")}
                  className="min-h-11 w-full sm:w-auto justify-center px-6 py-3.5 rounded-lg bg-orange-500 hover:bg-orange-450 text-stone-950 font-black text-xs font-mono uppercase tracking-widest transition-colors shadow-xl flex items-center gap-2 cursor-pointer"
                >
                  Explore the Sol
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollTo("real-images")}
                  className="min-h-11 w-full sm:w-auto justify-center px-6 py-3.5 rounded-lg bg-stone-900/60 hover:bg-stone-900 border border-stone-800 hover:border-stone-700 text-stone-200 font-bold text-xs font-mono uppercase tracking-widest transition-all flex items-center gap-2 cursor-pointer"
                >
                  Verify Real Photos
                </button>
              </div>

              <div className="pt-6 flex flex-wrap items-center gap-2 text-[10px] font-mono text-stone-500 uppercase tracking-widest leading-relaxed">
                <span>SCROLL DOWN TO INITIATE CHAPTER TRANSITION</span>
                <ChevronDown className="w-4 h-4 text-orange-500 animate-bounce" />
              </div>
            </div>
          </SectionTransition>
        </section>

        {/* SECTION 2: OVERVIEW */}
        <section
          id="overview"
          className="pointer-events-auto lg:snap-start scroll-mt-0"
        >
          <SectionTransition
            id="overview"
            activeSection={activeSection}
            sectionIdList={SECTION_IDS}
          >
            <div className="space-y-8 flex flex-col justify-center">
              <SectionHeader
                number="02"
                title="Planet Overview"
                subtitle="The cold, red-iron desert under scientific scrutiny"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-relaxed text-stone-300">
                <p className="text-xs">
                  Mars is the fourth planet from the Sun and the second-smallest
                  planet in the Solar System. Visually, it is recognized by its
                  rust-crimson red soil, caused by the generous prevalence of
                  iron oxide (hematite) across its desert crust. It is a dry,
                  rocky, dust-swept planet with a tenuous, thin atmosphere
                  largely comprised of carbon dioxide.
                </p>
                <p className="text-xs border-l border-orange-500/20 pl-4 text-stone-400">
                  Despite its harsh, freezing climate and high levels of space
                  radiation, its length of day, rotational axis tilt, and
                  seasonal loops of water-ice caps are strikingly similar to
                  Earth, making it the most studied target for robotic landers
                  and future interplanetary crewed explorations.
                </p>
              </div>

              {/* Core metrics board */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <StatCard
                  label="Distance from Sun"
                  stat={OVERVIEW_STATS.distanceFromSun}
                  index={0}
                />
                <StatCard
                  label="Equatorial Diameter"
                  stat={OVERVIEW_STATS.diameter}
                  index={1}
                />
                <StatCard
                  label="Centrifugal Gravity"
                  stat={OVERVIEW_STATS.gravity}
                  index={2}
                />
                <StatCard
                  label="Martian Sol Length"
                  stat={OVERVIEW_STATS.solLength}
                  index={3}
                />
                <StatCard
                  label="Orbital Year Length"
                  stat={OVERVIEW_STATS.yearLength}
                  index={4}
                />
                <StatCard
                  label="Captured Satellites"
                  stat={OVERVIEW_STATS.moons}
                  index={5}
                />
              </div>
            </div>
          </SectionTransition>
        </section>

        {/* SECTION 3: TIME ON MARS (SOL CLOCK) */}
        <section
          id="sol-time"
          className="pointer-events-auto lg:snap-start scroll-mt-0"
        >
          <SectionTransition
            id="sol-time"
            activeSection={activeSection}
            sectionIdList={SECTION_IDS}
          >
            <div className="space-y-8 flex flex-col justify-center">
              <SectionHeader
                number="03"
                title="Time on Mars: One Sol"
                subtitle="A slight deviation from the standard Earth day"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 space-y-4 text-stone-300 leading-relaxed text-xs">
                  <h4 className="text-lg font-bold text-stone-100 flex items-center gap-1.5 font-sans">
                    <Clock className="w-5 h-5 text-orange-500" />
                    Measuring the Sol
                  </h4>
                  <p>
                    A Martian day is formally designated as a{" "}
                    <strong>Sol</strong>. It is measured by the time it takes
                    the planet to rotate once on its axis relative to the Sun.
                    One Sol is precisely{" "}
                    <strong>24 hours, 39 minutes, and 35.244 seconds</strong>{" "}
                    (equivalent to 1.027 Earth days).
                  </p>
                  <p className="text-stone-400">
                    Because of this slight 39-minute offset, people operating
                    Mars rovers live on a sliding schedule, clocks must be
                    recalibrated daily, and specialized Martian chronometers are
                    used to synchronize team shifts.
                  </p>
                  <div className="bg-stone-900/30 p-4 rounded-xl border border-stone-850">
                    <span className="font-mono text-[9px] text-[#df5d2c] block uppercase tracking-wider mb-1 font-bold">
                      Did you know?
                    </span>
                    <span className="text-xxs text-stone-400 leading-normal block">
                      A Martian year lasts nearly double an Earth year (687
                      Earth days / 668.6 sols), resulting in seasons that are
                      almost twice as long and characterized by huge dust storm
                      cycles.
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <SolClock />
                </div>
              </div>
            </div>
          </SectionTransition>
        </section>

        {/* SECTION 4: MARS VS EARTH (COMPARATIVE) */}
        <section
          id="comparison"
          className="pointer-events-auto lg:snap-start scroll-mt-0"
        >
          <SectionTransition
            id="comparison"
            activeSection={activeSection}
            sectionIdList={SECTION_IDS}
          >
            <div className="space-y-8 flex flex-col justify-center">
              <SectionHeader
                number="04"
                title="Mars vs. Earth"
                subtitle="Direct physical and structural index alignment"
              />
              <div className="w-full">
                <ComparisonTable />
              </div>
            </div>
          </SectionTransition>
        </section>

        {/* SECTION 5: ATMOSPHERE AND CLIMATE */}
        <section
          id="atmosphere"
          className="pointer-events-auto lg:snap-start scroll-mt-0"
        >
          <SectionTransition
            id="atmosphere"
            activeSection={activeSection}
            sectionIdList={SECTION_IDS}
          >
            <div className="space-y-8 flex flex-col justify-center">
              <SectionHeader
                number="05"
                title="Atmosphere & Climate"
                subtitle="An envelope of carbon gas under low pressure"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left side: narrative */}
                <div className="lg:col-span-5 space-y-4 bg-stone-950/20 border border-stone-850 p-4 sm:p-6 rounded-2xl leading-relaxed text-xs">
                  <h4 className="text-lg font-bold text-stone-100 flex items-center gap-1.5 font-sans">
                    <Wind className="w-5 h-5 text-orange-500" />
                    The Atmospheric Deficit
                  </h4>
                  <p>
                    Mars possesses an extremely thin, fragile atmospheric
                    blanket. It has lost its heavy gaseous shield over billions
                    of years due to solar wind stripping. This leaves a surface
                    pressure of only <strong>6.35 mbar</strong> (less than 1% of
                    Earth's 1013 mbar).
                  </p>
                  <p className="text-stone-400 text-xxs">
                    The composition is 95.32% Carbon Dioxide. However, because
                    the atmosphere is so thin, it is incapable of trapping key
                    solar heat via green-house mechanics.
                  </p>

                  <div className="space-y-2 pt-3 border-t border-stone-900 mt-2 text-xxs">
                    <div className="flex flex-wrap justify-between gap-1.5">
                      <span className="text-stone-500 font-mono">
                        Average Global Temp:
                      </span>
                      <span className="text-orange-400 font-medium">-62°C</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-1.5">
                      <span className="text-stone-500 font-mono">
                        Pressure Boundary:
                      </span>
                      <span className="text-orange-400 font-medium">
                        6.35 mbar (Armstrong Limit)
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-1.5">
                      <span className="text-stone-500 font-mono">
                        Thermal Shift:
                      </span>
                      <span className="text-stone-500 font-mono">
                        Highly volatile, seasonal shifts
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-900 mt-4">
                    <SourceBadge
                      name={SCIENCE_SOURCES.NASA_MARS_FACTS.name}
                      url={SCIENCE_SOURCES.NASA_MARS_FACTS.url}
                      lastChecked="2026-06-15"
                    />
                  </div>
                </div>

                {/* Right side: visual composition graph bars */}
                <div className="lg:col-span-7 bg-stone-950/40 border border-stone-805 rounded-2xl p-4 sm:p-6 backdrop-blur-md space-y-6">
                  <div>
                    <span className="font-mono text-[9px] text-[#df5d2c] uppercase tracking-widest font-bold">
                      Atmospheric Spectrum Analyzed
                    </span>
                    <h4 className="text-lg font-bold text-stone-100 mt-1">
                      Chemical Components of Martian Gas
                    </h4>
                  </div>

                  {/* Composition gauges stack */}
                  <div className="space-y-4">
                    {ATMOSPHERE_COMPOSITION.map((item, index) => {
                      return (
                        <div key={item.gas} className="space-y-1.5 group">
                          <div className="flex justify-between text-xs font-mono">
                            <span className="text-stone-300 font-semibold group-hover:text-orange-400 transition-colors">
                              {item.gas}
                            </span>
                            <span className="text-orange-400 font-bold">
                              {item.percentage}%
                            </span>
                          </div>

                          {/* Progress bar */}
                          <div className="h-2 bg-stone-900 rounded-md overflow-hidden relative border border-stone-800/40">
                            <motion.div
                              className="h-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 rounded-md"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${item.percentage}%` }}
                              viewport={{ once: true }}
                              transition={{
                                duration: 1.2,
                                delay: index * 0.1,
                                ease: "easeOut",
                              }}
                            />
                          </div>
                          <p className="text-[10px] text-stone-500 leading-normal pl-1.5 border-l border-stone-800 group-hover:text-stone-400 transition-colors">
                            {item.explanation}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </SectionTransition>
        </section>

        {/* SECTION 6: WATER AND HABITABILITY */}
        <section
          id="water"
          className="pointer-events-auto lg:snap-start scroll-mt-0"
        >
          <SectionTransition
            id="water"
            activeSection={activeSection}
            sectionIdList={SECTION_IDS}
          >
            <div className="space-y-8 flex flex-col justify-center">
              <SectionHeader
                number="06"
                title="Water & Habitability"
                subtitle="The phantom rivers of a long-dead biosphere"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-stone-300 leading-relaxed text-xs">
                <p>
                  Under normal modern atmospheric bounds, liquid water cannot
                  exist on Mars' surface today. The atmospheric pressure is so
                  low that any heated liquid pools evaporate and sublimates
                  instantly. However, ancient geological fingerprints tell a
                  wildly different history.
                </p>
                <p className="text-stone-400">
                  Perseverance and Curiosity have mapped extensive dried-lake
                  clay deposits, winding river canyons, orbital deltas, and
                  mineral patterns altered by liquid water. Subsurface water ice
                  is plentiful today, making up large portions of polar
                  ice-caps, waiting to be thawed.
                </p>
              </div>

              {/* Epoch comparison */}
              <div className="pt-4">
                <WaterComparison />
              </div>
            </div>
          </SectionTransition>
        </section>

        {/* SECTION 7: SURFACE LANDMARKS */}
        <section
          id="landmarks"
          className="pointer-events-auto lg:snap-start scroll-mt-0"
        >
          <SectionTransition
            id="landmarks"
            activeSection={activeSection}
            sectionIdList={SECTION_IDS}
          >
            <div className="space-y-8 flex flex-col justify-center">
              <SectionHeader
                number="07"
                title="Landmarks of geology"
                subtitle="Planetary tectonic cracks and massive shields"
              />
              <div className="w-full">
                <Landmarks />
              </div>
            </div>
          </SectionTransition>
        </section>

        {/* SECTION 8: NEW NASA REAL IMAGES GALLERY SECTION */}
        <section
          id="real-images"
          className="pointer-events-auto lg:snap-start scroll-mt-0"
        >
          <SectionTransition
            id="real-images"
            activeSection={activeSection}
            sectionIdList={SECTION_IDS}
          >
            <div className="space-y-8 flex flex-col justify-center">
              <SectionHeader
                number="08"
                title="Real Images from Mars"
                subtitle="Authentic orbital and surface telemetry feeds from NASA archives"
              />
              <div className="w-full">
                <MarsImageGallery />
              </div>
            </div>
          </SectionTransition>
        </section>

        {/* SECTION 9: ROBOTIC EXPLORATION & CURRENT ROBOTS */}
        <section
          id="missions"
          className="pointer-events-auto lg:snap-start scroll-mt-0"
        >
          <SectionTransition
            id="missions"
            activeSection={activeSection}
            sectionIdList={SECTION_IDS}
          >
            <div className="space-y-8 flex flex-col justify-center">
              <SectionHeader
                number="09"
                title="Vessels of Mars"
                subtitle="A detailed status record of active scientific orbiters, landers, and rovers mapping the rust crust"
              />

              <div className="w-full">
                <Timeline />
              </div>
            </div>
          </SectionTransition>
        </section>

        {/* SECTION 10: FUTURE EXPLORATION */}
        <section
          id="future"
          className="pointer-events-auto lg:snap-start scroll-mt-0"
        >
          <SectionTransition
            id="future"
            activeSection={activeSection}
            sectionIdList={SECTION_IDS}
          >
            <div className="space-y-8 flex flex-col justify-center">
              <SectionHeader
                number="10"
                title="The Future of Mars"
                subtitle="Astronaut boundaries and sample recovery missions"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="space-y-4 leading-relaxed text-xs text-stone-300">
                  <h4 className="text-lg font-bold text-stone-100 flex items-center gap-2 font-sans">
                    <Rocket className="w-5 h-5 text-orange-500" />
                    The Mars Sample Return (MSR)
                  </h4>
                  <p>
                    The immediate primary focus of global space bodies is the
                    recovery of Martian mineral samples currently being cached
                    by NASA's Perseverance rover in Jezero crater. The complex
                    logistics of launching a spacecraft off the Martian surface
                    with stored cores and sending it back to Earth remains one
                    of the largest engineering barriers of this century.
                  </p>
                  <p className="text-stone-400">
                    A voyage to Mars is a massive long-term goal. Unlike Lunar
                    Apollo flights which lasted days, a Mars round-trip
                    transition window requires **at least 21 months** due to
                    planetary orbital velocities.
                  </p>
                </div>

                <div className="p-4 sm:p-6 rounded-2xl bg-stone-900/40 border border-stone-800/80 space-y-5">
                  <h5 className="font-mono text-xs uppercase text-orange-400 tracking-widest font-black flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-orange-400" />
                    Critical Biological Hazards
                  </h5>
                  <div className="space-y-4 text-xxs leading-relaxed text-stone-300 pl-1 font-sans">
                    <div>
                      <strong className="text-stone-100 block mb-0.5 font-sans font-semibold">
                        1. Cosmic & Solar Galactic Radiation
                      </strong>
                      The thin atmosphere and absence of an active global
                      magnetic protection layer exposes explorers to lethal
                      cosmic particle blasts.
                    </div>
                    <div>
                      <strong className="text-stone-100 block mb-0.5 font-sans font-semibold">
                        2. Toxic Perchlorate Soils
                      </strong>
                      Martian soil dust contains up to 1.0% toxic salts of
                      perchlorates, hazardous for lungs and thyroid glands if
                      introduced to habitats.
                    </div>
                    <div>
                      <strong className="text-stone-100 block mb-0.5 font-sans font-semibold">
                        3. Muscle & Bone Mass Decay
                      </strong>
                      A 0.38g gravity boundary triggers progressive human
                      physical degradation over long transit and deployment
                      cycles.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SectionTransition>
        </section>
      </main>

      {/* DETAILED INDEX FOOTER */}
      <footer className="border-t border-stone-900 bg-stone-950/80 backdrop-blur-md relative z-30 py-16 px-4 sm:px-6 lg:pl-48 lg:pr-12 pointer-events-auto">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Brand/Concept */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse" />
              <span className="font-mono text-xs font-black uppercase text-stone-100 tracking-widest">
                24.6 Hours on Mars
              </span>
            </div>
            <p className="text-[10px] text-stone-500 max-w-xs leading-relaxed font-mono">
              An interactive space educational microsite celebrating Martian
              geology, telemetry archives, robotic operations, and the future of
              science exploration.
            </p>
            <p className="text-[9px] font-mono text-stone-600">
              © 2026. Inspired by Moon 21hrs. Space Agency coordinates verified.
            </p>
          </div>

          {/* Sourced databases directory */}
          <div className="space-y-4">
            <span className="font-mono text-[9px] text-stone-500 uppercase tracking-widest block font-black">
              PLANETARY SCIENTIFIC DATASETS INDEX
            </span>
            <ul className="space-y-2.5 text-xs font-medium font-mono text-stone-400">
              <li>
                <a
                  href={SCIENCE_SOURCES.NASA_MARS_FACTS.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-400 transition-colors flex items-center justify-between gap-3 min-w-0"
                >
                  <span className="min-w-0 break-words">1. NASA Space Science Sheets</span>
                  <ArrowRight className="w-3 h-3 hover:translate-x-1 transition-transform" />
                </a>
              </li>
              <li>
                <a
                  href={SCIENCE_SOURCES.NASA_EXPLORATION_PROGRAM.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-400 transition-colors flex items-center justify-between gap-3 min-w-0"
                >
                  <span className="min-w-0 break-words">2. NASA Mars Explorer portal</span>
                  <ArrowRight className="w-3 h-3 hover:translate-x-1 transition-transform" />
                </a>
              </li>
              <li>
                <a
                  href={SCIENCE_SOURCES.ESA_MARS_EXPRESS.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-400 transition-colors flex items-center justify-between gap-3 min-w-0"
                >
                  <span className="min-w-0 break-words">3. ESA Mars Express telemetry</span>
                  <ArrowRight className="w-3 h-3 hover:translate-x-1 transition-transform" />
                </a>
              </li>
              <li>
                <a
                  href={SCIENCE_SOURCES.USGS_GEOLOGY.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-400 transition-colors flex items-center justify-between gap-3 min-w-0"
                >
                  <span className="min-w-0 break-words">4. USGS Geologic maps directory</span>
                  <ArrowRight className="w-3 h-3 hover:translate-x-1 transition-transform" />
                </a>
              </li>
            </ul>
          </div>

          {/* Telemetry metadata log */}
          <div className="space-y-4 font-mono text-xs text-stone-500">
            <span className="text-[9px] text-stone-500 uppercase tracking-widest block font-black">
              SYS // CHRONO METADATA
            </span>
            <div className="space-y-2 text-[10px] leading-relaxed">
              <div>
                <span className="text-stone-600 block text-[9px]">
                  VERIFIED AGENCY REFS:
                </span>
                NASA (JPL), ESA, USGS Astrology, UAE Space.
              </div>
              <div>
                <span className="text-stone-600 block text-[9px]">
                  TIME REFERENCE EPOCH:
                </span>
                UTC / Martian Local Solar Time (MST).
              </div>
              <div className="pt-2 border-t border-stone-900 flex items-center gap-1.5 text-orange-500/80">
                <Database className="w-3.5 h-3.5" />
                <span>All telemetry verified up to June 15, 2026.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
