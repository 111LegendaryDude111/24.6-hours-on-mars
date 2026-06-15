/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SourcedFact, SCIENCE_SOURCES } from "./sources";

export interface ComparisonFact {
  parameter: string;
  mars: SourcedFact<string | number>;
  earth: SourcedFact<string | number>;
}

export const OVERVIEW_STATS: Record<string, SourcedFact<any>> = {
  distanceFromSun: {
    value: "227.9 million",
    unit: "km",
    shortExplanation: "Mars is the fourth planet from the Sun, orbiting roughly 1.5 Astronomical Units (AU) away.",
    sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
    sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
    lastChecked: "2026-06-15"
  },
  diameter: {
    value: 6779,
    unit: "km",
    shortExplanation: "Equatorial diameter is roughly half of Earth's size, making it the second smallest planet.",
    sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
    sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
    lastChecked: "2026-06-15"
  },
  gravity: {
    value: 0.379,
    unit: "g",
    shortExplanation: "Surface gravity is about 38% of Earth's gravity. A 100 kg load weighs only 38 kg on Mars.",
    sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
    sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
    lastChecked: "2026-06-15"
  },
  solLength: {
    value: "24.62",
    unit: "hours",
    shortExplanation: "A Martian solar day (sol) is just slightly longer than an Earth day (24 hours, 39 minutes, 35 seconds).",
    sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
    sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
    lastChecked: "2026-06-15"
  },
  yearLength: {
    value: 687,
    unit: "Earth days",
    shortExplanation: "Because Mars orbits further from the Sun, its year is nearly twice as long as Earth's (equivalent to 668.6 sols).",
    sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
    sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
    lastChecked: "2026-06-15"
  },
  moons: {
    value: 2,
    unit: "moons",
    shortExplanation: "Mars has two tiny, potato-shaped companion moons: Phobos and Deimos.",
    sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
    sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
    lastChecked: "2026-06-15"
  }
};

export const COMPARATIVE_STATS: ComparisonFact[] = [
  {
    parameter: "Diameter",
    mars: {
      value: "6,779 km",
      unit: "km",
      shortExplanation: "About 53% of Earth's diameter.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    },
    earth: {
      value: "12,742 km",
      unit: "km",
      shortExplanation: "Standard reference values.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    }
  },
  {
    parameter: "Surface Gravity",
    mars: {
      value: "3.71 m/s² (0.38g)",
      shortExplanation: "Allows much larger volcanoes to form due to less crustal sagging.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    },
    earth: {
      value: "9.81 m/s² (1.0g)",
      shortExplanation: "Standard Earth reference.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    }
  },
  {
    parameter: "Day Length",
    mars: {
      value: "24h 39m 35s",
      shortExplanation: "Called a Martian Sol.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    },
    earth: {
      value: "24h 00m 00s",
      shortExplanation: "Standard solar day.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    }
  },
  {
    parameter: "Year Length",
    mars: {
      value: "687 Earth Days",
      shortExplanation: "668.6 Martian sols.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    },
    earth: {
      value: "365.25 Days",
      shortExplanation: "Four quarters create a leap year.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    }
  },
  {
    parameter: "Atmospheric Density",
    mars: {
      value: "0.020 kg/m³",
      shortExplanation: "Extremely thin atmosphere, less than 1% of Earth's density.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    },
    earth: {
      value: "1.225 kg/m³",
      shortExplanation: "Dense nitrogen-oxygen thick envelope.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    }
  },
  {
    parameter: "Average Temperature",
    mars: {
      value: "-62°C (-80°F)",
      shortExplanation: "Fluctuates deeply, from -140°C in winter poles to 20°C in midday summer.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    },
    earth: {
      value: "+15°C (59°F)",
      shortExplanation: "Milder average global temperature due to green-house warming.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    }
  },
  {
    parameter: "Surface Pressure",
    mars: {
      value: "6.1 mbar",
      shortExplanation: "Liquid water cannot exist on the surface; it boils instantly.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    },
    earth: {
      value: "1,013 mbar",
      shortExplanation: "Standard sea-level dynamic pressure.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    }
  },
  {
    parameter: "Natural Satellites",
    mars: {
      value: "2 (Phobos, Deimos)",
      shortExplanation: "Tiny captured asteroids facing extreme orbital decay.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    },
    earth: {
      value: "1 (Luna)",
      shortExplanation: "Large companion moon stabilizing Earth's axial tilt.",
      sourceName: SCIENCE_SOURCES.NASA_MARS_FACTS.name,
      sourceURL: SCIENCE_SOURCES.NASA_MARS_FACTS.url,
      lastChecked: "2026-06-15"
    }
  }
];

export interface AtmosphereGas {
  gas: string;
  percentage: number;
  explanation: string;
}

export const ATMOSPHERE_COMPOSITION: AtmosphereGas[] = [
  { gas: "Carbon Dioxide (CO2)", percentage: 95.32, explanation: "An atmosphere rich in CO2, yet too thin to trap meaningful heat." },
  { gas: "Nitrogen (N2)", percentage: 2.70, explanation: "The secondary component, far lower than Earth's major component." },
  { gas: "Argon (Ar)", percentage: 1.60, explanation: "An inert gas accumulated in the atmosphere over eons." },
  { gas: "Oxygen (O2)", percentage: 0.13, explanation: "Only trace amounts of oxygen remain, largely bound in soil oxides." },
  { gas: "Other / Carbon Monoxide / Water Vapor", percentage: 0.25, explanation: "Fluctuating traces of water, CO, methane, and dust particles." }
];
