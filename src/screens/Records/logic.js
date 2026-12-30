import { Component } from 'react';
import RT from '../../lib/store.js';

export default class RecordsLogic extends Component {
  state = { op: 0, map: false, m: null, pin: 0, seen: false };
  componentDidMount() {
    this._s = () => this.forceUpdate();
    try {
      window.addEventListener('storage', this._s);
    } catch (e) {}
    if (this.start) this.start();
  }
  componentWillUnmount() {
    try {
      window.removeEventListener('storage', this._s);
    } catch (e) {}
  }
  put(o, st) {
    RT.save(o);
    this.setState({ msg: '', err: '', ...st });
  }
  set(st) {
    this.setState({ msg: '', err: '', ...st });
  }
  chip(t, on, pick) {
    return {
      t,
      on,
      pick,
      bg: on ? '#241f1a' : 'transparent',
      c: on ? '#f9f3eb' : '#241f1a',
      bd: on ? '#241f1a' : '#d0c0b0',
    };
  }
  ck(on) {
    return { on: !!on, kb: on ? '#241f1a' : '#6a5c50', kg: on ? '#241f1a' : '#f9f3eb' };
  }
  nav(R) {
    const n = R.un ? 1 + (R.fask ? 1 : 0) + (R.inv ? 0 : 1) + R.news.filter((x) => !x.read).length : 0;
    return {
      on: !!R.login,
      off: !R.login,
      me: R.me,
      ini: (R.me || '?')[0],
      dot: n > 0,
      bl: n ? '알림, 새 소식 ' + n + '개' : '알림',
      bell: () => RT.save({ tab: 'A' }),
    };
  }
  stars(n) {
    return [1, 2, 3, 4, 5].map((i) => ({ f: i <= n ? '#241f1a' : 'none', s: i <= n ? '#241f1a' : '#d8cabb' }));
  }
  xy(la, lo) {
    const CF = [
        [492.448843, 460.5031593],
        [166.3455128, 1.8669697],
        [-0.7884659, -208.8473659],
        [-0.5218784, -1.8012371],
        [0.0348764, -0.9620005],
      ],
      a = lo - 128,
      b = la - 36.5,
      f = [1, a, b, a * b, b * b];
    const [x, y] = [0, 1].map((i) => f.reduce((s, q, k) => s + q * CF[k][i], 0));
    return [x / 800, y / 900];
  }
  fit(pts, mx) {
    if (!pts.length) return { cx: 0.56, cy: 0.46, z: 1.2 };
    const X = pts.map((p) => p[0]),
      Y = pts.map((p) => p[1]),
      a = Math.min(...X),
      b = Math.max(...X),
      c = Math.min(...Y),
      d = Math.max(...Y);
    return {
      f: 0.55 / Math.max(b - a, (d - c) * 1.1, 0.02) > 2.5,
      cx: (a + b) / 2,
      cy: (c + d) / 2,
      z: Math.max(1.2, Math.min(mx || 9, 0.55 / Math.max(b - a, (d - c) * 1.1, 0.02))),
    };
  }
  mapv(m, pins, line) {
    const pc = (v) => (v * 100).toFixed(3) + '%';
    const W = 'max(88.9cqh, ' + m.z + ' * min(100cqw, 88.9cqh))',
      H = W + ' * 1.125';
    return {
      w: W,
      tx: 'calc(50cqw - ' + m.cx + ' * ' + W + ')',
      ty: 'min(0px, max(100cqh - ' + H + ', 50cqh - ' + m.cy + ' * ' + H + '))',
      pins: pins.map((p) => ({
        x: pc(p.at[0]),
        y: pc(p.at[1]),
        t: p.t || '',
        l: p.l || p.t,
        go: p.go,
        big: !!p.big,
        num: !!p.num,
        dot: !p.big && !p.num,
        n: p.num || '',
        bg: p.on ? '#241f1a' : p.col || '#f9f3eb',
        c: p.on || p.col ? '#f9f3eb' : '#241f1a',
        bd: p.on ? '#241f1a' : '#b7a696',
        zi: p.on ? 3 : 1,
        lab: p.lab || '',
      })),
      line:
        line && line.length > 1
          ? 'M' + line.map((q) => (q[0] * 800).toFixed(1) + ' ' + (q[1] * 900).toFixed(1)).join('L')
          : 'M0 0',
    };
  }
  at(p) {
    return this.xy(+p.la, +p.lo);
  }

