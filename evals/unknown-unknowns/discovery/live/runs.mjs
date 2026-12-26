export const budgets = [1, 3, 5, 10];

export function scheduleRuns(tasks) {
  if (!tasks.length || tasks.length > 4 || new Set(tasks.map(t => t.id)).size !== tasks.length)
    throw Error('Expected one to four distinct questions');
  const runs = [];
  for (let round = 0; round < 3; round++) {
    for (const [i, {id}] of tasks.entries()) {
      const block = round * tasks.length + i;
      for (let step = 0; step < 4; step++) {
        const j = (step + block) % 4;
        const budget = budgets[j];
        const seed = 100 * (60 + i) + 13 + 4 * round + j;
        const model = {id, round, budget, policy: 'model', seed};
        const fixed = {id, round, budget, policy: 'fixed'};
        if (budget === 3 && block % 2 === 0) runs.push(fixed);
        runs.push(model);
        if (budget === 3 && block % 2 === 1) runs.push(fixed);
      }
    }
  }
  return runs;
}
