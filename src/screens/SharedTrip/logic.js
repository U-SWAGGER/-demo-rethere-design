import { Component } from 'react';
import { LEG } from '../../lib/legs.js';
import RT from '../../lib/store.js';

export default class SharedTripLogic extends Component {
  state = { day: '2027-02-20' };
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

  renderVals() {
    const R = RT.load(),
      s = this.state;
    const T = R.trips.find((x) => x.id === R.tid) || R.trips[0],
      ALL = RT.places(),
      P = (id) => ALL.find((p) => p.id === id);
    let k = 0;
    const N = new Map();
    T.it
      .slice()
      .sort((a, b) => a.d - b.d)
      .forEach((x) => {
        if (x.p) N.set(x, ++k);
      });
    const D = Math.min(s.dn || 1, T.days),
      IT = T.it.filter((x) => x.d === D && x.i !== 'b');
    const geo = T.it.filter((x) => x.p && P(x.p) && P(x.p).la).sort((a, b) => a.d - b.d),
      out = T.it.filter((x) => x.p && ['b', 'g'].includes(RT.PILL((P(x.p) || {}).s)[3]));
    return {
      roadP: this.roadP,
      roadS: this.roadS,
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      t: T.t,
      d: RT.span(T) + '. 숙소와 일행은 보이지 않아요.',
      tabs: Array.from({ length: T.days }, (_, i) =>
        this.chip(i + 1 + '일차', D === i + 1, () => this.set({ dn: i + 1 })),
      ),
      none: !IT.length,
      items: IT.map((x) => {
        const v = x.p ? RT.view(P(x.p)) : null;
        return { tm: x.tm || '--:--', t: v ? v.t : x.n, b: v ? v.wk : x.x, n: N.get(x) || '' };
      }),
      day: s.day,
      setDay: (e) => this.set({ day: e.target.value }),
      outT: out.length
        ? '이제 갈 수 없는 ' + out.length + '곳은 빼고 가져와요.'
        : '촬영지만 가져와요. 순서와 며칠째인지는 그대로예요.',
      take: (e) => {
        if (!s.day) {
          e.preventDefault();
          return this.set({ err: '출발하는 날을 골라 주세요.' });
        }
        RT.newTrip({
          t: T.t,
          s: s.day,
          days: T.days,
          it: T.it.filter((x) => x.p && !out.includes(x)).map((x) => ({ ...x })),
        });
      },
      mp: this.mapv(
        this.fit(
          geo.map((x) => this.at(P(x.p))),
          12,
        ),
        geo.map((x) => ({ at: this.at(P(x.p)), num: N.get(x), t: P(x.p).t, lab: P(x.p).t, go: () => {} })),
        geo.slice(1).map((x, i) => LEG(P(geo[i].p), P(x.p))),
      ),
    };
  }
}
