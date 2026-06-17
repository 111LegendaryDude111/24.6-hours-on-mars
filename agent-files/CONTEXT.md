# Project Context

## Purpose

Кратко: зачем существует проект, какую проблему решает, кто пользователь, какой основной бизнес/технический контекст.

## Current State

- Статус проекта:
- Основной стек:
- Основные entrypoints:
- Критичные ограничения:

## Key Decisions

| Date | Decision | Reason | Impact |
|---|---|---|---|
| 2026-06-14 | Example decision | Why | What changed |

## Implemented Features

| Date | Feature | Summary | Files / Modules | Notes |
|---|---|---|---|---|
| 2026-06-14 | Example feature | What was done | `src/...` | Important details |
| 2026-06-16 | Stable Mars WebGL scene lifecycle | `AnimatedMarsBackground` creates the Three.js renderer, scene, procedural maps, particles, and animation loop once per component mount. Dynamic section, mobile profile, and reduced motion values are read from refs inside the loop. | `src/components/AnimatedMarsBackground.tsx` | Prevents Mars surface, dust, and stars from randomizing during section changes. |
| 2026-06-16 | Local 4K Mars albedo map | `AnimatedMarsBackground` loads `/assets/mars/mars_albedo_4k.jpg`, a local `4096x2048` equirectangular Mars albedo map derived from Solar System Scope's 8K Mars texture. | `src/components/AnimatedMarsBackground.tsx`, `public/assets/mars/*` | Asset license/source are documented in `public/assets/mars/README.md`; procedural canvas remains fallback. |
| 2026-06-16 | Mars normal and displacement relief | `AnimatedMarsBackground` uses deterministic runtime elevation and normal maps for surface relief, with Olympus Mons, Tharsis Montes, Valles Marineris, crater rings, and fine grain encoded in the relief canvas. | `src/components/AnimatedMarsBackground.tsx`, `src/components/marsReliefMaps.ts` | Sphere geometry is `160x96`; displacement scale is `0.1` with `-0.05` bias to keep peaks below the atmosphere shell. |
| 2026-06-16 | Solar terminator lighting | `AnimatedMarsBackground` keeps section-specific sun strength and rim color, but render-time lighting now uses one dominant directional sun, weak scaled ambient fill, and a low scaled rim light. | `src/components/AnimatedMarsBackground.tsx` | Ambient section values are relative multipliers through `MARS_AMBIENT_LIGHT_SCALE`; rim intensity follows sun strength through `MARS_RIM_LIGHT_SCALE`; sun direction is stable. |
| 2026-06-16 | Fresnel Mars atmosphere | `AnimatedMarsBackground` renders the atmosphere shell with one `ShaderMaterial` Fresnel/rim calculation instead of a uniform transparent sphere. Section rim colors and intensity update through uniforms inside the existing animation loop. | `src/components/AnimatedMarsBackground.tsx` | The shell uses additive blending, no depth writes, back-side rendering, and the existing slightly larger geometry so surface detail stays readable. |
| 2026-06-16 | Subtle Mars postprocessing | `AnimatedMarsBackground` uses `SRGBColorSpace`, `ACESFilmicToneMapping`, and a desktop-only composer render path with selective atmospheric-rim bloom, subtle vignette/grain, and output passes. | `src/components/AnimatedMarsBackground.tsx` | Mobile profile and reduced-motion mode bypass composer rendering and render directly with renderer color/tone settings. |
| 2026-06-16 | Mouse-driven Mars recoil | `AnimatedMarsBackground` applies mouse parallax plus a clamped, decaying position/tilt impulse from mouse movement. | `src/components/AnimatedMarsBackground.tsx` | Disabled through the existing reduced-motion ref. |
| 2026-06-17 | Mobile layout optimization | Phone and tablet widths use tighter spacing, wrapping long labels/source badges, 44px mobile menu/gallery controls, responsive comparison/water/mission controls, bounded landmark/gallery overflow, and clipped inactive section transition overflow. | `src/App.tsx`, `src/components/*` | Verified no horizontal overflow at `360x740`, `390x844`, `430x932`, `768x1024`, and `1440x900`; existing mobile WebGL pixel-ratio cap was not duplicated. |

## Architecture Notes

- Основные компоненты:
- Потоки данных:
- Интеграции:
- Где нельзя ломать интерфейсы:
- `AnimatedMarsBackground`: WebGL setup effect is mount-only; changing `activeSection`, viewport profile, or reduced-motion preference must update refs rather than recreate scene assets.
- Texture loader callbacks must respect scene cleanup and dispose late-loaded textures if the component has unmounted.
- `AnimatedMarsBackground` cleanup must cancel the animation frame, remove event/resize observers, dispose scene resources/composers, and call `renderer.dispose()` for the WebGL renderer.
- `AnimatedMarsBackground` renderer pixel ratio is capped at `1.5` on mobile and `2` on desktop; init and resize must use the same cap helper.
- Mars surface color should load from local public assets, not CDN URLs, so section changes and repeat visits do not depend on external texture requests.
- Mars relief maps are generated once per `AnimatedMarsBackground` mount from deterministic canvas data; keep relief changes aligned with the section rotation coordinates used in `DESKTOP_STATES` and `MOBILE_STATES`.
- Mouse parallax/recoil for `AnimatedMarsBackground` is loop-local state inside the mount-only WebGL effect and must stay gated by reduced-motion.
- Postprocessing in `AnimatedMarsBackground` must stay subtle and must remain bypassed on mobile or reduced-motion profiles unless performance is revalidated.
- Headless Chrome visual checks for this Three.js scene may need SwiftShader flags (`--use-angle=swiftshader --enable-unsafe-swiftshader`); default headless Chrome can fail with `Error creating WebGL context`.

## Known Constraints

- Не делать over-engineering.
- Не добавлять Docker/microservices без явной необходимости.
- Предпочитать `uv`, `pyproject.toml`, `pytest`, lightweight MVP stack.
- Все рискованные изменения — маленькими PR/changesets.

## Open Questions

| Date | Question | Owner | Status |
|---|---|---|---|
| 2026-06-14 | Example | David | Open |
