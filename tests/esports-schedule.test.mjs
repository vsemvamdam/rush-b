import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');

test('match refresh has six evenly spaced ten-minute UTC slots off the hour', () => {
  const workflow = read('../.github/workflows/esports.yml');
  const schedule = workflow.match(/^  schedule:\n    - cron: '([0-9,]+) \* \* \* \*'/m);
  assert.ok(schedule);
  const minutes = schedule[1].split(',').map(Number);
  assert.equal(minutes.length, 6);
  assert.ok(minutes.every(m => m > 0 && m < 60));
  assert.deepEqual(minutes.map((m, i) => (minutes[(i+1) % minutes.length] + 60 - m) % 60), Array(6).fill(10));
  assert.match(workflow, /workflow_dispatch:/);
  assert.match(workflow, /default: false/);
  assert.match(workflow, /group: esports\n  cancel-in-progress: false/);
});

test('visitor-facing copy calls ten minutes a schedule, not confirmed freshness', () => {
  assert.match(read('../src/pages/Esports.tsx'), /Сбор расписания запланирован каждые 10 минут/);
});
