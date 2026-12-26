import {expect, it} from 'vitest';
// @ts-expect-error offline JavaScript replay
import {menu, mixed} from '../../evals/unknown-unknowns/discovery/pages.mjs';
// @ts-expect-error offline live-study schedule
import {scheduleRuns} from '../../evals/unknown-unknowns/discovery/live/runs.mjs';
// @ts-expect-error offline JavaScript replay
import {score} from '../../evals/unknown-unknowns/discovery/live/score.mjs';

type Run = {id: number; round: number; budget: number; policy: string; seed?: number};
const tasks = Array.from({length: 4}, (_, i) => ({
  id: i + 1, repo: 'one/tool' + i, linkedAs: 'alias/old',
  queries: ['table chart', 'plot graph', 'axis text', 'point label', 'plot color'],
}));
const plan: Run[] = scheduleRuns(tasks);

it('rotates budgets, alternates adjacent arms and assigns a distinct seed per model start', () => {
  expect(plan.reduce((n, r) => n + r.budget, 0)).toBe(264);
  const fixed = plan.filter(r => r.policy === 'fixed');
  expect(fixed).toHaveLength(12);
  fixed.forEach((run, i) => {
    expect(plan[plan.indexOf(run) + (i % 2 ? -1 : 1)]).toMatchObject({...run, policy: 'model'});
  });
  const model = plan.filter(r => r.policy === 'model');
  expect(new Set(model.map(r => r.seed)).size).toBe(48);
  expect(model.slice(0, 8).map(r => r.budget)).toEqual([1, 3, 5, 10, 3, 5, 10, 1]);
});

it('charges fresh starts for the same key, preserves earlier pages and excludes broken pairs', () => {
  const runs = plan.map(r => ({
    ...r, status: 'ok', pages: (r.policy === 'fixed' ? mixed : menu).slice(0, r.budget).map((key: string, i: number) => ({
      key, http: 200, tokens: r.policy === 'model' && i < 9 ? 12 : undefined, status: 'ok',
      items: key === 'A1' && r.seed === 6014 ? [['Alias/Old', 1, 0, 0, 1, 0, 0, 0]] : [],
    })),
  }));
  const broken = runs.find(r => r.seed === 6014)!;
  broken.status = 'partial';
  broken.pages = [broken.pages[0], {...broken.pages[1], status: 'partial'}];
  const report = score(tasks, runs);
  expect(report).toMatchObject({sends: 263, calls: 215, fixedSends: 36, union: {both: 0, neither: 11}});
  expect(report.tasks[0]).toMatchObject({
    depth: {3: {n: 2, hits: 0}}, starts: {1: {keys: 1, hit: 0}, 3: {keys: 1, hit: 1}},
  });
  expect(() => score(tasks, runs.slice(1))).toThrow(/Missing/);
  broken.pages[1].key = 'A1';
  expect(() => score(tasks, runs)).toThrow(/Invalid choice/);
});
