const RECENT_REGISTRATION_DAYS = 60;

/**
 * Converts unsafe numeric input into a non-negative counter.
 * @param {unknown} value Candidate numeric value.
 * @returns {number} Normalized non-negative number.
 */
function normalizeValue(value) {
  return Math.max(0, Number(value) || 0);
}

/**
 * Checks whether a date is inside the recent registration window.
 * @param {string|Date} date Date to evaluate.
 * @param {Date} referenceDate Reference date used by tests and runtime.
 * @returns {boolean} True when the date is recent.
 */
function isRecent(date, referenceDate) {
  const createdAt = new Date(date);
  if (Number.isNaN(createdAt.getTime())) return false;
  const threshold = new Date(referenceDate);
  threshold.setDate(threshold.getDate() - RECENT_REGISTRATION_DAYS);
  return createdAt >= threshold;
}

/**
 * Adds integer percentages that always sum to 100 for non-empty charts.
 * @param {Array<{ value: number }>} items Chart items.
 * @returns {Array<object>} Items with normalized values and percentage fields.
 */
function withPercentages(items) {
  const normalized = items.map((item, index) => ({ ...item, index, value: normalizeValue(item.value) }));
  const total = normalized.reduce((sum, item) => sum + item.value, 0);
  if (total === 0) {
    return normalized.map(({ index: _index, ...item }) => ({ ...item, percent: 0 }));
  }

  const rounded = normalized.map((item) => {
    const raw = (item.value / total) * 100;
    return { ...item, floor: Math.floor(raw), remainder: raw - Math.floor(raw) };
  });
  const missing = 100 - rounded.reduce((sum, item) => sum + item.floor, 0);
  const bonusIndexes = new Set(
    [...rounded]
      .sort((left, right) => right.remainder - left.remainder || left.index - right.index)
      .slice(0, missing)
      .map((item) => item.index)
  );

  return rounded.map(({ floor, index, remainder: _remainder, ...item }) => ({
    ...item,
    percent: floor + (bonusIndexes.has(index) ? 1 : 0)
  }));
}

export class StatsService {
  /**
   * @param {import('../repositories/InMemoryDatabase.js').InMemoryDatabase} database Data repository.
   */
  constructor(database) {
    this.database = database;
  }

  /**
   * Calculates public landing page statistics from the current repository state.
   * @param {Date} referenceDate Date used to identify recent registrations.
   * @returns {object} Publication, service, user, feedback and chart counters.
   */
  summary(referenceDate = new Date()) {
    const visiblePublications = this.database.publications.filter((publication) => publication.isVisible());
    const activeUsers = this.database.users.filter((user) => user.status === 'active' && user.role === 'user');
    const activePublications = visiblePublications.length;
    const services = visiblePublications.filter((publication) => publication.type === 'Servicio').length;
    const feedback = this.database.messages.filter((message) => message.type === 'Sugerencia').length;
    const registrations = activeUsers.filter((user) => isRecent(user.createdAt, referenceDate)).length;
    const views = this.database.publications.reduce((sum, publication) => sum + publication.views, 0);
    return {
      publications: activePublications,
      services,
      users: activeUsers.length,
      views,
      feedback,
      registrations,
      chart: withPercentages([
        { key: 'publications', label: 'publicaciones activas', value: activePublications },
        { key: 'services', label: 'servicios ofrecidos', value: services },
        { key: 'users', label: 'usuarios activos', value: activeUsers.length },
        { key: 'feedback', label: 'sugerencias recibidas', value: feedback },
        { key: 'registrations', label: 'nuevos registros', value: registrations }
      ])
    };
  }
}
