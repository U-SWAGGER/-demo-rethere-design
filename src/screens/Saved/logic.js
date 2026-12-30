import { Component } from 'react';
import { savedStore as RT } from '../../lib/store.js';

export default class SavedLogic extends Component {
  state = { nw: false, nm: '', add: false };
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
  app = !!this.props.app;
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
    for (const [k, n, g] of [['sw', this.props.app ? 4 : 6, '']]) {
      const P = this.page(k, o[k], n, g);
      out[k] = P.l;
      out['P' + k] = P;
    }
    return out;
  }
  vals0() {
    const R = RT.load(),
      s = this.state;
    const L = R.lists,
      l = L.find((x) => x.id === R.lid) || L[0],
      ALL = RT.places(),
      ps = l.ps.map((id) => ALL.find((p) => p.id === id)).filter(Boolean),
      IDX = [300, 210, 250, 190, 200, 240, 200, 260],
      sz = L[0].ps.length;
    const V = ps.map((p, i) => ({
      ...RT.view(p),
      hh: (this.app ? 150 + ((i * 37) % 60) : IDX[i % 8]) + 'px',
      un: () => {
        this.put(
          { lists: L.map((x) => (x.id === l.id || l === L[0] ? { ...x, ps: x.ps.filter((q) => q !== p.id) } : x)) },
          { msg: p.t + (l === L[0] ? ': 저장을 풀었어요.' : ': 이 목록에서 뺐어요.') },
        );
      },
    }));
    const n = this.app ? 2 : 4;
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      sum: '모두 ' + sz + '곳, 목록 ' + L.length + '개',
      ls: L.map((x, i) => {
        const on = x.id === l.id,
          im = x.ps
            .map((id) => ALL.find((p) => p.id === id))
            .filter(Boolean)
            .map((p) => RT.view(p).img)
            .filter(Boolean)
            .slice(0, 4);
        return {
          ...this.chip(x.n + ' ' + x.ps.length, on, () => this.put({ lid: x.id }, { add: false })),
          n: x.n,
          c2: x.ps.length + '곳' + (i ? '' : ', 기본 목록'),
          bd: on ? '#241f1a' : '#d8cabb',
          bd2: on ? '#241f1a' : '#d0c0b0',
          im: [0, 1, 2, 3].map((k) => ({ img: im[k] || '' })),
        };
      }),
      cols: Array.from({ length: n }, (_, k) => ({
        it: this.page('pl', V, this.props.app ? 6 : 8, l.id).l.filter((_, i) => i % n === k),
      })),
      sw: (RT.load().wsv || [])
        .map((t) => RT.works().find((x) => x[1] === t))
        .filter(Boolean)
        .map((x) => {
          const v = RT.wview(x);
          return {
            t: v.t,
            s: v.s,
            img: v.img,
            no: !v.img,
            open: v.open,
            un: () => this.put({ wsv: (RT.load().wsv || []).filter((t) => t !== x[1]) }),
          };
        }),
      swo: (RT.load().wsv || []).length > 0,
      Ppl: this.page('pl', V, this.props.app ? 6 : 8, l.id),
      empty: !V.length,
      own: l !== L[0],
      del: () =>
        this.put(
          { lists: L.filter((x) => x.id !== l.id), lid: L[0].id },
          { msg: '‘' + l.n + '’ 목록을 지웠어요. 저장한 곳은 그대로 있어요.' },
        ),
      nw: !!s.nw,
      nwGo: () => this.set({ nw: !s.nw, nm: '' }),
      nm: s.nm,
      setNm: (e) => this.setState({ nm: e.target.value, err: '' }),
      mk: () => {
        const t = s.nm.trim();
        if (!t) return this.set({ err: '목록 이름을 적어 주세요.' });
        if (L.some((x) => x.n === t)) return this.set({ err: '같은 이름의 목록이 있어요.' });
        const id = Date.now();
        this.put(
          { lists: [...L, { id, n: t, ps: [] }], lid: id },
          { nw: false, nm: '', msg: '‘' + t + '’ 목록을 만들었어요. 저장한 곳을 넣어 주세요.' },
        );
      },
      adOn: l !== L[0] && L[0].ps.some((x) => !l.ps.includes(x)),
      add: !!s.add,
      adGo: () => this.set({ add: !s.add }),
      ads: L[0].ps
        .filter((x) => !l.ps.includes(x))
        .map((id) => ALL.find((p) => p.id === id))
        .filter(Boolean)
        .map((p) =>
          this.chip(p.t, false, () =>
            this.put({ lists: L.map((x) => (x.id === l.id ? { ...x, ps: [...x.ps, p.id] } : x)) }, { add: true }),
          ),
        ),
    };
  }
}
