import { Component } from 'react';
import RT from '../../lib/store.js';

export default class WorkAppLogic extends Component {
  state = { f: 'all', pin: 0, m: null };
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
    for (const [k, n, g] of [['list', 4, R.wid + '|' + s.f]]) {
      const P = this.page(k, o[k], n, g);
      out[k] = P.l;
      out['P' + k] = P;
    }
    return out;
  }
  vals0() {
    const R = RT.load(),
      s = this.state;
    const w = RT.work(R.wid) || RT.work(1),
      v = RT.wview(w),
      all = RT.places().filter((p) => p.w.some((x) => x[0] === w[0])),
      V = (p) => {
        const o = RT.view(p),
          x = p.sc.find((y) => y[0] === w[0]);
        return { ...o, sc: x ? x[1] : '', bg: '#f7eee5', bd: s.pin === p.id ? '#4a3c34' : 'rgba(183,166,150,.3)' };
      };
    const F = { all: '전체', o: '방문 가능', w: '확인 중', x: '못 가는 곳' },
      is = (p, f) => {
        const k = RT.PILL(p.s)[3];
        return f === 'all' || (f === 'x' ? k === 'b' || k === 'g' : k === f);
      },
      L = all
        .filter((p) => is(p, s.f))
        .sort(
          (a, b) =>
            (b.id === s.pin) - (a.id === s.pin) || !!RT.view(b).img - !!RT.view(a).img || !!b.sc.length - !!a.sc.length,
        );
    const geo = L.filter((p) => p.la),
      base = this.fit(
        geo.map((p) => this.at(p)),
        6,
      ),
      m = s.m || base;
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      w: v,
      wt: v.t,
      ws: v.s,
      img: v.img,
      n: '촬영지 ' + all.length + '곳',
      empty: !L.length,
      list: L.map(V),
      fs: Object.keys(F).map((k) =>
        this.chip(F[k] + ' ' + all.filter((p) => is(p, k)).length, s.f === k, () =>
          this.set({ f: k, m: null, pin: 0 }),
        ),
      ),
      mp: this.mapv(
        m,
        geo.map((p) => ({
          at: this.at(p),
          t: p.t,
          on: s.pin === p.id,
          lab: s.pin === p.id ? p.t : '',
          col: RT.PILL(p.s)[1],
          go: () => this.set({ pin: p.id, m: { ...m, cx: this.at(p)[0], cy: this.at(p)[1], z: Math.max(m.z, 3) } }),
        })),
      ),
      zin: () => this.set({ m: { ...m, z: Math.min(m.z * 1.6, 24) } }),
      zout: () => this.set({ m: { ...m, z: Math.max(m.z / 1.6, 1.2) } }),
      home: () => this.set({ m: null, pin: 0 }),
      toMap: () => RT.save({ mw: w[0], reg: '' }),
      make: () => {
        const ps = L.filter((p) => !['b', 'g'].includes(RT.PILL(p.s)[3])).slice(0, 3);
        RT.newTrip({
          t: (w[1] + ' 따라가기').slice(0, 20),
          it: ps.map((p, i) => ({ d: 1, tm: ['10:00', '13:00', '16:00'][i], p: p.id, n: '', x: '', i: '' })),
        });
      },
      share: () => {
        RT.copy(w[1] + ' 촬영지 ' + all.length + '곳, Re:There');
        this.set({ msg: '링크를 복사했어요.' });
      },
    };
  }
}
