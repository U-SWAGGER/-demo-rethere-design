export const nos = (s) => String(s).replace(/\s/g, '').toLowerCase();
export const agoT = (p) =>
  p.s === 'wait' ? '' : p.ago >= 30 ? Math.floor(p.ago / 30) + '달 전 확인됨' : p.ago + '일 전 확인됨';
export const TODAY = '2026-12-22',
  dot = (d) => d.slice(2).replace(/-/g, '.'),
  wday = (d) => '일월화수목금토'[new Date(d + 'T00:00:00Z').getUTCDay()];
export const won = (n) => n.toLocaleString('ko-KR');
export const mdT = (d) => +d.slice(5, 7) + '월 ' + +d.slice(8) + '일',
  spanT = (s, e) =>
    !s
      ? '날짜 미정'
      : s === e
        ? mdT(s)
        : mdT(s) + ' – ' + (s.slice(0, 7) === e.slice(0, 7) ? +e.slice(8) + '일' : mdT(e));
export const tripDays = (t, n) => {
  if (!t.s) return Array(n).fill('');
  const o = [];
  for (
    let d = new Date(t.s + 'T00:00:00Z'), e = t.e || t.s;
    o.length < 31 && d.toISOString().slice(0, 10) <= e;
    d.setUTCDate(d.getUTCDate() + 1)
  )
    o.push(d.toISOString().slice(0, 10));
  return o;
};
export const byTime = (l) => [...l].sort((a, b) => (a.tm || '99').localeCompare(b.tm || '99')),
  kmOf = (a, b) => Math.hypot((a[0] - b[0]) * 111, (a[1] - b[1]) * 88.5);
