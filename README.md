# jiazi

The 60 Chinese sexagenary pillars (甲子 to 癸亥) with English names, pinyin, Na Yin and an exact day-pillar calculator. One file, zero dependencies, MIT.

Same Dragon year. Same day pillar?

Try 21 and 22 November 1988 at noon in Beijing. Both dates fall in the Year of the Dragon. Move forward one day and the day pillar changes from Yang Metal Dragon to Yin Metal Snake. A year-sign pairing misses that difference.

I built YinYangCode. The [sample relationship chapter](https://yinyangcode.com/sample/?utm_source=github&utm_medium=readme&utm_campaign=pair_chapter#ch-07) shows how a traditional reading discusses partnership for one person. You can also [read the career example](https://yinyangcode.com/sample/?utm_source=github&utm_medium=readme&utm_campaign=career_chapter#ch-06) or [calculate your own chart free](https://yinyangcode.com/?utm_source=github&utm_medium=readme&utm_campaign=pair_cast#chart). The optional paid reading covers one chart. It does not score a couple.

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

## Li Chun (315° Solar Longitude) vs. Lunar New Year Edge Cases (1988-2027)

Because `yearPillar(n)` follows classical Four Pillars astronomy (`λ_sun = 315.000°` Li Chun) rather than `January 1` or Lunar New Year, births inside the gap window below frequently receive the wrong zodiac animal from consumer tables:

| Year | `315°` Li Chun Switch (UTC+8) | Lunar New Year | Gap Window | True BaZi Year Pillar Inside Gap |
|---|---|---|---|---|
| 1988 | `1988-02-04 22:43` | `1988-02-17` | Feb 4 22:43 – Feb 16 | `Wu-Chen` (Yang Earth Dragon), not Rabbit |
| 1990 | `1990-02-04 10:14` | `1990-01-27` | Jan 27 – Feb 4 10:13 | `Ji-Si` (Yin Earth Snake), not Horse |
| 1995 | `1995-02-04 15:24` | `1995-01-31` | Jan 31 – Feb 4 15:23 | `Jia-Xu` (Yang Wood Dog), not Pig |
| 2026 | `2026-02-04 04:02` | `2026-02-17` | Feb 4 04:02 – Feb 16 | `Bing-Wu` (Yang Fire Horse), not Snake |
| 2027 | `2027-02-04 09:46` | `2027-02-06` | Feb 4 09:46 – Feb 5 | `Ding-Wei` (Yin Fire Goat), not Horse |

- **Astronomical Reference Gist (1960–2027)**: [Li Chun & True Solar Time Reference](https://gist.github.com/Tommyapi/0fe6328cfcc0fffd657800a121cf8592)
- **Full 1960–2027 Birth-Year & Li Chun Table**: [yinyangcode.com/birth-year](https://yinyangcode.com/birth-year/?utm_source=github&utm_medium=jiazi_readme&utm_campaign=jiazi_020)
- **Live 34,254-City True Solar Time Calculator**: [yinyangcode.com](https://yinyangcode.com/?utm_source=github&utm_medium=jiazi_readme&utm_campaign=jiazi_020)
- **2027 BaZi Calculators Technical Comparison**: [Best BaZi Calculators & Readings Compared](https://yinyangcode.com/compare/best-bazi-calculators-and-readings/?utm_source=github&utm_medium=jiazi_readme&utm_campaign=jiazi_020)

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
