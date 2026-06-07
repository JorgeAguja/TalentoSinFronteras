import { Report } from '../models/Report.js';

export class ReportService {
  /**
   * @param {import('../repositories/InMemoryDatabase.js').InMemoryDatabase} database Data repository.
   */
  constructor(database) {
    this.database = database;
  }

  /**
   * Builds a monthly report from the owner's publications.
   * @param {string} ownerId User id.
   * @param {string} month Month name.
   * @param {number} year Report year.
   * @returns {Report} Generated report entity.
   */
  monthly(ownerId, month, year = 2026) {
    const publications = this.monthPublications(ownerId, month);
    const details = publications.map((publication) => ({
      id: publication.id,
      title: publication.title,
      type: publication.type,
      status: publication.status,
      views: publication.views,
      date: new Date(publication.createdAt).toLocaleDateString('es-CO')
    }));
    return new Report({
      id: this.database.nextId('r'),
      month,
      year,
      ownerId,
      totalPublications: publications.length,
      activePublications: publications.filter((publication) => publication.status === 'active').length,
      blockedPublications: publications.filter((publication) => publication.status === 'blocked').length,
      views: publications.reduce((sum, publication) => sum + publication.views, 0),
      details
    });
  }

  /**
   * Returns two reportable months with realistic counters for the dashboard.
   * @param {string} ownerId User id.
   * @returns {Report[]} Available monthly reports.
   */
  available(ownerId) {
    return ['Abril', 'Mayo'].map((month) => this.monthly(ownerId, month));
  }

  /**
   * Selects a deterministic slice of owner publications to simulate monthly history.
   * @param {string} ownerId User id.
   * @param {string} month Month name.
   * @returns {import('../models/Publication.js').Publication[]} Publications included in the month.
   */
  monthPublications(ownerId, month) {
    const publications = this.database.publications.filter((publication) => publication.ownerId === ownerId);
    if (month === 'Abril') return publications.slice(0, 2);
    if (month === 'Mayo') return publications.slice(0, 3);
    return publications;
  }
}
