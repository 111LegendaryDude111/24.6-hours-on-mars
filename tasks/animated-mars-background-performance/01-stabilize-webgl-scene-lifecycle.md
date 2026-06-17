# Стабилизировать жизненный цикл WebGL-сцены

**Type:** AFK  
**Blocked by:** None - can start immediately

## What to build

Сделать так, чтобы 3D-сцена Марса создавалась один раз за время жизни компонента, а смена активной секции только меняла целевое состояние внутри текущего animation loop.

Динамические значения `activeSection`, `isMobile` и `reducedMotion` нужно хранить в refs и читать их во время анимации. Смена секции не должна пересоздавать renderer, сцену, геометрию, материалы, частицы, процедурные карты, сетевые загрузки текстур и animation loop.

## Acceptance criteria

- [x] При смене секции существующий WebGL renderer и scene остаются живыми.
- [x] Animation loop читает актуальные `activeSection`, `isMobile` и `reducedMotion` из refs.
- [x] Визуальные переходы между секциями сохраняют текущую плавную интерполяцию.
- [x] Cleanup по-прежнему останавливает animation loop и снимает обработчики событий.
- [x] `npm run lint` проходит.

## Blocked by

None - can start immediately
