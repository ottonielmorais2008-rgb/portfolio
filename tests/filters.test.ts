import { describe, expect, it } from 'vitest';
import { FILTERS, projects } from '../src/data/projects';
import {
  countByFilter,
  filterProjects,
  isFilterId,
  matchesFilter,
} from '../src/lib/filters';

describe('matchesFilter', () => {
  const auditor = projects.find((p) => p.slug === 'supabase-rls-tester')!;
  const explorer = projects.find((p) => p.slug === 'eip7702-delegation-checker')!;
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
    expect(matchesFilter(explorer, 'Security')).toBe(true);
  });
});

describe('filterProjects', () => {
  it('returns all eight projects for All', () => {
    expect(filterProjects(projects, 'All')).toHaveLength(8);
  });

  it('returns AI projects including the dual-tagged RLS tester', () => {
    const result = filterProjects(projects, 'AI').map((p) => p.slug);
    expect(result).toEqual([
      'pq-readiness-scanner',
      'supabase-rls-tester',
    ]);
  });

  it('returns Security projects including the dual-tagged stock manager and RLS tester', () => {
    const result = filterProjects(projects, 'Security').map((p) => p.slug);
    expect(result).toEqual(['stock-manager-rbac', 'pq-readiness-scanner', 'supabase-rls-tester', 'eip7702-delegation-checker']);
  });

  it('returns the RWA dashboard and the delegation checker for Crypto', () => {
    const result = filterProjects(projects, 'Crypto').map((p) => p.slug);
    expect(result).toEqual([
      'solana-rwa-dashboard',
      'eip7702-delegation-checker',
    ]);
  });

  it('returns the stock manager, the UK Food Hygiene Checker, When to Charge? and the London Underground Status board for Web', () => {
    const result = filterProjects(projects, 'Web').map((p) => p.slug);
    expect(result).toEqual(['stock-manager-rbac', 'uk-food-hygiene-checker', 'uk-clean-charge-timer', 'london-tube-status']);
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
    expect(countByFilter(projects, 'AI')).toBe(2);
    expect(countByFilter(projects, 'Security')).toBe(4);
    expect(countByFilter(projects, 'Crypto')).toBe(2);
    expect(countByFilter(projects, 'Web')).toBe(4);
  });

  it('accepts only known filter ids', () => {
    for (const id of FILTERS) {
      expect(isFilterId(id)).toBe(true);
    }
    expect(isFilterId('Design')).toBe(false);
    expect(isFilterId('')).toBe(false);
  });
});
