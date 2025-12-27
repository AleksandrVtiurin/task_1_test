import healthIndicator from '../src/index.js';

describe('healthIndicator', () => {
  test('should return "healthy" when health > 50', () => {
    // Граничные значения для healthy
    expect(healthIndicator({ name: 'Маг', health: 51 })).toBe('healthy');
    expect(healthIndicator({ name: 'Воин', health: 90 })).toBe('healthy');
    expect(healthIndicator({ name: 'Лучник', health: 100 })).toBe('healthy');
  });

  test('should return "wounded" when health from 15 to 50', () => {
    // Граничные значения для wounded
    expect(healthIndicator({ name: 'Маг', health: 50 })).toBe('wounded');
    expect(healthIndicator({ name: 'Воин', health: 30 })).toBe('wounded');
    expect(healthIndicator({ name: 'Лучник', health: 15 })).toBe('wounded');
  });

  test('should return "critical" when health < 15', () => {
    // Граничные значения для critical
    expect(healthIndicator({ name: 'Маг', health: 14 })).toBe('critical');
    expect(healthIndicator({ name: 'Воин', health: 10 })).toBe('critical');
    expect(healthIndicator({ name: 'Лучник', health: 0 })).toBe('critical');
    expect(healthIndicator({ name: 'Вор', health: 1 })).toBe('critical');
  });

  test('should handle exact boundaries', () => {
    // Точные граничные значения
    expect(healthIndicator({ name: 'Персонаж', health: 51 })).toBe('healthy');
    expect(healthIndicator({ name: 'Персонаж', health: 50 })).toBe('wounded');
    expect(healthIndicator({ name: 'Персонаж', health: 15 })).toBe('wounded');
    expect(healthIndicator({ name: 'Персонаж', health: 14 })).toBe('critical');
  });
});
