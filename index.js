// jiazi: the 60 Heavenly Stem / Earthly Branch pairs (sexagenary cycle) with English names.
// Zero dependencies. Day pillar is exact for any Gregorian date (proleptic, local calendar day).

export const STEMS = [
  { zh: '甲', pinyin: 'Jia', element: 'Wood', polarity: 'Yang' },
  { zh: '乙', pinyin: 'Yi', element: 'Wood', polarity: 'Yin' },
  { zh: '丙', pinyin: 'Bing', element: 'Fire', polarity: 'Yang' },
  { zh: '丁', pinyin: 'Ding', element: 'Fire', polarity: 'Yin' },
  { zh: '戊', pinyin: 'Wu', element: 'Earth', polarity: 'Yang' },
  { zh: '己', pinyin: 'Ji', element: 'Earth', polarity: 'Yin' },
  { zh: '庚', pinyin: 'Geng', element: 'Metal', polarity: 'Yang' },
  { zh: '辛', pinyin: 'Xin', element: 'Metal', polarity: 'Yin' },
  { zh: '壬', pinyin: 'Ren', element: 'Water', polarity: 'Yang' },
  { zh: '癸', pinyin: 'Gui', element: 'Water', polarity: 'Yin' },
];

export const BRANCHES = [
  { zh: '子', pinyin: 'Zi', animal: 'Rat' },
  { zh: '丑', pinyin: 'Chou', animal: 'Ox' },
  { zh: '寅', pinyin: 'Yin', animal: 'Tiger' },
  { zh: '卯', pinyin: 'Mao', animal: 'Rabbit' },
  { zh: '辰', pinyin: 'Chen', animal: 'Dragon' },
  { zh: '巳', pinyin: 'Si', animal: 'Snake' },
  { zh: '午', pinyin: 'Wu', animal: 'Horse' },
  { zh: '未', pinyin: 'Wei', animal: 'Goat' },
  { zh: '申', pinyin: 'Shen', animal: 'Monkey' },
  { zh: '酉', pinyin: 'You', animal: 'Rooster' },
  { zh: '戌', pinyin: 'Xu', animal: 'Dog' },
  { zh: '亥', pinyin: 'Hai', animal: 'Pig' },
];

// Na Yin (sound element), one per pair of consecutive pillars.
const NAYIN = [
  ['海中金', 'Sea Metal'], ['炉中火', 'Furnace Fire'], ['大林木', 'Big Forest Wood'],
  ['路旁土', 'Roadside Earth'], ['剑锋金', 'Sword Metal'], ['山头火', 'Mountain Top Fire'],
  ['涧下水', 'Stream Water'], ['城头土', 'City Wall Earth'], ['白蜡金', 'White Wax Metal'],
  ['杨柳木', 'Willow Wood'], ['泉中水', 'Spring Water'], ['屋上土', 'Roof Earth'],
  ['霹雳火', 'Thunderbolt Fire'], ['松柏木', 'Pine and Cypress Wood'], ['长流水', 'Long Flowing Water'],
  ['沙中金', 'Sand Metal'], ['山下火', 'Foothill Fire'], ['平地木', 'Plain Wood'],
  ['壁上土', 'Wall Earth'], ['金箔金', 'Gold Foil Metal'], ['覆灯火', 'Lamp Fire'],
  ['天河水', 'Heavenly River Water'], ['大驿土', 'Post Station Earth'], ['钗钏金', 'Hairpin Metal'],
  ['桑柘木', 'Mulberry Wood'], ['大溪水', 'Great Stream Water'], ['沙中土', 'Sand Earth'],
  ['天上火', 'Sky Fire'], ['石榴木', 'Pomegranate Wood'], ['大海水', 'Great Sea Water'],
];

/** All 60 pillars, index 0 = Jia-Zi. */
export const JIAZI = Array.from({ length: 60 }, (_, i) => {
  const s = STEMS[i % 10];
  const b = BRANCHES[i % 12];
  const ny = NAYIN[Math.floor(i / 2)];
  const name = `${s.polarity} ${s.element} ${b.animal}`;
  return {
    index: i,
    zh: s.zh + b.zh,
    pinyin: `${s.pinyin}-${b.pinyin}`,
    name,
    slug: name.toLowerCase().replace(/ /g, '-'),
    stem: s,
    branch: b,
    nayin: { zh: ny[0], en: ny[1] },
  };
});

const BY_SLUG = new Map(JIAZI.map((p) => [p.slug, p]));
const BY_ZH = new Map(JIAZI.map((p) => [p.zh, p]));

/** Look up a pillar by English name ("Yin Fire Rabbit"), slug ("yin-fire-rabbit"), pinyin ("Ding-Mao") or hanzi ("丁卯"). */
export function lookup(q) {
  const k = String(q).trim();
  if (BY_ZH.has(k)) return BY_ZH.get(k);
  const slug = k.toLowerCase().replace(/[\s_]+/g, '-');
  if (BY_SLUG.has(slug)) return BY_SLUG.get(slug);
  return JIAZI.find((p) => p.pinyin.toLowerCase() === slug) ?? null;
}

// 1949-10-01 is a Jia-Zi (甲子) day.
const ANCHOR = Date.UTC(1949, 9, 1);

/**
 * Day pillar of a calendar date.
 * @param {number} y Gregorian year  @param {number} m month 1-12  @param {number} d day 1-31
 * @param {{lateZi?: boolean, hour?: number}} [opt] lateZi: from 23:00 count the next day (common BaZi convention)
 */
export function dayPillar(y, m, d, opt = {}) {
  const days = Math.round((Date.UTC(y, m - 1, d) - ANCHOR) / 86400000) + (opt.lateZi && opt.hour >= 23 ? 1 : 0);
  return JIAZI[((days % 60) + 60) % 60];
}

/**
 * Year pillar by BaZi year number. A BaZi year starts at Li Chun (about 4 Feb), not on 1 Jan or at Lunar New Year:
 * pass the BaZi year (a person born 1 Feb 2027 belongs to BaZi year 2026).
 */
export function yearPillar(baziYear) {
  return JIAZI[(((baziYear - 4) % 60) + 60) % 60];
}
