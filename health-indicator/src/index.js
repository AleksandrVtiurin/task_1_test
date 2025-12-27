/**
 * Определяет состояние здоровья персонажа
 * @param {Object} character объект с информацией о персонаже
 * @returns {string} состояние здоровья: 'healthy', 'wounded' или 'critical'
 */
export default function healthIndicator(character) {
  const { health } = character;

  if (health > 50) {
    return 'healthy';
  }

  if (health >= 15) {
    return 'wounded';
  }

  return 'critical';
}
