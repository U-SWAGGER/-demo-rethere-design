import { Component } from 'react';
import RT from '../../lib/store.js';

export default class MapViewLogic extends Component {
  state = { f: 'all', q: '', pin: 0, m: null, pk: false };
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
      bg: on ? '#241f1a' : '#f9f3eb',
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
        bg: p.on || (p.big && p.hot) ? '#241f1a' : p.col || '#f9f3eb',
        c: p.on || p.col || (p.big && p.hot) ? '#f9f3eb' : '#241f1a',
        bd: p.on || (p.big && p.hot) ? '#241f1a' : '#b7a696',
        zi: p.hot ? 4 : p.on ? 3 : 1,
        lab: p.lab || '',
        hot: !!p.hot,
        tf: p.hot || p.on ? 'scale(1.5)' : 'none',
        bt: p.hot ? 'scale(1.1)' : 'none',
        ent: p.ent,
        lev: this.lev,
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
  rows = (e) => {
    this._rows = e;
  };
  lev = () => this.setState({ hv: 0, hr: '' });
  hov(id, rg) {
    return () => this.setState({ hv: id, hr: rg || '' });
  }
  toRow(id) {
    setTimeout(() => {
      const r = this._rows && this._rows.querySelector('[data-pid="' + id + '"]');
      if (!r) return;
      let b = r.parentElement;
      while (b && !(/auto|scroll/.test(getComputedStyle(b).overflowY) && b.scrollHeight > b.clientHeight))
        b = b.parentElement;
      if (!b) return;
      let q = false;
      try {
        q = matchMedia('(prefers-reduced-motion: reduce)').matches;
      } catch (e) {}
      const k = b.clientHeight / (b.getBoundingClientRect().height || 1);
      b.scrollTo({
        top: Math.max(
          0,
          b.scrollTop + (r.getBoundingClientRect().top - b.getBoundingClientRect().top) * k - b.clientHeight * 0.3,
        ),
        behavior: q ? 'auto' : 'smooth',
      });
    }, 40);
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
    for (const [k, n, g] of [['list', 5, s.f + '|' + s.q + '|' + R.reg + '|' + R.mw]]) {
      const P = this.page(k, o[k], n, g);
      out[k] = P.l;
      out['P' + k] = P;
    }
    return out;
  }
  vals0() {
    const R = RT.load(),
      s = this.state;
    const all = RT.places(),
      w = R.mw && RT.work(R.mw),
      W = w ? all.filter((p) => p.w.some((x) => x[0] === w[0])) : all,
      q = s.q.trim();
    const F = { all: '전체', o: '방문 가능', w: '확인 중', x: '못 가는 곳' },
      is = (p, f) => {
        const k = RT.PILL(p.s)[3];
        return f === 'all' || (f === 'x' ? k === 'b' || k === 'g' : k === f);
      };
    const M = W.filter(
        (p) => is(p, s.f) && (!q || p.t.includes(q) || p.w.some((x) => ((RT.work(x[0]) || [])[1] || '').includes(q))),
      ),
      G = {};
    M.forEach((p) => {
      const k = RT.reg(p.a);
      (G[k] = G[k] || []).push(p);
    });
    const ks = Object.keys(G).sort((a, b) => G[b].length - G[a].length),
      reg = G[R.reg] ? R.reg : '',
      L = reg ? G[reg] : M,
      geo = L.filter((p) => p.la),
      m =
        s.m ||
        (reg || q
          ? this.fit(
              geo.map((p) => this.at(p)),
              14,
            )
          : { cx: 0.56, cy: 0.46, z: 1.2 }),
      go = (k) => this.put({ reg: k }, { m: null, pin: 0, pk: false });
    const mid = (l) => {
        const g = l.filter((p) => p.la).map((p) => this.at(p));
        return g.length
          ? [g.reduce((a, x) => a + x[0], 0) / g.length, g.reduce((a, x) => a + x[1], 0) / g.length]
          : [0.5, 0.5];
      },
      OFF = { 서울: [0.012, -0.012], 인천: [-0.05, 0.004], 경기: [0.03, 0.018], 대구: [0, 0.02] };
    const V = L.map((p) => ({
      ...RT.view(p),
      nt: p.m || RT.short(p.a),
      bg:
        s.pin === p.id
          ? '#e3d5c6'
          : s.hv === p.id || (!s.hv && s.hr && s.hr === RT.reg(p.a))
            ? 'rgba(190,170,150,.24)'
            : 'transparent',
      ent: this.hov(p.id, RT.reg(p.a)),
    }));
    return {
      rows: this.rows,
      lev: this.lev,
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      title: (reg || '전국') + ' ' + L.length + '곳',
      wOn: !!w,
      wt: w ? w[1] : '',
      wx: () => this.put({ mw: 0, reg: '' }, { m: null }),
      q: s.q,
      setQ: (e) => this.setState({ q: e.target.value, m: null, pin: 0 }),
      fs: Object.keys(F).map((k) =>
        this.chip(F[k] + ' ' + W.filter((p) => is(p, k)).length, s.f === k, () => this.set({ f: k, m: null })),
      ),
      pk: !!s.pk,
      pkGo: () => this.set({ pk: !s.pk }),
      pks: [['', '전국 ' + M.length], ...ks.map((k) => [k, k + ' ' + G[k].length])].map(([k, t]) =>
        this.chip(t, reg === k, () => go(k)),
      ),
      list: V,
      empty: !V.length,
      mp: this.mapv(
        m,
        reg || q || m.z > 4
          ? geo.map((p) => ({
              at: this.at(p),
              t: p.t,
              on: s.pin === p.id,
              lab: s.pin === p.id || s.hv === p.id ? p.t : '',
              hot: s.hv === p.id,
              ent: this.hov(p.id, RT.reg(p.a)),
              col: RT.PILL(p.s)[1],
              go: () => {
                this.turn('list', Math.floor(L.indexOf(p) / 5), s.f + '|' + s.q + '|' + R.reg + '|' + R.mw);
                this.set({ pin: p.id, m: { ...m, cx: this.at(p)[0], cy: this.at(p)[1] } });
                this.toRow(p.id);
              },
            }))
          : ks
              .filter((k) => G[k].some((p) => p.la))
              .map((k) => {
                const c = mid(G[k]),
                  o = OFF[k] || [0, 0];
                return {
                  at: [c[0] + o[0], c[1] + o[1]],
                  t: k + ' ' + G[k].length,
                  big: true,
                  hot: s.hr === k,
                  ent: this.hov(0, k),
                  go: () => go(k),
                };
              }),
      ),
      zin: () => this.set({ m: { ...m, z: Math.min(m.z * 1.6, 40) } }),
      zout: () => (m.z / 1.6 < 1.3 ? go('') : this.set({ m: { ...m, z: m.z / 1.6 } })),
      home: () => this.set({ m: null, pin: 0 }),
    };
  }
}
