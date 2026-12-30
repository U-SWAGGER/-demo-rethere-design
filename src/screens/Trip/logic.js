import { Component } from 'react';
import { LEG } from '../../lib/legs.js';
import RT from '../../lib/store.js';

export default class TripLogic extends Component {
  state = {
    d: 1,
    ad: 0,
    q: '',
    nm: '',
    tm: '10:00',
    mm: '',
    mo: false,
    ed: false,
    en: '',
    es: '',
    ed2: '1',
    m: null,
    pin: 0,
  };
  componentDidMount() {
    this._s = () => this.forceUpdate();
    try {
      window.addEventListener('storage', this._s);
    } catch (e) {}
    if (this.start) this.start();
  }
  componentWillUnmount() {
    cancelAnimationFrame(this._a);
    this._k = '';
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
      ...this.road(line || []),
    };
  }
  at(p) {
    return this.xy(+p.la, +p.lo);
  }
  road(legs) {
    const S = [],
      at = [];
    legs.forEach((g, i) => {
      const Q = g.path.map(([la, lo]) => {
        const q = this.xy(la, lo);
        return [q[0] * 800, q[1] * 900];
      });
      Q.forEach((q, j) => {
        const z = S[S.length - 1];
        if (!z) {
          S.push([q[0], q[1], 0, false]);
          at.push(0);
        } else if (j) S.push([q[0], q[1], z[2] + Math.hypot(q[0] - z[0], q[1] - z[1]), g.est]);
      });
      at.push(S.length - 1);
    });
    const e = S[S.length - 1] || [0, 0],
      line = S.length > 1 ? this.path(S) : 'M0 0',
      all = S.length > 1 ? this.path(S.map((q) => [q[0], q[1]])) : 'M0 0';
    this._r = { S, at, line, end: [(e[0] / 8).toFixed(3) + '%', (e[1] / 9).toFixed(3) + '%'] };
    return { line: all, has: S.length > 1, sx: this._r.end[0], sy: this._r.end[1] };
  }
  path(S) {
    return S.map((q, i) => (i && !q[3] ? 'L' : 'M') + q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('');
  }
  roadP = (e) => {
    this._p = e;
  };
  roadS = (e) => {
    this._st = e;
  };
  start() {
    this.drive();
  }
  componentDidUpdate() {
    this.drive();
  }
  drive() {
    const r = this._r,
      p = this._p;
    if (!r || !p || r.line === this._k) return;
    this._k = r.line;
    cancelAnimationFrame(this._a);
    const set = (d, x, y) => {
        p.setAttribute('d', d);
        if (this._st) {
          this._st.style.left = x;
          this._st.style.top = y;
        }
      },
      done = () => set(r.line, ...r.end);
    let q = false;
    try {
      q = matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {}
    if (q || r.S.length < 2) return done();
    const L = r.S[r.S.length - 1][2],
      T = Math.min(2800, 700 + 520 * (r.at.length - 1)),
      pins = [...p.closest('.mapmove').querySelectorAll('[data-stop]')],
      hit = (i) => {
        const b = pins[i];
        if (b && b.animate)
          b.animate(
            [{ transform: 'scale(.7)' }, { transform: 'scale(1.3)', offset: 0.45 }, { transform: 'scale(1)' }],
            { duration: 420, easing: 'ease-out' },
          );
      };
    let t0 = 0,
      n = 0;
    const step = (now) => {
      if (!p.isConnected || this._k !== r.line) return;
      if (!t0) t0 = now;
      const k = Math.min(1, (now - t0) / T),
        f = (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2) * L;
      let i = 1;
      while (i < r.S.length - 1 && r.S[i][2] < f) i++;
      const a = r.S[i - 1],
        b = r.S[i],
        u = Math.max(0, Math.min(1, (f - a[2]) / (b[2] - a[2] || 1))),
        x = a[0] + (b[0] - a[0]) * u,
        y = a[1] + (b[1] - a[1]) * u;
      set(this.path([...r.S.slice(0, i), [x, y, 0, b[3]]]), (x / 8).toFixed(3) + '%', (y / 9).toFixed(3) + '%');
      while (n < r.at.length && r.S[r.at[n]][2] <= f + 0.01) hit(n++);
      if (k < 1) this._a = requestAnimationFrame(step);
      else done();
    };
    this._a = requestAnimationFrame(step);
  }
  app = !!this.props.app;
  renderVals() {
    const R = RT.load(),
      s = this.state;
    const T = R.trips.find((x) => x.id === R.tid) || R.trips[0],
      ALL = RT.places(),
      P = (id) => ALL.find((p) => p.id === id),
      days = Array.from({ length: T.days }, (_, i) => i + 1),
      up = (f) => RT.trip(T.id, f),
      D = Math.min(s.d, T.days);
    const IC = { f: 'f', b: 'b' },
      nm = (m) => (m === '수영' ? R.me : m);
    let k = 0;
    const num = new Map();
    T.it
      .slice()
      .sort((a, b) => a.d - b.d)
      .forEach((x) => {
        if (x.p) num.set(x, ++k);
      });
    const V = (x, l, i) => {
      const p = x.p && P(x.p),
        v = p ? RT.view(p) : null,
        day = RT.add(T.s, x.d - 1),
        off = p && p.cd && p.cd.includes(RT.wd(day)) && !p.cd.includes('째'),
        full = T.it.indexOf(x),
        mv = (n) => () => {
          const it = [...T.it],
            j = T.it.indexOf(l[i + n]);
          [it[full], it[j]] = [it[j], it[full]];
          const a = it[full].tm;
          it[full] = { ...it[full], tm: it[j].tm };
          it[j] = { ...it[j], tm: a };
          up(() => ({ it }));
          this.set({});
        };
      return {
        toPf: () => RT.save({ pfs: 0 }),
        tm: x.tm || '--:--',
        setTm: (e) => {
          up(() => ({ it: T.it.map((y) => (y === x ? { ...y, tm: e.target.value } : y)) }));
          this.set({});
        },
        t: v ? v.t : x.n,
        b: off ? '이날은 쉬어요. 다른 날로 옮겨 주세요.' : x.x || (v ? [v.wk, v.sc].filter(Boolean).join(', ') : ''),
        bc: off ? '#9a3b24' : '#51463d',
        img: v ? v.img : '',
        no: v && !v.img,
        food: !v && x.i === 'f',
        bed: !v && x.i === 'b',
        oth: !v && !x.i,
        pl: !!v,
        npl: !v,
        v: v || {},
        num: num.get(x) || '',
        open: v ? v.open : () => {},
        up: mv(-1),
        dn: mv(1),
        upOff: i === 0 ? 0.3 : 1,
        dnOff: i === l.length - 1 ? 0.3 : 1,
        first: i === 0,
        last: i === l.length - 1,
        del: () => {
          up(() => ({ it: T.it.filter((y) => y !== x) }));
          this.set({ msg: (v ? v.t : x.n) + ': 일정에서 뺐어요.' });
        },
      };
    };
    const day = (d) => {
      const l = T.it.filter((x) => x.d === d);
      return {
        t: d + '일차, ' + RT.md(RT.add(T.s, d - 1)) + ' ' + RT.wd(RT.add(T.s, d - 1)),
        it: l.map((x, i) => V(x, l, i)),
        none: !l.length,
        add: () => this.set({ ad: s.ad === d ? 0 : d, q: '', nm: '' }),
        on: s.ad === d,
      };
    };
    const put = (o, d, t) => {
        up(() => ({ it: [...T.it, { d, tm: s.tm, p: 0, n: '', x: '', i: '', ...o }] }));
        this.set({ ad: 0, d, q: '', nm: '', msg: d + '일차에 ' + t + '을(를) 넣었어요.' });
      },
      q = s.q.trim(),
      fav = R.lists[0].ps;
    const pool = ALL.filter((p) => (q ? p.t.includes(q) : fav.includes(p.id)))
        .filter((p) => !T.it.some((x) => x.p === p.id))
        .slice(0, 8),
      show = T.it.filter((x) => x.p && (!this.app || x.d === D)),
      geo = show
        .slice()
        .sort((a, b) => a.d - b.d)
        .map((x) => [x, P(x.p)])
        .filter((x) => x[1] && x[1].la),
      m =
        s.m ||
        this.fit(
          geo.map((x) => this.at(x[1])),
          12,
        );
    return {
      roadP: this.roadP,
      roadS: this.roadS,
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      t: T.t,
      d: RT.span(T),
      by: T.by || '',
      mn: '일행 ' + T.m.length + '명',
      ms: T.m.map((x) => ({ a: nm(x)[0], t: nm(x) })),
      days: this.app ? [day(D)] : days.map(day),
      dt: days.map((d) =>
        this.chip(d + '일차, ' + RT.dt(RT.add(T.s, d - 1)).getDate() + '일', d === D, () => this.set({ d, m: null })),
      ),
      addD: () => this.set({ ad: s.ad ? 0 : D, q: '', nm: '' }),
      q: s.q,
      setQ: (e) => this.setState({ q: e.target.value }),
      nm: s.nm,
      setNm: (e) => this.setState({ nm: e.target.value, err: '' }),
      tm: s.tm,
      setTm: (e) => this.setState({ tm: e.target.value }),
      ad: !!s.ad,
      pool: pool.map((p) => ({ ...RT.view(p), go: () => put({ p: p.id }, s.ad, p.t) })),
      pnone: !pool.length,
      own: () => {
        const n = s.nm.trim();
        if (!n) return this.set({ err: '무엇을 할지 적어 주세요.' });
        put({ n }, s.ad, n);
      },
      adX: () => this.set({ ad: 0 }),
      memo: T.me.map((x, i) => ({
        ...this.ck(x[2]),
        t: x[0],
        w: nm(x[1]),
        c: x[2] ? '#51463d' : '#241f1a',
        go: () => {
          up(() => ({ me: T.me.map((y, j) => (j === i ? [y[0], y[1], y[2] ? 0 : 1] : y)) }));
          this.set({});
        },
      })),
      mmN: '메모 ' + T.me.length,
      mm: s.mm,
      setMm: (e) => this.setState({ mm: e.target.value }),
      mmAdd: (e) => {
        e.preventDefault();
        const x = s.mm.trim();
        if (!x) return;
        up(() => ({ me: [...T.me, [x, '수영', 0]] }));
        this.set({ mm: '' });
      },
      mmOn: !!s.mo,
      mmGo: () => this.set({ mo: !s.mo }),
      ed: !!s.ed,
      edGo: () => this.set({ ed: !s.ed, en: T.t, es: T.s, ed2: String(T.days) }),
      en: s.en,
      es: s.es,
      ed2: s.ed2,
      setEn: (e) => this.setState({ en: e.target.value }),
      setEs: (e) => this.setState({ es: e.target.value }),
      setEd: (e) => this.setState({ ed2: e.target.value }),
      edOk: () => {
        const n = s.en.trim(),
          dd = Math.round(+s.ed2);
        if (!n || !s.es || !(dd >= 1 && dd <= 31))
          return this.set({ err: '이름, 날짜, 며칠인지(1~31)를 확인해 주세요.' });
        up(() => ({ t: n, s: s.es, days: dd, it: T.it.map((x) => (x.d > dd ? { ...x, d: dd } : x)) }));
        this.set({ ed: false, msg: '여행을 고쳤어요.' });
      },
      exT: T.ex.length ? T.ex.reduce((a, x) => a + x[2], 0).toLocaleString() + '원' : '',
      mp: this.mapv(
        m,
        geo.map(([x, p]) => ({
          at: this.at(p),
          num: num.get(x),
          t: p.t,
          lab: s.pin === p.id || geo.length < 7 ? p.t : '',
          go: () => this.set({ pin: p.id }),
        })),
        geo.slice(1).map((x, i) => LEG(geo[i][1], x[1])),
      ),
      zin: () => this.set({ m: { ...m, z: Math.min(m.z * 1.6, 40) } }),
      zout: () => this.set({ m: { ...m, z: Math.max(1.2, m.z / 1.6) } }),
      home: () => this.set({ m: null }),
    };
  }
}