  turn(k, p, s) {
    this.setState((st) => ({ pg: { ...(st.pg || {}), [k]: { p, s } } }));
  }
  page(k, l, n, s) {
    s = String(s);
    const c = (this.state.pg || {})[k],
      last = Math.max(0, Math.ceil(l.length / n) - 1),
      p = c && c.s === s ? Math.min(c.p, last) : 0,
      from = Math.max(0, Math.min(p - 2, last - 4)),
      cut = l.slice(p * n, p * n + n);
    const go = (t) => {
      if (t === p || t < 0 || t > last) return;
      this.turn(k, t, s);
      setTimeout(() => {
        const e = document.querySelector('[data-pg="' + k + '"]');
        if (!e) return;
        let b = e.parentElement;
        while (b && !/auto|scroll/.test(getComputedStyle(b).overflowY)) b = b.parentElement;
        let f = e;
        for (let i = Math.min(n, l.length - t * n); i > 0 && f.previousElementSibling; i--)
          f = f.previousElementSibling;
        const top = f.getBoundingClientRect().top;
        if (b && b !== document.body && b !== document.documentElement) {
          const r = b.getBoundingClientRect(),
            z = b.clientHeight / (r.height || 1);
          if (top < r.top) b.scrollTop += (top - r.top) * z - 14;
        } else if (top < 0) window.scrollBy(0, top - 24);
      }, 40);
    };
    return {
      l: cut,
      on: last > 0,
      po: p ? 1 : 0.3,
      no: p < last ? 1 : 0.3,
      prev: () => go(p - 1),
      next: () => go(p + 1),
      ps: Array.from({ length: Math.min(5, last + 1) }, (_, i) => {
        const t = from + i,
          on = t === p;
        return {
          t: t + 1,
          cur: on ? 'page' : 'false',
          bg: on ? '#241f1a' : 'transparent',
          c: on ? '#f9f3eb' : '#241f1a',
          go: () => go(t),
        };
      }),
    };
  }
  renderVals() {
    const o = this.vals0(),
      R = RT.load(),
      s = this.state,
      out = { ...o };
    for (const [k, n, g] of [['list', 4, '']]) {
      const P = this.page(k, o[k], n, g);
      out[k] = P.l;
      out['P' + k] = P;
    }
    return out;
  }
  vals0() {
    const R = RT.load(),
      s = this.state;
    const ALL = RT.places(),
      rs = R.reviews.filter((r) => r.me).sort((a, b) => (a.day < b.day ? 1 : -1)),
      P = (id) => ALL.find((p) => p.id === id),
      on = R.trips.filter((t) => !t.del_ && !t.pend && RT.gap(RT.add(t.s, t.days - 1)) < 0);
    let wait = null;
    on.forEach((t) =>
      t.it.forEach((x) => {
        const p = x.p && P(x.p);
        if (!wait && p && RT.PILL(p.s)[3] !== 'g' && !rs.some((r) => r.p === x.p))
          wait = { p, d: RT.md(RT.add(t.s, x.d - 1)) };
      }),
    );
    const pts = [...new Map(rs.map((r) => [r.p, P(r.p)])).values()].filter((p) => p && p.la),
      m = s.m || { cx: 0.56, cy: 0.44, z: 1.25 };
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      msg: s.msg || (s.seen ? '' : R.done || ''),
      sum: '지금까지 다녀온 촬영지 ' + new Set(rs.map((r) => r.p)).size + '곳',
      none: !rs.length,
      wOn: !!wait,
      wt: wait
        ? wait.p.t +
          (/[가-힣]$/.test(wait.p.t) && (wait.p.t.charCodeAt(wait.p.t.length - 1) - 44032) % 28 ? '은' : '는') +
          ' 어땠나요?'
        : '',
      wd: wait ? wait.d + ' 일정에 있던 곳이에요' : '',
      wgo: () => RT.save({ pid: wait.p.id, rid: 0 }),
      write: () => RT.save({ rid: 0 }),
      list: rs.map((r) => {
        const v = RT.view(P(r.p));
        return {
          ...v,
          day: RT.dt(r.day).getFullYear() + '년 ' + RT.md(r.day),
          star: r.star,
          stars: this.stars(r.star),
          look: r.look,
          txt: r.txt,
          on: s.op === r.id,
          more: () => this.set({ op: s.op === r.id ? 0 : r.id, seen: true }),
          edit: () => RT.save({ rid: r.id, pid: r.p }),
          del: () =>
            this.put(
              { reviews: R.reviews.filter((x) => x.id !== r.id), done: '' },
              { op: 0, seen: true, msg: v.t + ' 리뷰를 지웠어요.' },
            ),
        };
      }),
      trs: on.filter((t) => rs.some((r) => r.tr === t.id)).map((t) => ({ t: t.t, open: () => RT.save({ tid: t.id }) })),
      map: !!s.map,
      mapGo: () => this.set({ map: !s.map, seen: true }),
      mapL: s.map ? '목록으로 보기' : '지도로 보기',
      lst: !s.map,
      mp: this.mapv(
        m,
        pts.map((p) => ({
          at: this.at(p),
          t: p.t,
          on: s.pin === p.id,
          col: '#241f1a',
          lab: s.pin === p.id ? p.t : '',
          go: () => this.set({ pin: p.id, seen: true }),
        })),
      ),
      zin: () => this.set({ m: { ...m, z: Math.min(m.z * 1.6, 30) } }),
      zout: () => this.set({ m: { ...m, z: Math.max(1.2, m.z / 1.6) } }),
      home: () => this.set({ m: null }),
    };
  }
}
