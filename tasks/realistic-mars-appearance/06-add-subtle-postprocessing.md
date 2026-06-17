# Добавить мягкий postprocessing

**Type:** AFK  
**Blocked by:** 04-build-fresnel-atmosphere-shader, 05-add-dust-and-cloud-layer

## What to build

Добавить минимальный postprocessing, который усиливает реализм, но не превращает сцену в эффект ради эффекта. Приоритет: корректный tone mapping, output color space, очень мягкий bloom на atmospheric rim, легкая виньетка и едва заметное зерно.

Решение должно учитывать мобильные устройства и reduced motion. Если postprocessing заметно ухудшает производительность, он должен быть ограничен или отключен на мобильном профиле.

## Acceptance criteria

- [x] Renderer использует корректные color space и tone mapping настройки.
- [x] Bloom применяется тонко и не пересвечивает поверхность Марса.
- [x] Виньетка и зерно не мешают чтению контента страницы.
- [x] На мобильном профиле postprocessing не вызывает заметных просадок FPS.
- [x] `npm run lint` и `npm run build` проходят.

## Blocked by

- 04-build-fresnel-atmosphere-shader
- 05-add-dust-and-cloud-layer
