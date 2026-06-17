# Провести визуальную приемку реализма

**Type:** HITL  
**Blocked by:** 00-stabilize-scene-lifecycle-for-visual-consistency, 01-use-real-mars-surface-maps, 02-use-normal-and-displacement-relief, 03-tune-solar-terminator-lighting, 04-build-fresnel-atmosphere-shader, 05-add-dust-and-cloud-layer, 06-add-subtle-postprocessing

## What to build

Проверить итоговый вид Марса с участием человека и зафиксировать последние небольшие настройки: интенсивность света, глубину рельефа, атмосферный rim, opacity пылевого слоя и силу postprocessing.

Это не задача на переписывание сцены. Это короткая визуальная калибровка после AFK-задач, чтобы не закрепить технически корректный, но визуально спорный результат.

## Acceptance criteria

- [x] Марс больше не выглядит как простая окрашенная сфера.
- [x] Реальные детали поверхности читаются в секциях `hero`, `landmarks` и `atmosphere`.
- [x] День/ночь, атмосфера и пыль выглядят согласованно, без мультяшного свечения.
- [ ] Пользователь одобрил финальные значения ключевых визуальных параметров. Pending HITL approval.
- [x] `npm run lint` и `npm run build` проходят после финальной калибровки.

## Proposed final calibration

- Surface relief: `MARS_DISPLACEMENT_SCALE = 0.09`, `normalScale = 0.78`.
- Dust opacity: `MARS_DUST_CLOUD_OPACITY = 0.26`.
- Atmosphere rim: `MARS_ATMOSPHERE_INTENSITY_SCALE = 0.024`, `MARS_BLOOM_ATMOSPHERE_INTENSITY = 0.4`.
- Postprocessing: `MARS_BLOOM_STRENGTH = 0.14`, `MARS_BLOOM_MIX = 0.12`, `MARS_VIGNETTE_STRENGTH = 0.1`, `MARS_GRAIN_STRENGTH = 0.009`.
- Desktop section light/position tuning: `atmosphere` uses light `2.85`, ambient `0.72`, z `2.7`, scale `1.7`; `landmarks` uses light `2.65`, z `2.4`, scale `1.65`.
- Verification screenshots: `/tmp/mars-acceptance-hero-final.png`, `/tmp/mars-acceptance-atmosphere-final.png`, `/tmp/mars-acceptance-landmarks-final.png`.
- Verification commands passed on 2026-06-16: `npm run lint`, `npm run build`.

## Blocked by

- 00-stabilize-scene-lifecycle-for-visual-consistency
- 01-use-real-mars-surface-maps
- 02-use-normal-and-displacement-relief
- 03-tune-solar-terminator-lighting
- 04-build-fresnel-atmosphere-shader
- 05-add-dust-and-cloud-layer
- 06-add-subtle-postprocessing
