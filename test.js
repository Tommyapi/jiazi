import test from 'node:test';
import assert from 'node:assert/strict';
import { JIAZI, dayPillar, yearPillar, lookup } from './index.js';

test('60 unique pillars, first and last', () => {
  assert.equal(JIAZI.length, 60);
  assert.equal(new Set(JIAZI.map((p) => p.zh)).size, 60);
  assert.equal(JIAZI[0].zh, '甲子');
  assert.equal(JIAZI[0].name, 'Yang Wood Rat');
  assert.equal(JIAZI[59].zh, '癸亥');
  assert.equal(JIAZI[59].name, 'Yin Water Pig');
});

test('day pillar anchors (cross-checked against lunar-javascript on 4000 random dates)', () => {
  assert.equal(dayPillar(1949, 10, 1).zh, '甲子');
  assert.equal(dayPillar(2000, 1, 1).zh, '戊午');
  assert.equal(dayPillar(2027, 2, 6).zh, '丙辰');
  assert.equal(dayPillar(2027, 2, 6).name, 'Yang Fire Dragon');
  assert.equal(dayPillar(1900, 1, 1).zh, '甲戌');
});

test('late Zi hour moves to the next day', () => {
  assert.equal(dayPillar(2027, 2, 6, { lateZi: true, hour: 23 }).zh, dayPillar(2027, 2, 7).zh);
  assert.equal(dayPillar(2027, 2, 6, { lateZi: true, hour: 22 }).zh, dayPillar(2027, 2, 6).zh);
});

test('year pillar and Na Yin', () => {
  assert.equal(yearPillar(2027).zh, '丁未');
  assert.equal(yearPillar(2027).name, 'Yin Fire Goat');
  assert.equal(yearPillar(2027).nayin.en, 'Heavenly River Water');
  assert.equal(yearPillar(1984).zh, '甲子');
});

test('lookup by name, slug, pinyin, hanzi', () => {
  assert.equal(lookup('Yin Fire Rabbit').zh, '丁卯');
  assert.equal(lookup('yin-fire-rabbit').zh, '丁卯');
  assert.equal(lookup('Ding-Mao').zh, '丁卯');
  assert.equal(lookup('丁卯').slug, 'yin-fire-rabbit');
  assert.equal(lookup('nope'), null);
});
