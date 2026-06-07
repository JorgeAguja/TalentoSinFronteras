import { describe, expect, it } from 'vitest';
import { InMemoryDatabase } from '../repositories/InMemoryDatabase.js';
import { ReportService } from '../services/ReportService.js';

describe('ReportService', () => {
  it('generates monthly reports with publication counters', () => {
    const report = new ReportService(new InMemoryDatabase()).monthly('u-1', 'Abril');
    expect(report.month).toBe('Abril');
    expect(report.totalPublications).toBeGreaterThan(0);
  });

  it('exports report as csv', () => {
    const report = new ReportService(new InMemoryDatabase()).monthly('u-1', 'Mayo');
    expect(report.toCsv()).toContain('mes,anio,total_publicaciones');
  });
});
