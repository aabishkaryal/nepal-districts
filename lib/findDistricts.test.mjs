import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { findDistricts } from './findDistricts.ts';

const districts = JSON.parse(
  readFileSync(new URL('../data/districts.json', import.meta.url), 'utf8')
);
const find = (input) =>
  findDistricts(districts, input).map((index) => districts[index].name);

test('ignores capitals and extra spaces', () => {
  assert.deepEqual(find('  kathMANDU '), ['Kathmandu']);
  assert.deepEqual(find('eastern   rukum'), ['Eastern Rukum']);
});

test('accepts other common spellings', () => {
  assert.deepEqual(find('Kavre'), ['Kavrepalanchok']);
  assert.deepEqual(find('Terhathum'), ['Tehrathum']);
  assert.deepEqual(find('Dhanusa'), ['Dhanusha']);
  assert.deepEqual(find('Kapilbastu'), ['Kapilvastu']);
  assert.deepEqual(find('Chitawan'), ['Chitwan']);
});

test('old names of split districts give both halves', () => {
  assert.deepEqual(find('Rukum').sort(), ['Eastern Rukum', 'Western Rukum']);
  assert.deepEqual(find('Nawalparasi').sort(), ['Nawalpur', 'Parasi']);
  assert.deepEqual(find('Rukum West'), ['Western Rukum']);
});

test('rejects anything else', () => {
  assert.deepEqual(find('Pokhara'), []);
  assert.deepEqual(find('   '), []);
  assert.deepEqual(find('constructor'), []);
});
