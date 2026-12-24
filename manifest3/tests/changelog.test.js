import test from 'node:test';
import assert from 'node:assert/strict';
import {inspect, missing, release, state, validate} from '../../.claude/skills/changelog/scripts/changelog.mjs';

const base = '# Changelog\n\nTexto.\n\n## 0.0.1 alfa · 2026-12-24\n\n- Primera.\n';
const one = {name: '12.md', text: '### #12 — Cordón en móvil\n\n- Los botones son más grandes.\n'};
const two = {name: 'sin-issue-niebla.md', text: '### Niebla\n\n- Hay niebla al amanecer.\n'};

test('el changelog y los cambios apuntados del proyecto están bien', () => {
  assert.deepEqual(inspect(state()), []);
});

test('una versión reúne sus cambios encima de la anterior y enlaza la issue', () => {
  const out = release({changelog: base, fragments: [two, one], version: '0.0.2-alfa', date: '2026-12-30'});
  const order = ['Texto.', '## 0.0.2 alfa · 2026-12-30', '### [#12](https://github.com/yeagob/manifiest3/issues/12) — Cordón en móvil', '### Niebla', '## 0.0.1 alfa'].map(t => out.indexOf(t));
  assert.ok(order.every(n => n >= 0));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});

test('repetir una versión añade lo nuevo a su sección sin duplicarla', () => {
  const first = release({changelog: base, fragments: [one], version: '0.0.2-alfa', date: '2026-12-30'});
  const again = release({changelog: first, fragments: [two], version: '0.0.2-alfa', date: '2026-12-31'});
  assert.equal(again.split('## 0.0.2 alfa').length, 2);
  assert.ok(again.indexOf('### Niebla') < again.indexOf('## 0.0.1 alfa'));
  assert.equal(release({changelog: again, fragments: [], version: '0.0.2-alfa', date: '2026-12-31'}), again);
});

test('una versión sin cambios no sale', () => {
  assert.throws(() => release({changelog: base, fragments: [], version: '0.0.2-alfa', date: '2026-12-30'}));
});

test('cada cambio lleva su nombre, su título y al menos una viñeta', () => {
  assert.deepEqual([one, two].flatMap(validate), []);
  for (const bad of [
    {name: 'niebla.md', text: two.text},
    {name: '13.md', text: one.text},
    {name: 'sin-issue-cordon.md', text: one.text},
    {name: '12.md', text: '### #12 — Cordón en móvil\n'},
    {name: '12.md', text: one.text + '\n## Otra\n'},
  ]) assert.ok(validate(bad).length, bad.name);
});

test('fuera de desarrollo hace falta la sección y no quedan cambios sueltos', () => {
  assert.deepEqual(inspect({changelog: base, fragments: [one], version: '0.0.2-dev'}), []);
  assert.deepEqual(inspect({changelog: base, fragments: [], version: '0.0.1-alfa'}), []);
  assert.equal(inspect({changelog: base, fragments: [one], version: '0.0.2-alfa'}).length, 2);
});

test('toda rama apunta su cambio, salvo la que solo rehace Jugar.html', () => {
  const file = (name, state = 'M') => ({file: name, state});
  assert.equal(missing([file('manifest3/Jugar.html')]), false);
  assert.equal(missing([file('manifest3/src/policia.js')]), true);
  assert.equal(missing([file('manifest3/src/policia.js'), file('changelog.d/12.md', 'A')]), false);
  assert.equal(missing([file('manifest3/src/policia.js'), file('changelog.d/12.md', 'D')]), true);
});
