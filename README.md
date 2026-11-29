# jiazi

The 60 Chinese sexagenary pillars (甲子 to 癸亥) with English names, pinyin, Na Yin and an exact day-pillar calculator. One file, zero dependencies, MIT.

Most BaZi / Four Pillars libraries hand you hanzi and leave naming to you. English-language writing about Chinese astrology uses names like **Yin Fire Rabbit** (丁卯, Ding-Mao) or **Yang Water Dragon** (壬辰, Ren-Chen). This package gives you that table as data plus a lookup.

```js
import { dayPillar, yearPillar, lookup, JIAZI } from 'jiazi';

dayPillar(2027, 2, 6);
// { zh: '丙辰', pinyin: 'Bing-Chen', name: 'Yang Fire Dragon', slug: 'yang-fire-dragon',
//   nayin: { zh: '沙中土', en: 'Sand Earth' }, ... }

yearPillar(2027).name;               // 'Yin Fire Goat' (Ding-Wei, the "Fire Goat" year)
yearPillar(2027).nayin.en;           // 'Heavenly River Water'
lookup('Ding-Mao').name;             // 'Yin Fire Rabbit'
lookup('丁卯').slug;                 // 'yin-fire-rabbit'

// Late Zi hour (23:00-23:59) counted as the next day, the common BaZi convention
dayPillar(2027, 2, 6, { lateZi: true, hour: 23 });
```

`jiazi.json` ships the same 60 rows as plain JSON for any language.

## Accuracy

The day pillar is a pure count from 1949-10-01 (a 甲子 day), so it is exact for every Gregorian date. It was cross-checked against `lunar-javascript` on 4,000 random dates between 1900 and 2099 (day pillar and Na Yin, 0 mismatches), and the year pillar on every year in that range.

`yearPillar(n)` takes the **BaZi year**, which begins at Li Chun (about 4 February), not on 1 January or at Lunar New Year. Someone born on 1 February 2027 belongs to BaZi year 2026. This library does not compute solar terms; for month and hour pillars or Li Chun to the minute use a full calendar library. 2027 example: Li Chun falls on 2027-02-04 09:46 China Standard Time, and Lunar New Year on 2027-02-06.

## Name format

`<Yin|Yang> <Wood|Fire|Earth|Metal|Water> <Rat|Ox|Tiger|Rabbit|Dragon|Snake|Horse|Goat|Monkey|Rooster|Dog|Pig>`. The slug is the lowercase hyphenated name (`yin-fire-rabbit`).

## Where the names are used

The same names and slugs drive the 60 Day Master reading pages on [yinyangcode.com](https://yinyangcode.com/day-master/), for example [/day-master/yin-fire-rabbit/](https://yinyangcode.com/day-master/yin-fire-rabbit/). There is also a free chart calculator there and a [2027 Fire Goat year guide for all ten Day Masters](https://yinyangcode.com/2027-fire-goat-year/).

## Develop

```
npm test
```

## Support

If this saves you time, you can support the work. Send on the matching network:

- USDT (TRC20): `TNGdTwE6opH6rmUyoG1JUR7FSyEb4k273R`
- USDT (ERC20 / BEP20 / Polygon) and ETH (Ethereum / Arbitrum / Base): `0x59c43144a862b351fa1086ae842d1327c9d91613`
- BTC: `1RS6tWXHregLfEsiPzVUCUBuhgDg5uTSV`
- USDT (Solana): `HZguEXfTtLChNdJTxAYCbcGscaqikz8JYrEpUhEyeVd9`

## License

MIT, see [LICENSE](LICENSE).
