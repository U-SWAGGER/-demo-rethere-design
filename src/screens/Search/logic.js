import { Component } from 'react';
import RT from '../../lib/store.js';

export default class SearchLogic extends Component {
  state = { rt: null, rs: '', re: '', rl: '', open: false, all: false };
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
    for (const [k, n, g] of [
      ['ws', 4, R.q],
      ['ps', 6, R.q],
    ]) {
      const P = this.page(k, o[k], n, g);
      out[k] = P.l;
      out['P' + k] = P;
    }
    return out;
  }
  vals0() {
    const R = RT.load(),
      s = this.state;
    const q = R.q.trim(),
      ALL = RT.places(),
      cnt = (id) => ALL.filter((p) => p.w.some((x) => x[0] === id)).length,
      WS = q ? RT.works().filter((w) => w[1].includes(q)) : [],
      ids = WS.map((w) => w[0]);
    const PS = q
        ? ALL.filter((p) => p.t.includes(q) || (p.a || '').includes(q) || p.w.some((x) => ids.includes(x[0]))).sort(
            (a, b) => !!RT.view(b).img - !!RT.view(a).img || !!b.sc.length - !!a.sc.length,
          )
        : [],
      hit = WS.length + PS.length > 0,
      f = (k) => (e) => this.setState({ [k]: e.target.value, err: '' }),
      rt = s.rt === null ? (hit ? '' : q) : s.rt;
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      q: R.q,
      setQ: (e) => {
        RT.save({ q: e.target.value });
        this.setState({ rt: null, msg: '', err: '', open: false });
      },
      clr: () => this.put({ q: '' }, { rt: null }),
      cx: !!R.q,
      hit,
      miss: !!q && !hit,
      idle: !q,
      missT: '‘' + q + '’은(는) 아직 등록된 촬영지가 없어요',
      wn: '작품 ' + WS.length + '편',
      wsOn: WS.length > 0,
      ws: WS.map((w) => {
        const v = RT.wview(w);
        return { ...v, no: !v.img, n: cnt(w[0]) + '곳' };
      }),
      pn: '장소 ' + PS.length + '곳',
      psOn: PS.length > 0,
      ps: PS.map(RT.view),
      more: false,
      goAll: () => this.set({ all: true }),
      tries: ['도깨비', '덕수궁', '강릉', '여신강림', '경주'].map((t) => ({
        t,
        on: false,
        bg: 'transparent',
        c: '#241f1a',
        bd: '#d0c0b0',
        pick: () => this.put({ q: t }, { rt: null, all: false }),
      })),
      form: (!!q && !hit) || !!s.open,
      ask: hit && !s.open,
      goAsk: () => this.set({ open: true }),
      rt,
      rs: s.rs,
      re: s.re,
      rl: s.rl,
      setRt: f('rt'),
      setRs: f('rs'),
      setRe: f('re'),
      setRl: f('rl'),
      send: () => {
        const T = rt.trim(),
          S = s.rs.trim();
        if (!T || !S) return this.set({ err: '작품 이름과 기억나는 장면을 적어 주세요.' });
        const id = Date.now();
        this.put(
          {
            a22: [...R.a22, { id, t: T, ep: s.re.trim(), sc: S, link: s.rl.trim(), n: 1, ago: 0, on: false }],
            mine: [...R.mine, id],
          },
          {
            rt: '',
            rs: '',
            re: '',
            rl: '',
            open: false,
            msg: '커뮤니티의 ‘찾아 주세요’에 올렸어요. 투표가 모이면 운영에서 확인해요.',
          },
        );
      },
      wait: R.a22
        .filter((x) => x.on || R.mine.includes(x.id) || x.n > 3)
        .sort((a, b) => b.n - a.n)
        .slice(0, 5)
        .map((x) => {
          const on = R.mine.includes(x.id);
          return {
            t: x.t,
            sc: x.sc,
            n: x.n + '표',
            on,
            b: on ? '투표했어요' : '투표하기',
            bg: on ? '#e8ddd1' : 'transparent',
            bd: on ? '#e8ddd1' : '#bfae9d',
            go: () => {
              const m = RT.vote(x.id);
              this.set({ msg: m });
            },
          };
        }),
      toR: () => RT.save({ ct: 'R' }),
    };
  }
}
