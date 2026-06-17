# Mars Surface Assets

## `mars_albedo_4k.jpg`

- Purpose: local equirectangular Mars color/albedo map for `AnimatedMarsBackground`.
- Resolution: `4096x2048` (`2:1` equirectangular).
- Source: Solar System Scope Mars ultra texture, `8k_mars.jpg`.
- Source URL: https://www.solarsystemscope.com/textures/download/8k_mars.jpg
- Source page: https://www.solarsystemscope.com/textures/
- License: Creative Commons Attribution 4.0 International (CC BY 4.0).
- Attribution: Solar System Scope.
- Source note: Solar System Scope states these textures represent real planetary maps in equirectangular projection and are based on NASA elevation and imagery data, with colors tuned from spacecraft/Hubble true-color photos.
- Local modification: downsampled from `8192x4096` to `4096x2048` using `sips -Z 4096`.

## Loading Contract

- App code loads the local public URL `/assets/mars/mars_albedo_4k.jpg`.
- The procedural canvas map remains the initial material map and fallback if the local albedo asset fails to load.
- Scene lifecycle must remain mount-only; changing sections must not start another albedo texture load.
