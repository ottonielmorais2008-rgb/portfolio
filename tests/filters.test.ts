import { describe, expect, it } from 'vitest';
import { FILTERS, projects } from '../src/data/projects';
import {
  countByFilter,
  filterProjects,
  isFilterId,
  matchesFilter,
} from '../src/lib/filters';

describe('matchesFilter', () => {
  const auditor = projects.find((p) => p.slug === 'pq-readiness-scanner')!;
  const explorer = projects.find((p) => p.slug === 'solana-rwa-dashboard')!;
  it('returns every project for All', () => {
    expect(matchesFilter(auditor, 'All')).toBe(true);
    expect(matchesFilter(explorer, 'All')).toBe(true);
  });

  it('matches a project in more than one category', () => {
    expect(matchesFilter(auditor, 'AI')).toBe(true);
    expect(matchesFilter(auditor, 'Security')).toBe(true);
    expect(matchesFilter(auditor, 'Crypto')).toBe(false);
  });

  it('excludes projects outside the filter', () => {
    expect(matchesFilter(explorer, 'AI')).toBe(false);
    expect(matchesFilter(auditor, 'Crypto')).toBe(false);
    expect(matchesFilter(explorer, 'Crypto')).toBe(true);
    expect(matchesFilter(explorer, 'Security')).toBe(false);
  });
});

describe('filterProjects', () => {
  it('returns all eight projects for All', () => {
    expect(filterProjects(projects, 'All')).toHaveLength(8);
  });

  it('returns the dual-tagged PQ Readiness Scanner for AI', () => {
    const result = filterProjects(projects, 'AI').map((p) => p.slug);
    expect(result).toEqual(['pq-readiness-scanner']);
  });

  it('returns Security projects including the dual-tagged stock manager and PQ Readiness Scanner', () => {
    const result = filterProjects(projects, 'Security').map((p) => p.slug);
    expect(result).toEqual(['email-spoofing-checker', 'stock-manager-rbac', 'pq-readiness-scanner']);
  });

  it('returns only the RWA dashboard for Crypto', () => {
    const result = filterProjects(projects, 'Crypto').map((p) => p.slug);
    expect(result).toEqual(['solana-rwa-dashboard']);
  });

  it('returns the Email Spoofing Checker and the UK ISP Network Explorer for Networking', () => {
    const result = filterProjects(projects, 'Networking').map((p) => p.slug);
    expect(result).toEqual(['email-spoofing-checker', 'uk-isp-network-explorer']);
  });

  it('returns the dual-tagged UK ISP Network Explorer, the UK Working Days Counter, UK Wildlife Records, UK Flood Alerts and the stock manager for Web', () => {
    const result = filterProjects(projects, 'Web').map((p) => p.slug);
    expect(result).toEqual(['uk-isp-network-explorer', 'uk-working-days', 'uk-wildlife-records', 'uk-flood-alerts', 'stock-manager-rbac']);
  });

  it('does not mutate the original list', () => {
    const copy = [...projects];
    filterProjects(projects, 'AI');
    expect(projects).toEqual(copy);
  });
});

describe('countByFilter and isFilterId', () => {
  it('counts each known filter', () => {
    expect(countByFilter(projects, 'All')).toBe(8);
    expect(countByFilter(projects, 'AI')).toBe(1);
    expect(countByFilter(projects, 'Security')).toBe(3);
    expect(countByFilter(projects, 'Crypto')).toBe(1);
    expect(countByFilter(projects, 'Networking')).toBe(2);
    expect(countByFilter(projects, 'Web')).toBe(5);
  });

  it('accepts only known filter ids', () => {
    for (const id of FILTERS) {
      expect(isFilterId(id)).toBe(true);
    }
    expect(isFilterId('Design')).toBe(false);
    expect(isFilterId('')).toBe(false);
  });
});
