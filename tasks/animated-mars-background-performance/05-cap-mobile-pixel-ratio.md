# Снизить pixelRatio на мобильных устройствах

**Type:** AFK  
**Blocked by:** None - can start immediately

## What to build

Ограничить pixel ratio renderer на мобильных устройствах, чтобы снизить нагрузку на GPU и батарею без заметной потери качества. Для мобильного профиля использовать более низкий предел, например `Math.min(devicePixelRatio, 1.5)`, а для десктопа оставить текущий разумный предел.

Лимит должен применяться при создании renderer и при resize.

## Acceptance criteria

- [x] На мобильном профиле renderer не использует pixel ratio выше выбранного мобильного лимита.
- [x] На десктопном профиле сохраняется текущий уровень четкости.
- [x] Resize пересчитывает pixel ratio по тем же правилам.
- [x] Изменение не ломает плавность переходов и размер canvas.
- [x] `npm run lint` проходит.

## Blocked by

None - can start immediately
