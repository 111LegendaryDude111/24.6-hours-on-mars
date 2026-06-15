/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SourcedFact, SCIENCE_SOURCES } from "./sources";

export interface Landmark {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  elevationOrSize: string;
  fact: SourcedFact<string>;
  coordinates: string;
}

export const LANDMARKS: Landmark[] = [
  {
    id: "olympus-mons",
    name: "Olympus Mons",
    subtitle: "The Solar System's Largest Shield Volcano",
    description: "An enormous shield volcano that dwarfs Earth's tallest peaks. Its area is roughly the size of the state of Arizona or the country of Poland. Because Mars lacks tectonic plate movement, the magma plume under the crust remained stationary for millions of years, allowing the volcano to pile up to its staggering height.",
    elevationOrSize: "Height: ~21.9 km / 13.6 mi",
    coordinates: "18.65°N, 226.2°E",
    fact: {
      value: "21.9 km",
      unit: "km",
      shortExplanation: "Nearly two and a half times taller than Mt. Everest, with slopes so gentle you wouldn't notice the climb if sitting in its caldera.",
      sourceName: SCIENCE_SOURCES.USGS_GEOLOGY.name,
      sourceURL: "https://astrogeology.usgs.gov/search/map/Mars/Viking/olympus_mons_map",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "valles-marineris",
    name: "Valles Marineris",
    subtitle: "The Grand Canyon of Mars",
    description: "A colossal system of canyons stretching over 4,000 km along the Martian equator. It is up to 7 km deep and 200 km wide. If laid across the United States, it would stretch from New York to California. It likely formed as a massive tectonic crack as the nearby Tharsis volcanic region swelled.",
    elevationOrSize: "Length: ~4,000 km / Depth: ~7 km",
    coordinates: "13.9°S, 300.8°E",
    fact: {
      value: "4,000 km",
      unit: "length",
      shortExplanation: "Roughly ten times longer and four times deeper than Earth's Grand Canyon, carving a gigantic scar across the face of the planet.",
      sourceName: SCIENCE_SOURCES.NASA_EXPLORATION_PROGRAM.name,
      sourceURL: "https://science.nasa.gov/resource/valles-marineris-the-grand-canyon-of-mars/",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "jezero-crater",
    name: "Jezero Crater",
    subtitle: "An Ancient Martian Lake & Delta",
    description: "The primary operational site for NASA's Perseverance rover. Jezero is a 45-km-wide crater that was once flooded with liquid water, housing an active ancient river delta. Clay minerals swept into the basin from Martian highlands may have fossilized microscopic microbial life forms, if they ever existed.",
    elevationOrSize: "Diameter: ~45 km / 28 mi",
    coordinates: "18.38°N, 77.58°E",
    fact: {
      value: "Delta Clay Deposit",
      shortExplanation: "Highly specialized clay formations in the delta are perfect for capturing and preserving organic materials over 3.7 billion years.",
      sourceName: SCIENCE_SOURCES.NASA_JPL_PERSEVERANCE.name,
      sourceURL: "https://mars.nasa.gov/mars2020/mission/science/landing-site/",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "gale-crater",
    name: "Gale Crater & Mount Sharp",
    subtitle: "A Stratified History of Martian Wet Eras",
    description: "Gale Crater houses Aeolis Mons (Mount Sharp), a giant 5.5-km central mound of layered sedimentary rocks. NASA's Curiosity rover has been climbing its lower layers since 2012, discovering that Gale was once a persistent freshwater lake system that could have supported carbon-based microbes.",
    elevationOrSize: "Mound Height: ~5.5 km / Crater Diameter: 154 km",
    coordinates: "5.4°S, 137.8°E",
    fact: {
      value: "Mount Sharp (5.5 km)",
      shortExplanation: "Sedimentary layers at Mount Sharp showcase Mars transitions from a warm, water-abundant environment to the cold desert of today.",
      sourceName: SCIENCE_SOURCES.NASA_JPL_CURIOSITY.name,
      sourceURL: "https://mars.nasa.gov/msl/mission/science/landing-site/",
      lastChecked: "2026-06-15"
    }
  }
];
