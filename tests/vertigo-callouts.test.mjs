import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { test } from 'node:test';

const data = (name) => JSON.parse(readFileSync(new URL('../public/data/' + name, import.meta.url), 'utf8'));

test('Vertigo has two radar floors and is opt-in for callouts only', () => {
  const { maps } = data('nades/maps.json');
  const map = maps.find(({ id }) => id === 'de_vertigo');
  assert.equal(map.callouts, 'landmarks');
  assert.equal(map.active, false);
  assert.match(map.radar, /de_vertigo_radar_psd\.png$/);
  assert.match(map.lower.radar, /de_vertigo_lower_radar_psd\.png$/);
});

test('each Vertigo landmark has one visible floor and a name in both languages', () => {
  const document = data('callouts/de_vertigo-landmarks.json');
  const { places } = data('callouts/names.json').de_vertigo;
  assert.equal(document.map, 'de_vertigo');
  assert.equal(document.coordinateSpace, 1024);
  assert.equal(document.points.length, 23);
  assert.equal(document.points.filter((p) => p.level === 'lower').length, 6);
  assert.equal(new Set(document.points.map((point) => point.id)).size, document.points.length);
  assert.deepEqual(document.points.map((point) => point.id).sort(), Object.keys(places).sort());
  for (const point of document.points) {
    assert.ok(point.level === 'upper' || point.level === 'lower');
    assert.ok([point.x, point.y].every((v) => Number.isFinite(v) && 0 < v && v < 1024));
    assert.ok(places[point.id].en.trim() && places[point.id].ru.trim());
  }
});
