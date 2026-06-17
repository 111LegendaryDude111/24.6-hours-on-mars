# Корректно освобождать WebGL renderer

**Type:** AFK  
**Blocked by:** None - can start immediately

## What to build

Добавить полное освобождение WebGL renderer при уничтожении сцены. Сейчас cleanup освобождает геометрию, материалы и текстуры, но сам renderer тоже должен явно освобождать GPU-ресурсы.

Поведение должно остаться безопасным: renderer освобождается только при реальном unmount/cleanup сцены, после остановки animation loop и снятия обработчиков.

## Acceptance criteria

- [x] Cleanup вызывает освобождение WebGL renderer.
- [x] После unmount не остается активного animation loop.
- [x] Повторный mount компонента создает новую рабочую сцену без ошибок контекста.
- [x] Cleanup остается идемпотентным и не падает при частичной инициализации.
- [x] `npm run lint` проходит.

## Blocked by

None - can start immediately
