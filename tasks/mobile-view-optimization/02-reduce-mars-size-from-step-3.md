# Уменьшить Марс начиная с шага 3

**Type:** AFK  
**Blocked by:** None - can start immediately

## What to build

Исправить проблему: начиная с шага 3 (`sol-time`) и до конца страницы Марс на фоне выглядит слишком огромным и мешает просмотру контента, особенно на телефоне.

Нужно точечно настроить мобильные и, если проблема видна на desktop, desktop-состояния `AnimatedMarsBackground` для секций:

- `sol-time`
- `comparison`
- `atmosphere`
- `water`
- `landmarks`
- `real-images`
- `missions`
- `future`

Не менять механику WebGL-сцены и не пересоздавать renderer. Править только позицию, масштаб и глубину Марса в существующих transform states, если этого достаточно.

## Acceptance criteria

- [x] Начиная с шага 3 Марс не перекрывает основной текст, карточки, таблицы, галерею и кнопки.
- [x] На телефонах `360x740`, `390x844` и `430x932` Марс остается декоративным фоном, а не главным перекрывающим объектом.
- [x] Переходы между секциями остаются плавными, без резких скачков размера.
- [x] Секции `hero` и `overview` не ухудшены, если их не требуется менять.
- [x] Desktop view не деградирует: Марс остается выразительным, но не ломает композицию.
- [x] `npm run lint` проходит.
- [x] `npm run build` проходит.

## Verification result

- Adjusted only existing `DESKTOP_STATES` and `MOBILE_STATES` values in `AnimatedMarsBackground`.
- Checked screenshots for `360x740`, `390x844`, `430x932`, and `1440x900` from `sol-time` through later sections.
- `npm run lint` and `npm run build` pass.

## Suggested verification

- Открыть сайт в responsive mode: `360x740`, `390x844`, `430x932`, `1440x900`.
- Пролистать от `sol-time` до `future`.
- Проверить, что после каждого перехода текст остается читаемым без ожидания, пока Марс “уедет”.
- Если менялись только значения `MOBILE_STATES`, отдельно убедиться, что desktop не изменился.

## Blocked by

None - can start immediately
