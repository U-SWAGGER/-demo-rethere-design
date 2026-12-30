import { Component } from 'react';
import * as img from '../../data/images.js';
import RT from '../../lib/store.js';

export default class PostcardFrontLogic extends Component {
  state = {};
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
  road(l) {
    const P = l.map((q) => [q[0] * 800, q[1] * 900]),
      S = P.length ? [[...P[0], 0]] : [],
      at = [0];
    for (let i = 1; i < P.length; i++) {
      const [a, b] = [P[i - 1], P[i]],
        dx = b[0] - a[0],
        dy = b[1] - a[1],
        g = -1,
        cx = (a[0] + b[0]) / 2 - dy * 0.2 * g,
        cy = (a[1] + b[1]) / 2 + dx * 0.2 * g;
      for (let j = 1; j <= 26; j++) {
        const t = j / 26,
          u = 1 - t,
          x = u * u * a[0] + 2 * u * t * cx + t * t * b[0],
          y = u * u * a[1] + 2 * u * t * cy + t * t * b[1],
          z = S[S.length - 1];
        S.push([x, y, z[2] + Math.hypot(x - z[0], y - z[1])]);
      }
      at.push(S.length - 1);
    }
    const e = S[S.length - 1] || [0, 0],
      line = S.length > 1 ? this.path(S) : 'M0 0';
    this._r = { S, at, line, end: [(e[0] / 8).toFixed(3) + '%', (e[1] / 9).toFixed(3) + '%'] };
    return { line, has: S.length > 1, sx: this._r.end[0], sy: this._r.end[1] };
  }
  path(S) {
    return 'M' + S.map((q) => q[0].toFixed(2) + ' ' + q[1].toFixed(2)).join('L');
  }
  pv(R) {
    const T = R.trips.find((x) => x.id === R.tid && x.it.length) || R.trips.find((x) => x.it.length),
      ALL = RT.places(),
      P = (id) => ALL.find((p) => p.id === id),
      nm = (m) => (m === '수영' ? R.me : m),
      it = T.it.slice().sort((a, b) => a.d - b.d || (a.tm < b.tm ? -1 : 1));
    const pl = it.filter((x) => x.p && P(x.p)).map((x) => P(x.p)),
      cnt = {};
    pl.forEach((p) =>
      p.w.forEach((w) => {
        cnt[w[0]] = (cnt[w[0]] || 0) + (w[1] ? 2 : 1);
      }),
    );
    const ws = Object.keys(cnt)
        .sort((a, b) => cnt[b] - cnt[a])
        .map((k) => RT.wview(RT.work(+k))),
      wi = ws.find((w) => w.img),
      sc = (p) => {
        const x = p.sc[0];
        return x ? x[1] : RT.view(p).wk;
      },
      V = (p, i) => {
        const v = RT.view(p);
        return { k: i + 1, t: p.t, s: sc(p), ad: v.ad || RT.short(p.a), img: v.img || '', no: !v.img };
      };
    const geo = pl
        .slice(0, 5)
        .filter((p) => p.la)
        .map((p) => this.at(p)),
      m = this.fit(geo, 26),
      dn = Math.min(T.days, 4),
      cap = dn > 2 ? 2 : 5;
    const days = Array.from({ length: dn }, (_, i) => {
      const l = it.filter((x) => x.d === i + 1),
        D = RT.add(T.s, i);
      return {
        t: i + 1 + '일차',
        d: RT.md(D) + ' ' + RT.wd(D),
        l: l.slice(0, cap).map((x) => {
          const p = x.p && P(x.p);
          return {
            tm: x.tm || '',
            t: p ? p.t : x.n,
            s: p
              ? sc(p) + (p.pk && p.pk.length ? (sc(p) ? ', ' : '') + '주차장 약 ' + p.pk[0][1] + 'm' : '')
              : x.x || '',
          };
        }),
        more: l.length > cap ? '외 ' + (l.length - cap) + '곳은 앱에서 볼 수 있어요' : '',
      };
    });
    const me = T.me.slice(0, 5).map((x) => ({ t: x[0], w: nm(x[1]) }));
    while (me.length < 5) me.push({ t: '', w: '' });
    const C = {
        ph: 0,
        a: '그때, 그 장소를\n다시 한 번.',
        m: '여행의 순간이,\n다시 떠오르길 바라며.\n:)',
        to: '',
        ...(R.pc || {}),
      },
      q = C.ph && P(C.ph),
      qv = q && RT.view(q);
    return {
      T,
      pl,
      mp: this.mapv(m, [], geo),
      pf: {
        t: T.t,
        d: RT.span(T) + (T.m.length > 1 ? ', ' + T.m.length + '명' : ''),
        n: pl.length,
        w: ws.length ? (wi || ws[0]).t : '',
        img: wi ? wi.img : pl.map((p) => RT.view(p).img).find(Boolean) || img.towerDusk,
        l: pl.slice(0, 5).map(V),
        pins: geo.map((g, i) => ({
          x: (g[0] * 100).toFixed(3) + '%',
          y: (g[1] * 100).toFixed(3) + '%',
          n: i + 1,
          z: 10 - i,
        })),
        days,
        gc: dn > 1 ? '1fr 1fr' : '1fr',
        me,
      },
      pc: {
        a: C.a,
        m: C.m,
        to: C.to,
        ph: C.ph,
        img: (qv && qv.img) || img.towerDusk,
        alt: qv && qv.img ? q.t : '해 질 녘 남산타워',
      },
    };
  }
  renderVals() {
    const R = RT.load(),
      s = this.state,
      D = this.pv(R);
    return { mp: D.mp, pf: D.pf, pc: D.pc };
  }
}
