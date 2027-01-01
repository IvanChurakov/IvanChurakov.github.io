import { en, type Dict } from './en.ts';
import { uk } from './uk.ts';

export type Lang = 'en' | 'uk';
export type { Dict };
export const getDict = (lang: Lang): Dict => (lang === 'uk' ? uk : en);
