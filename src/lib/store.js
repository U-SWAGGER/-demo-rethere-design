import * as img from '../data/images.js';
import P from '../data/places.json';
import SEED_BASE from '../data/seed.json';
import W from '../data/works.json';

// 화면들이 함께 쓰는 상태. 서버가 없어서 이 브라우저의 localStorage에만 남는다
const K = 'rethere-demo-2';
const IM = {
  2: img.pier,
  5: img.forest,
  3: img.meadow,
  4: img.mountain,
  41: img.cityNight,
  40: img.lake,
  48: img.greenField,
};
const COVERS = { 도깨비: img.coverGoblin, '미스터 션샤인': img.coverSunshine, '응답하라 1994': img.coverReply1994 };
const MORE_COVERS = {
  사내맞선: img.hill,
  '좋아하면 울리는': img.seaRock,
  '오! 주인님': img.blossomRoad,
  '진심이 닿다': img.blossomBench,
  '당신이 잠든 사이에': img.cityTower,
  미라클: img.nightStreet,
};

const sitePill = (s) =>
  s === '자유' || s === '유료·예약'
    ? ['방문 가능', '#3d6146', '#dfe5d6', 'o']
    : s === '모름'
      ? ['확인 중', '#6b4f1d', '#eadfc4', 'w']
      : s === '없어진 촬영지'
        ? ['없어진 촬영지', '#65594f', '#e4d8cb', 'g']
        : ['방문 불가', '#9a3b24', '#f0dbcf', 'b'];
const adminPill = (s) =>
  s === '자유' || s === '유료·예약'
    ? ['방문 가능', '#1b7049', '#e6f3ec', 'o']
    : s === '모름'
      ? ['확인 중', '#6a5410', '#f6f0dc', 'w']
      : s === '없어진 촬영지'
        ? ['없어진 촬영지', '#5f6670', '#eceef0', 'g']
        : ['방문 불가', '#b03a1c', '#fbeae4', 'b'];

