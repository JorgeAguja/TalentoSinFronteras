/**
 * Monthly publication report generated for a user.
 */
export class Report {
  constructor({ id, month, year, ownerId, totalPublications, activePublications, blockedPublications, views = 0, details = [] }) {
    this.id = id;
    this.month = month;
    this.year = year;
    this.ownerId = ownerId;
    this.totalPublications = totalPublications;
    this.activePublications = activePublications;
    this.blockedPublications = blockedPublications;
    this.views = views;
    this.details = details;
    this.createdAt = new Date().toISOString();
  }

  /**
   * Serializes the report into a CSV document for browser download.
   * @returns {string} CSV text with summary and detail rows.
   */
  toCsv() {
    const summary = [
      'mes,anio,total_publicaciones,activas,bloqueadas,vistas',
      `${this.month},${this.year},${this.totalPublications},${this.activePublications},${this.blockedPublications},${this.views}`,
      '',
      'titulo,tipo,estado,vistas,fecha'
    ];
    const rows = this.details.map((item) => `${item.title},${item.type},${item.status},${item.views},${item.date}`);
    return [...summary, ...rows].join('\n');
  }
}
