import { Component } from 'react';
import RT from '../../lib/store.js';

export default class SettleLogic extends Component {
  state = { a: '', b: '', w: '수영', on: false, cp: false };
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
    for (const [k, n, g] of [['ex', this.props.app ? 5 : 6, R.tid]]) {
      const P = this.page(k, o[k], n, g);
      out[k] = P.l;
      out['P' + k] = P;
    }
    return out;
  }
  vals0() {
    const R = RT.load(),
      s = this.state;
    const T = R.trips.find((x) => x.id === R.tid) || R.trips[0],
      nm = (m) => (m === '수영' ? R.me : m),
      W = (n) => Math.round(n).toLocaleString() + '원',
      sum = T.ex.reduce((a, x) => a + x[2], 0),
      n = T.m.length,
      bal = T.m.map((m) => [m, T.ex.filter((x) => x[1] === m).reduce((a, x) => a + x[2], 0) - sum / n]),
      TF = [];
    for (let i = 0; i < 40; i++) {
      const a = bal.reduce((x, y) => (y[1] < x[1] ? y : x)),
        b = bal.reduce((x, y) => (y[1] > x[1] ? y : x)),
        v = Math.min(-a[1], b[1]);
      if (v < 1) break;
      a[1] += v;
      b[1] -= v;
      TF.push([a[0], b[0], v]);
    }
    const who = T.m.includes(s.w) ? s.w : T.m[0],
      txt =
        T.t +
        ' 정산\n모두 ' +
        W(sum) +
        ', 한 사람 ' +
        W(sum / n) +
        '\n' +
        TF.map((x) => nm(x[0]) + ' → ' + nm(x[1]) + ' ' + W(x[2])).join('\n');
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      t: T.t,
      sum: W(sum),
      per: n + '명이 한 사람에 ' + W(sum / n) + '씩',
      exn: '지출 ' + T.ex.length + '건',
      ex: T.ex.map((x, i) => ({
        t: x[0],
        w: nm(x[1]) + ', ' + RT.md(x[3]),
        v: W(x[2]),
        del: () => {
          RT.trip(T.id, () => ({ ex: T.ex.filter((_, j) => j !== i) }));
          this.set({ msg: x[0] + ': 지출을 지웠어요.' });
        },
      })),
      none: !T.ex.length,
      tf: TF.map((x) => ({
        a: nm(x[0]),
        b: nm(x[1]),
        v: W(x[2]),
        bg: x[1] === '수영' || x[0] === '수영' ? '#dfe5d6' : '#e8ddd1',
      })),
      tfn: !TF.length,
      e1: s.a,
      e2: s.b,
      setA: (e) => this.setState({ a: e.target.value, err: '' }),
      setB: (e) => this.setState({ b: e.target.value.replace(/[^0-9]/g, ''), err: '' }),
      ws: T.m.map((m) => this.chip(nm(m), who === m, () => this.set({ w: m }))),
      add: () => {
        const a = s.a.trim(),
          v = +s.b;
        if (!a || !(v > 0)) return this.set({ err: '무엇에 얼마를 썼는지 적어 주세요.' });
        RT.trip(T.id, () => ({ ex: [...T.ex, [a, who, v, T.s]] }));
        this.set({ a: '', b: '', on: false, msg: a + ': 지출을 더했어요.' });
      },
      on: !!s.on,
      onGo: () => this.set({ on: !s.on }),
      cp: s.cp ? '복사했어요' : '정산 내용 복사',
      copy: () => {
        RT.copy(txt);
        this.set({ cp: true });
      },
    };
  }
}
