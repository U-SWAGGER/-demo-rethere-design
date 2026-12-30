import { Component } from 'react';
import RT from '../../lib/store.js';

export default class NotificationsLogic extends Component {
  state = { cut: '', code: '', cp: false };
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
    const n = R.un ? 1 + (R.inv ? 0 : 1) + R.news.filter((x) => !x.read).length : 0;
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
    for (const [k, n, g] of [['nws', 6, '']]) {
      const P = this.page(k, o[k], n, g);
      out[k] = P.l;
      out['P' + k] = P;
    }
    return out;
  }
  vals0() {
    const R = RT.load(),
      s = this.state;
    const c = (on) => (on ? '#241f1a' : '#51463d'),
      l = (on) => (on ? '#241f1a' : 'transparent'),
      A = R.tab !== 'F',
      un = !!R.un,
      put = (o, x) => this.put(o, { cut: '', ...x });
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      yes: true,
      un,
      invU: un && !R.inv,
      A,
      F: !A,
      AC: c(A),
      AL: l(A),
      FC: c(!A),
      FL: l(!A),
      n1: un ? this.nav(R).dot && 1 + (R.inv ? 0 : 1) + R.news.filter((x) => !x.read).length : '',
      n2: R.fask ? 1 : '',
      toNews: () => put({ tab: 'A' }),
      toFriends: () => put({ tab: 'F' }),
      readAll: () => put({ un: 0, news: R.news.map((x) => ({ ...x, read: 1 })) }),
      nws: R.news.map((x, i) => ({
        t: (x.ad ? '(광고) ' : '') + x.t,
        n: x.n,
        at: x.at,
        un: un && !x.read,
        h: /^\/works\/\d/.test(x.p)
          ? '#/work'
          : x.p === '/map'
            ? '#/map'
            : x.p === '/works'
              ? '#/works'
              : x.p === 'place'
                ? '#/place'
                : '#/',
        go: () => {
          const w = /^\/works\/(\d+)/.exec(x.p);
          RT.save({
            news: R.news.map((y, j) => (j === i ? { ...y, read: 1 } : y)),
            ...(w ? { wid: +w[1] } : {}),
            ...(x.pid ? { pid: x.pid } : {}),
          });
        },
      })),
      asked: !!R.fask,
      met: !!R.fmet,
      ok: () => put({ fask: 0, fmet: 1, fr: ['하린', ...R.fr] }, { msg: '하린님과 친구가 됐어요.' }),
      no: () => put({ fask: 0 }, { msg: '하린님의 요청을 거절했어요.' }),
      rv: () => RT.save({ pid: 3, rid: 0 }),
      pl: () => RT.save({ pid: 35 }),
      tr: () => RT.save({ tid: 1 }),
      inv: !R.inv,
      invT: R.inv,
      join: () =>
        put({
          inv: '함께 가기로 했어요. 내 여행에서 볼 수 있어요.',
          trips: R.trips.map((t) => (t.id === 4 ? { ...t, pend: 0 } : t)),
        }),
      skip: () => put({ inv: '이번에는 가지 않기로 했어요.' }),
      fn: R.fr.length,
      fl: R.fr.map((t) => {
        const y = s.cut === t;
        return {
          t,
          a: t[0],
          ct: y ? '정말 끊기' : '끊기',
          cc: y ? '#9a3b24' : '#51463d',
          cut: () =>
            y ? put({ fr: R.fr.filter((x) => x !== t) }, { msg: t + '님을 목록에서 지웠어요.' }) : this.set({ cut: t }),
        };
      }),
      sentOn: R.sent.length > 0,
      sent: R.sent.map((t) => ({
        t,
        a: t[0],
        cut: () => put({ sent: R.sent.filter((x) => x !== t) }, { msg: t + '님에게 보낸 요청을 취소했어요.' }),
      })),
      code: s.code,
      setCode: (e) => this.set({ code: e.target.value.toUpperCase() }),
      copyT: s.cp ? '복사했어요' : '복사',
      copy: () => {
        RT.copy('RT7K2MQ4');
        this.set({ cp: true });
      },
      ask1: () => {
        const v = s.code.trim();
        if (v.length !== 8) return this.set({ err: '코드 여덟 자리를 모두 적어 주세요.' });
        if (v === 'RT7K2MQ4') return this.set({ err: '내 코드예요. 친구의 코드를 적어 주세요.' });
        if (R.sent.includes(v)) return this.set({ err: '이미 요청을 보냈어요.' });
        put({ sent: [v, ...R.sent] }, { code: '', msg: '친구 요청을 보냈어요.' });
      },
    };
  }
}
