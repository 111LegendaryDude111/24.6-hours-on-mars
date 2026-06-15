/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SourcedFact, SCIENCE_SOURCES } from "./sources";

export interface MarsMission {
  id: string;
  name: string;
  type: "Orbiter" | "Lander" | "Rover" | "Flyby";
  agency: string;
  launchDate: string;
  marsArrivalDate: string;
  status: "Active" | "Completed" | "Status requires current verification";
  purpose: string;
  scientificDiscovery: string;
  fact: SourcedFact<string>;
}

export const MISSIONS: MarsMission[] = [
  {
    id: "mariner-4",
    name: "Mariner 4",
    type: "Flyby",
    agency: "NASA",
    launchDate: "Nov 28, 1964",
    marsArrivalDate: "July 15, 1965 (Flyby)",
    status: "Completed",
    purpose: "Perform first close-up scientific observations and photograph another planet.",
    scientificDiscovery: "Returned 21 close-up photographs showing a heavily cratered, barren, and deeply cold lunar-like landscape, shattering expectations of a heavily populated or wet planet.",
    fact: {
      value: "First Close-up Photos",
      shortExplanation: "Revealed for the first time that Mars has a extremely thin, cold atmosphere of around 5-10 mbar, compared to 1,000+ mbar on Earth.",
      sourceName: SCIENCE_SOURCES.NASA_EXPLORATION_PROGRAM.name,
      sourceURL: "https://science.nasa.gov/mission/mariner-4/",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "viking-1",
    name: "Viking 1 & 2",
    type: "Lander",
    agency: "NASA",
    launchDate: "Aug 20, 1975 (Viking 1)",
    marsArrivalDate: "July 20, 1976 (Viking 1)",
    status: "Completed",
    purpose: "Acquire high-resolution photos, search for signs of microbial life, and track seasonal weather.",
    scientificDiscovery: "Conducted chemical soil experiments that yielded highly controversial organic results and mapped Mars in high-resolution orbital panoramic imagery.",
    fact: {
      value: "First Successful Landing",
      shortExplanation: "Accomplished the first long-duration touchdown on the Martian surface, relaying color photographs and weather data for multiple Earth years.",
      sourceName: SCIENCE_SOURCES.NASA_EXPLORATION_PROGRAM.name,
      sourceURL: "https://science.nasa.gov/mission/viking-1/",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "mars-pathfinder",
    name: "Mars Pathfinder / Sojourner",
    type: "Rover",
    agency: "NASA",
    launchDate: "Dec 04, 1996",
    marsArrivalDate: "July 04, 1997",
    status: "Completed",
    purpose: "Test low-cost landing, airbag descent systems, and operate the first micro-rover on Mars.",
    scientificDiscovery: "The tiny, 11-kg Sojourner rover analyzed chemical composition of rocks, proving ancient geological environments were once swept with massive liquid floods.",
    fact: {
      value: "First Robotic Rover",
      shortExplanation: "Proved that mobile rovers could operate on Mars, paving the path for giant multi-ton explorers like curiosity and perseverance.",
      sourceName: SCIENCE_SOURCES.NASA_EXPLORATION_PROGRAM.name,
      sourceURL: "https://science.nasa.gov/mission/mars-pathfinder/",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "spirit-opportunity",
    name: "Spirit & Opportunity",
    type: "Rover",
    agency: "NASA",
    launchDate: "June 10 & July 8, 2003",
    marsArrivalDate: "Jan 2004",
    status: "Completed",
    purpose: "Seek geological evidence of past liquid water environments across diverse crater sites.",
    scientificDiscovery: "Discovered 'blueberries' (hematite spheres), silica deposits, and rocks shaped by hot, acidic springs or flowing ancient lake beds.",
    fact: {
      value: "Extreme Longevity",
      shortExplanation: "Opportunity operated for 14 Earth years (designed for only 90 sols), traveling over 45 kilometers on solar power until a giant 2018 sandstorm cut contact.",
      sourceName: SCIENCE_SOURCES.NASA_EXPLORATION_PROGRAM.name,
      sourceURL: "https://science.nasa.gov/mission/mars-exploration-rovers-spirit-and-opportunity/",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "curiosity",
    name: "Curiosity Rover",
    type: "Rover",
    agency: "NASA (JPL)",
    launchDate: "Nov 26, 2011",
    marsArrivalDate: "Aug 06, 2012",
    status: "Active",
    purpose: "Investigate Gale Crater to assess if Mars ever possessed environmental conditions suitable for supporting microbial life.",
    scientificDiscovery: "Identified carbon-based organic molecules in ancient lakebed mudstones, documented sulfur, nitrogen, oxygen, phosphorus, and hydrogen key elements.",
    fact: {
      value: "13+ Years Active, Nuclear Powered",
      shortExplanation: "Active. Powered by a Multi-Mission Radioisotope Thermoelectric Generator (MMRTG), ignoring seasonal solar dust and climbs steep mountain slopes.",
      sourceName: SCIENCE_SOURCES.NASA_JPL_CURIOSITY.name,
      sourceURL: "https://mars.nasa.gov/msl/home/",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "perseverance",
    name: "Perseverance Rover",
    type: "Rover",
    agency: "NASA (JPL)",
    launchDate: "July 30, 2020",
    marsArrivalDate: "Feb 18, 2021",
    status: "Active",
    purpose: "Search for biosignatures, cache rock and regolith samples, and test oxygen-producing equipment and helicopters.",
    scientificDiscovery: "Successfully produced oxygen from CO2 using MOXIE, operated the Ingenuity Mars Helicopter (72 flights), and stored 38 rock core-samples for future recovery.",
    fact: {
      value: "Active Core Mission",
      shortExplanation: "Active. Operating in Jezero crater, actively drilling lake bottom sediments to preserve scientific biosignature targets.",
      sourceName: SCIENCE_SOURCES.NASA_JPL_PERSEVERANCE.name,
      sourceURL: "https://mars.nasa.gov/mars2020/",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "mro",
    name: "Mars Reconnaissance Orbiter (MRO)",
    type: "Orbiter",
    agency: "NASA",
    launchDate: "Aug 12, 2005",
    marsArrivalDate: "Mar 10, 2006",
    status: "Active",
    purpose: "Provide global high-resolution mineral and geological maps and serve as secondary communications relay.",
    scientificDiscovery: "Discovered active avalanches, changing ice caps, gullies shaped by ice, and mineral clay distributions indicating abundant water history.",
    fact: {
      value: "High-Resolution Imagery",
      shortExplanation: "Active. Equipped with the HiRISE camera, capturing surface elements down to 30 centimeters in size from orbit.",
      sourceName: "NASA MRO Mission Page",
      sourceURL: "https://science.nasa.gov/mission/mro/",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "mars-odyssey",
    name: "Mars Odyssey",
    type: "Orbiter",
    agency: "NASA",
    launchDate: "Apr 07, 2001",
    marsArrivalDate: "Oct 24, 2001",
    status: "Active",
    purpose: "Map chemical elements and minerals, search for water ice under the subsurface soil.",
    scientificDiscovery: "Mapped global hydrogen configurations, validating massive subsurface water ice layers hiding throughout polar plains.",
    fact: {
      value: "Longest Operating Orbiter",
      shortExplanation: "Active. Currently standard-holder for longest active orbital mission on Mars, supporting telemetry relays for rovers.",
      sourceName: "NASA Mars Odyssey",
      sourceURL: "https://science.nasa.gov/mission/odyssey/",
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "mars-express",
    name: "Mars Express",
    type: "Orbiter",
    agency: "ESA",
    launchDate: "June 02, 2003",
    marsArrivalDate: "Dec 25, 2003",
    status: "Active",
    purpose: "Conduct global mineral, radar soundings, atmospheric research, and high-res stereoscopic imaging.",
    scientificDiscovery: "Detected methane fluctuations, mapped deep water-ice caps, and captured panoramic three-dimensional features of Martian volcanoes.",
    fact: {
      value: "Active European Presence",
      shortExplanation: "Active. Long-running European mission researching sub-glacial liquid lake structures with subsurface radar.",
      sourceName: SCIENCE_SOURCES.ESA_MARS_EXPRESS.name,
      sourceURL: SCIENCE_SOURCES.ESA_MARS_EXPRESS.url,
      lastChecked: "2026-06-15"
    }
  },
  {
    id: "hope-orbiter",
    name: "Hope Orbiter",
    type: "Orbiter",
    agency: "UAE Space Agency",
    launchDate: "July 19, 2020",
    marsArrivalDate: "Feb 09, 2021",
    status: "Active",
    purpose: "Map the connection between weather layers, dust storms, hydrogen escape, and atmospheric losses.",
    scientificDiscovery: "Provided the first complete global daily atmospheric map, highlighting unusual localized night-side discrete auroras.",
    fact: {
      value: "Active Climatic Study",
      shortExplanation: "Active. Captures Martian atmospheric dynamics globally every 9 days to trace planetary water dehydration.",
      sourceName: "UAE Hope Probe Overview",
      sourceURL: "https://www.emiratesmarsmission.ae/",
      lastChecked: "2026-06-15"
    }
  }
];
