/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SourcedFact<T = string | number> {
  value: T;
  unit?: string;
  shortExplanation: string;
  sourceName: string;
  sourceURL: string;
  lastChecked: string;
}

export const SCIENCE_SOURCES = {
  NASA_MARS_FACTS: {
    name: "NASA Mars Fact Sheet",
    url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html",
  },
  NASA_EXPLORATION_PROGRAM: {
    name: "NASA Mars Exploration Program",
    url: "https://science.nasa.gov/mars/",
  },
  NASA_JPL_PERSEVERANCE: {
    name: "NASA JPL Mars 2020 Perseverance Rover",
    url: "https://mars.nasa.gov/mars2020/",
  },
  NASA_JPL_CURIOSITY: {
    name: "NASA JPL Mars Science Laboratory Curiosity Rover",
    url: "https://mars.nasa.gov/msl/",
  },
  ESA_MARS_EXPRESS: {
    name: "ESA Mars Express",
    url: "https://www.esa.int/Science_Exploration/Space_Science/Mars_Express",
  },
  USGS_GEOLOGY: {
    name: "USGS Astrogeology Science Center",
    url: "https://astrogeology.usgs.gov/search/results?q=Mars",
  }
};
