/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MarsImageEntry {
  id: string;
  title: string;
  mission: string;
  description: string;
  imageUrl: string;
  thumbnailUrl: string;
  sourceUrl: string;
  date: string;
  credit: string;
}

export const REAL_MARS_IMAGES: MarsImageEntry[] = [
  {
    id: "jezero-delta",
    title: "The Jezero Crater Ancient River Delta",
    mission: "Mars 2020 (Perseverance Rover)",
    description: "An orbital view from space and a ground-reconstructed mosaic showing layers of silt and clay left behind by a fast-flowing river billions of years ago. Perseverance is currently exploring this exact delta to cache core samples for a future earth recovery mission.",
    imageUrl: "https://images-assets.nasa.gov/image/PIA24485/PIA24485~orig.jpg",
    thumbnailUrl: "https://images-assets.nasa.gov/image/PIA24485/PIA24485~thumb.jpg",
    sourceUrl: "https://photojournal.jpl.nasa.gov/catalog/PIA24485",
    date: "February 22, 2021",
    credit: "NASA/JPL-Caltech/ASU/MSSS"
  },
  {
    id: "curiosity-gale",
    title: "Mount Sharp and the Gale Crater Dunes",
    mission: "Mars Science Laboratory (Curiosity Rover)",
    description: "A sweeping panoramic shot of the layered clay and sulfate dunes running along the foothills of Mount Sharp (Aeolis Mons). Curiosity has been progressively climbing this mountain since 2014 to decode how Mars transitioned from a wet, warm planet to a freezing desert.",
    imageUrl: "https://images-assets.nasa.gov/image/PIA19807/PIA19807~medium.jpg",
    thumbnailUrl: "https://images-assets.nasa.gov/image/PIA19807/PIA19807~thumb.jpg",
    sourceUrl: "https://photojournal.jpl.nasa.gov/catalog/PIA19807",
    date: "August 5, 2015",
    credit: "NASA/JPL-Caltech/MSSS"
  },
  {
    id: "mro-dunes",
    title: "Chinchilla-colored Dunes in Nili Patera",
    mission: "Mars Reconnaissance Orbiter (MRO)",
    description: "Captured by the High Resolution Imaging Science Experiment (HiRISE) camera, these active sand dunes showcase how gentle wind currents move sand ripples across volcanic beds even in Mars' incredibly thin, fragile atmosphere.",
    imageUrl: "https://images-assets.nasa.gov/image/PIA18244/PIA18244~medium.jpg",
    thumbnailUrl: "https://images-assets.nasa.gov/image/PIA18244/PIA18244~thumb.jpg",
    sourceUrl: "https://photojournal.jpl.nasa.gov/catalog/PIA18244",
    date: "April 30, 2014",
    credit: "NASA/JPL-Caltech/Univ. of Arizona"
  },
  {
    id: "viking-sunset",
    title: "Historic First Colored Sunset on Mars",
    mission: "Viking 1 Lander",
    description: "The very first colored sunset captured from the surface of another planet. This historic image highlights the dusty blue-hued halo surrounding the Sun. The blue glow is caused by fine airborne dust particles scattering light forward, creating an opposite effect to Earth sunsets.",
    imageUrl: "https://images-assets.nasa.gov/image/PIA00567/PIA00567~orig.jpg",
    thumbnailUrl: "https://images-assets.nasa.gov/image/PIA00567/PIA00567~thumb.jpg",
    sourceUrl: "https://photojournal.jpl.nasa.gov/catalog/PIA00567",
    date: "August 21, 1976",
    credit: "NASA/JPL"
  },
  {
    id: "perseverance-selfie",
    title: "Perseverance's Selfie with Ingenuity",
    mission: "Mars 2020 (Perseverance Rover)",
    description: "A detailed self-portrait displaying the Perseverance rover alongside the historic Ingenuity Mars Helicopter. The rover uses cameras on its robotic arm to create these stitched views of its science workspace.",
    imageUrl: "https://images-assets.nasa.gov/image/PIA24542/PIA24542~medium.jpg",
    thumbnailUrl: "https://images-assets.nasa.gov/image/PIA24542/PIA24542~thumb.jpg",
    sourceUrl: "https://photojournal.jpl.nasa.gov/catalog/PIA24542",
    date: "April 6, 2021",
    credit: "NASA/JPL-Caltech/MSSS"
  },
  {
    id: "insight-seismology",
    title: "The InSight Lander Solar Array on Mars' Plain",
    mission: "InSight Lander",
    description: "One of InSight's final images, showing dust accumulation on the solar arrays. InSight revolutionized planetary seismology by detecting hundreds of 'Marsquakes', proving that Mars is still geologically active with a soft liquid core.",
    imageUrl: "https://images-assets.nasa.gov/image/PIA25287/PIA25287~medium.jpg",
    thumbnailUrl: "https://images-assets.nasa.gov/image/PIA25287/PIA25287~thumb.jpg",
    sourceUrl: "https://photojournal.jpl.nasa.gov/catalog/PIA25287",
    date: "April 24, 2022",
    credit: "NASA/JPL-Caltech"
  }
];
