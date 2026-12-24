import { PLACES, WORKS } from '../data/places.js';

export const areaKey = (p) => (['서울', '인천'].includes(p.do) ? p.do : p.gu);
export const byId = (id) => PLACES.find((p) => p.id === id),
  byT = (t) => WORKS.find((w) => w.t === t);
