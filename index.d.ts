export interface Stem { zh: string; pinyin: string; element: 'Wood'|'Fire'|'Earth'|'Metal'|'Water'; polarity: 'Yang'|'Yin' }
export interface Branch { zh: string; pinyin: string; animal: string }
export interface Pillar { index: number; zh: string; pinyin: string; name: string; slug: string; stem: Stem; branch: Branch; nayin: { zh: string; en: string } }
export const STEMS: Stem[];
export const BRANCHES: Branch[];
export const JIAZI: Pillar[];
export function lookup(q: string): Pillar | null;
export function dayPillar(y: number, m: number, d: number, opt?: { lateZi?: boolean; hour?: number }): Pillar;
export function yearPillar(baziYear: number): Pillar;
