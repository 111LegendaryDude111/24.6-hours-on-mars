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
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Delta_in_Jezero_Crater.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Delta_in_Jezero_Crater.jpg",
    date: "February 22, 2021",
    credit: "NASA/JPL-Caltech/ASU"
  },
  {
    id: "curiosity-gale",
    title: "Mount Sharp and the Gale Crater Dunes",
    mission: "Mars Science Laboratory (Curiosity Rover)",
    description: "A sweeping panoramic shot of the layered clay and sulfate dunes running along the foothills of Mount Sharp (Aeolis Mons). Curiosity has been progressively climbing this mountain since 2014 to decode how Mars transitioned from a wet, warm planet to a freezing desert.",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Curiosity%27s_Selfie_at_Mount_Sharp_on_Mars.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Curiosity%27s_Selfie_at_Mount_Sharp_on_Mars.jpg",
    date: "September 9, 2015",
    credit: "NASA/JPL-Caltech/MSSS"
  },
  {
    id: "mro-dunes",
    title: "Chinchilla-colored Dunes in Nili Patera",
    mission: "Mars Reconnaissance Orbiter (MRO)",
    description: "Captured by the High Resolution Imaging Science Experiment (HiRISE) camera, these active sand dunes showcase how gentle wind currents move sand ripples across volcanic beds even in Mars' incredibly thin, fragile atmosphere.",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Sand_dunes_on_Mars.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sand_dunes_on_Mars.jpg",
    date: "July 24, 2014",
    credit: "NASA/JPL-Caltech/Univ. of Arizona"
  },
  {
    id: "viking-sunset",
    title: "Historic First Colored Sunset on Mars",
    mission: "Viking 1 Lander",
    description: "The very first colored sunset captured from the surface of another planet. This historic image highlights the dusty blue-hued halo surrounding the Sun. The blue glow is caused by fine airborne dust particles scattering light forward, creating an opposite effect to Earth sunsets.",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/e/ea/Mars_sunset_viking.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mars_sunset_viking.jpg",
    date: "August 21, 1976",
    credit: "NASA/JPL-Caltech/USGS"
  },
  {
    id: "perseverance-selfie",
    title: "Perseverance and Ingenuity at Rochette",
    mission: "Mars 2020 (Perseverance Rover)",
    description: "A detailed self-portrait displaying the Perseverance rover alongside the historic Ingenuity Mars Helicopter, taken before drilling the rock core named 'Rochette'. The rover utilizes its Mastcam-Z and Sherloc cameras to locate mineral structures.",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4b/PIA24654-MarsPerseveranceRover-IngenuityHelicopter-Selfie-20210406.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:PIA24654-MarsPerseveranceRover-IngenuityHelicopter-Selfie-20210406.jpg",
    date: "September 10, 2021",
    credit: "NASA/JPL-Caltech/MSSS"
  },
  {
    id: "insight-seismology",
    title: "The InSight Lander Solar Array on Mars' Plain",
    mission: "InSight Lander",
    description: "One of InSight's final images, showing dust accumulation on the solar arrays. InSight revolutionized planetary seismology by detecting hundreds of 'Marsquakes', proving that Mars is still geologically active with a soft liquid core.",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/23/PIA22227-MarsInSightLander-FirstSelfie-20181206.jpg",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:PIA22227-MarsInSightLander-FirstSelfie-20181206.jpg",
    date: "April 24, 2022",
    credit: "NASA/JPL-Caltech"
  }
];