function createStore({ pill = sitePill, covers = COVERS, seed = SEED_BASE } = {}) {
  const WI = covers,
    SEED = seed;
  let mem = {};
  const raw = () => {
    try {
      return JSON.parse(localStorage.getItem(K) || '{}') || {};
    } catch (e) {
      return mem;
    }
  };
  const load = () => ({ ...SEED, ...raw() });
  const save = (o) => {
    mem = { ...raw(), ...o };
    try {
      localStorage.setItem(K, JSON.stringify(mem));
    } catch (e) {}
  };
  const reset = () => {
    mem = {};
    try {
      localStorage.removeItem(K);
    } catch (e) {}
  };
  const places = () => {
    const R = load();
    return [...R.np, ...P].map((p) => (R.po[p.id] ? { ...p, ...R.po[p.id] } : p));
  };
  const works = () => [...load().nw, ...W];
  const SL = {
      자유: '방문 가능',
      '유료·예약': '방문 가능 (유료·예약)',
      사유지: '사유지',
      통제: '통제',
      불가: '방문 불가',
      모름: '확인 중',
      '없어진 촬영지': '없어진 촬영지',
    },
    FN = { t: '이름', a: '주소', s: '상태', c: '확인 아이콘', v: '위치 공개', m: '안내' },
    VL = { EXACT: '정확히 공개', AREA_ONLY: '동네까지만', HIDDEN: '알리지 않음' };
  const say = (k, v) => (k === 's' ? SL[v] : k === 'c' ? (v ? '붙임' : '없음') : k === 'v' ? VL[v] : v || '없음');
  const edit = (id, o, quiet) => {
    const R = load(),
      p = places().find((x) => x.id === id || x.t === id);
    if (!p) return;
    const log = quiet
      ? []
      : Object.keys(FN)
          .filter((k) => k in o && o[k] !== p[k])
          .map((k, i) => ({
            id: Date.now() + i,
            p: p.id,
            f: FN[k],
            b: say(k, p[k]),
            a: say(k, o[k]),
            who: R.me,
            at: '방금',
          }));
    save({ po: { ...R.po, [p.id]: { ...(R.po[p.id] || {}), ...o } }, a26: [...log, ...R.a26] });
  };
  const undo = (e) => {
    const k = Object.keys(FN).find((x) => FN[x] === e.f);
    edit(e.p, { [k]: k === 's' ? Object.keys(SL).find((x) => SL[x] === e.b) : k === 'c' ? e.b !== '없음' : e.b }, true);
  };
  const PILL = pill;
  const short = (a) => {
    const x = (a || '').split(' ');
    const c = { 서울특별시: '서울', 인천광역시: '인천', 부산광역시: '부산', 대구광역시: '대구' }[x[0]];
    return c ? c + ' ' + (x[1] || '') : x.slice(1, 3).join(' ');
  };
  const reg = (a) =>
    ({
      서울특별시: '서울',
      인천광역시: '인천',
      경기도: '경기',
      강원특별자치도: '강원',
      부산광역시: '부산',
      대구광역시: '대구',
      경상남도: '경남',
      경상북도: '경북',
      전라남도: '전남',
      전북특별자치도: '전북',
      충청남도: '충남',
      충청북도: '충북',
    })[(a || '').split(' ')[0]] || '그 밖에';
  const work = (id) => works().find((w) => w[0] === id);
  const R_by = (id) => {
    const R = load(),
      n = R.fby[id];
    return n === '수영' ? R.me : n || '';
  };
  const view = (p) => {
    const [sl, sk, sb, st] = PILL(p.s),
      w = p.w.length ? work(p.w[0][0]) : null,
      img = IM[p.id] || '';
    return {
      id: p.id,
      t: p.t,
      a: p.v === 'EXACT' ? p.a : p.a || '위치를 알리지 않아요',
      ad: short(p.a),
      sl,
      sk,
      sb,
      st,
      img,
      no: !img,
      wk: w ? w[1] + (p.w.length > 1 ? ' 외 ' + (p.w.length - 1) + '편' : '') : '',
      sc: (p.sc[0] || [])[1] || p.m || '',
      c: !!p.c && p.v === 'EXACT',
      by: R_by(p.id),
      open: () => save({ pid: p.id }),
    };
  };
  const wview = (w) => ({
    t: w[1],
    s: w[2] + (w[3] ? ', ' + w[3] : ''),
    img: WI[w[1]] || '',
    open: () => save({ wid: w[0] }),
  });
  const DW = '일월화수목금토',
    dt = (s) => new Date(s + 'T00:00:00'),
    iso = (d) =>
      d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const add = (s, n) => {
      const d = dt(s);
      d.setDate(d.getDate() + n);
      return iso(d);
    },
    md = (s) => {
      const d = dt(s);
      return d.getMonth() + 1 + '월 ' + d.getDate() + '일';
    },
    wd = (s) => DW[dt(s).getDay()] + '요일';
  const TODAY = '2026-12-29',
    gap = (s) => Math.round((dt(s) - dt(TODAY)) / 864e5);
  const span = (t) => (t.days > 1 ? md(t.s) + ' - ' + md(add(t.s, t.days - 1)) : md(t.s) + ', 하루');
  const trip = (id, f) => {
    const R = load();
    save({ trips: R.trips.map((t) => (t.id === id ? { ...t, ...f(t) } : t)) });
  };
  const newTrip = (o) => {
    const R = load(),
      id = Date.now();
    save({
      trips: [{ id, t: '새 여행', s: '2027-02-06', days: 1, m: [R.me], it: [], me: [], ex: [], ...o }, ...R.trips],
      tid: id,
    });
    return id;
  };
  const toggle = (pid) => {
    const R = load(),
      has = R.lists.some((l) => l.ps.includes(pid));
    save({
      lists: R.lists.map((l, i) =>
        has ? { ...l, ps: l.ps.filter((x) => x !== pid) } : i ? l : { ...l, ps: [pid, ...l.ps] },
      ),
    });
    return !has;
  };
  const copy = (t) => {
    try {
      navigator.clipboard.writeText(t).catch(() => {});
    } catch (e) {}
  };
  const ad = (k, st, ks) => {
    const R = load(),
      o = { ...st };
    Object.keys(ks).forEach((x) => {
      o[x] = ks[x] === 'places' ? places() : R[ks[x]];
    });
    if ((k === 25 || k === 26) && R.ap) o.sel = R.ap;
    if (k === 27 && R.au) {
      o.q = o.term = R.au;
      o.sel = (o.list.find((x) => x.t === R.au) || {}).id;
    }
    if (o.list && k !== 27 && o.sel !== undefined && !o.list.some((x) => x.id === o.sel)) o.sel = (o.list[0] || {}).id;
    return o;
  };
  const j = (w, a, b) => {
    const k = w.charCodeAt(w.length - 1) - 44032;
    return w + (k >= 0 && k < 11172 && k % 28 ? a : b);
  };
  const near = 10,
    vote = (id) => {
      const R = load(),
        on = R.mine.includes(id);
      let up = false;
      save({
        mine: on ? R.mine.filter((i) => i !== id) : [...R.mine, id],
        a22: R.a22.map((y) => {
          if (y.id !== id) return y;
          const n = Math.max(0, y.n + (on ? -1 : 1));
          if (n >= near && !y.on) up = true;
          return { ...y, n, on: y.on || n >= near };
        }),
      });
      return on
        ? '투표를 거뒀어요.'
        : up
          ? '열 표가 모였어요. 이제 운영에서 확인해요.'
          : '투표했어요. 지도에 올라가면 알려 드릴게요.';
    };

  return {
    j,
    near,
    vote,
    load,
    save,
    reset,
    places,
    works,
    work,
    edit,
    undo,
    PILL,
    short,
    reg,
    view,
    wview,
    dt,
    add,
    md,
    wd,
    gap,
    span,
    trip,
    newTrip,
    toggle,
    copy,
    ad,
    TODAY,
    SL,
  };
}

export default createStore();
// 저장 화면에서만 작품 그림을 더 보여준다
export const savedStore = createStore({ covers: { ...COVERS, ...MORE_COVERS } });
// 운영 화면은 상태 색이 다르다
export const adminStore = createStore({
  pill: adminPill,
  seed: { ...SEED_BASE, rend: SEED_BASE.rend.map((x, i) => ({ ...x, c: ['#1b7049', '#5f6670'][i] })) },
});
