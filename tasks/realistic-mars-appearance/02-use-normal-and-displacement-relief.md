# Перевести рельеф на normal/displacement

**Type:** AFK  
**Blocked by:** 01-use-real-mars-surface-maps

## What to build

Усилить физическое ощущение поверхности Марса через normal map и осторожный displacement/elevation map. `bumpMap` можно оставить только как fallback, но основной рельеф должен идти через карты, которые дают читаемые детали кратеров, вулканов и каньонов.

Геометрию сферы нужно поднять до уровня, достаточного для displacement без заметной угловатости, но без чрезмерной нагрузки на мобильные устройства.

## Acceptance criteria

- [x] Материал поверхности использует normal map для мелкого рельефа.
- [x] Материал поверхности использует displacement/elevation map с безопасным `displacementScale`.
- [x] Sphere geometry имеет достаточно сегментов для рельефа и не создает заметных просадок производительности.
- [x] Olympus Mons и Valles Marineris визуально лучше читаются при соответствующих секциях.
- [x] `npm run lint` и `npm run build` проходят.

## Blocked by

- 01-use-real-mars-surface-maps
