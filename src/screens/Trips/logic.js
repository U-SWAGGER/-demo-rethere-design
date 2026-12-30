import { Component } from 'react';
import RT from '../../lib/store.js';

export default class TripsLogic extends Component {
  state = { t: '', a: '2027-02-06', b: '2027-02-07', nw: false, bin: false };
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
    for (const [k, n, g] of [['list', 5, '']]) {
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
      on = R.trips.filter((t) => !t.del_ && !t.pend),
      up = on.filter((t) => RT.gap(RT.add(t.s, t.days - 1)) >= 0).sort((a, b) => (a.s < b.s ? -1 : 1)),
      old = on.filter((t) => !up.includes(t)).sort((a, b) => (a.s < b.s ? 1 : -1)),
      H = up[0],
      g = H ? RT.gap(H.s) : 0;
    const n = (t) => t.it.filter((x) => x.p).length,
      V = (t) => {
        const p = t.it
            .map((x) => ALL.find((q) => q.id === x.p))
            .filter(Boolean)
            .map(RT.view),
          i = p.find((x) => x.img),
          past = old.includes(t);
        return {
          t: t.t,
          d: RT.span(t),
          n: past ? '다녀온 곳 ' + n(t) + '곳, 기록 보기' : '촬영지 ' + n(t) + '곳',
          img: i ? i.img : '',
          no: !i,
          sh: t.by && t.m[0] !== '수영' ? '함께 가는 여행' : '',
          plan: !past,
          past,
          open: () => RT.save({ tid: t.id }),
          del: () =>
            this.put(
              { trips: R.trips.map((x) => (x.id === t.id ? { ...x, del_: 1 } : x)) },
              { msg: '‘' + t.t + '’ 여행을 지웠어요. 아래에서 되살릴 수 있어요.' },
            ),
        };
      };
    const h = H ? V(H) : {},
      bad = () => {
        const t = s.t.trim(),
          d = Math.round((RT.dt(s.b) - RT.dt(s.a)) / 864e5) + 1;
        return !t
          ? '여행 이름을 적어 주세요.'
          : !s.a || !s.b || !(d >= 1)
            ? '끝나는 날을 시작하는 날 뒤로 골라 주세요.'
            : d > 31
              ? '여행은 31일까지 만들 수 있어요.'
              : '';
      };
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      hOn: !!H,
      h,
      hg: g > 0 ? '다음 여행까지 ' + g + '일' : '지금 여행 중이에요',
      hd: H
        ? (H.days > 1
            ? RT.md(H.s) +
              ' ' +
              RT.wd(H.s) +
              ' - ' +
              RT.md(RT.add(H.s, H.days - 1)) +
              ' ' +
              RT.wd(RT.add(H.s, H.days - 1))
            : RT.md(H.s) + ' ' + RT.wd(H.s)) +
          ', 촬영지 ' +
          n(H) +
          '곳'
        : '',
      list: [...up.slice(1), ...old].map(V),
      none: !on.length,
      t: s.t,
      a: s.a,
      b: s.b,
      setT: (e) => this.setState({ t: e.target.value, err: '' }),
      setA: (e) => this.setState({ a: e.target.value, b: s.b < e.target.value ? e.target.value : s.b, err: '' }),
      setB: (e) => this.setState({ b: e.target.value, err: '' }),
      make: (e) => {
        const x = bad();
        if (x) {
          e.preventDefault();
          return this.set({ err: x });
        }
        RT.newTrip({ t: s.t.trim(), s: s.a, days: Math.round((RT.dt(s.b) - RT.dt(s.a)) / 864e5) + 1 });
      },
      nw: !!s.nw,
      nwGo: () => this.set({ nw: !s.nw }),
      tr: R.trips
        .filter((t) => t.del_)
        .map((t) => ({
          t: t.t,
          d: RT.span(t),
          back: () =>
            this.put(
              { trips: R.trips.map((x) => (x.id === t.id ? { ...x, del_: 0 } : x)) },
              { msg: '‘' + t.t + '’ 여행을 되살렸어요.' },
            ),
        })),
      trOn: R.trips.some((t) => t.del_),
      trT: '지운 여행 ' + R.trips.filter((t) => t.del_).length + '개, 30일 안에 되살릴 수 있어요',
      bin: !!s.bin,
      binGo: () => this.set({ bin: !s.bin }),
    };
  }
}
