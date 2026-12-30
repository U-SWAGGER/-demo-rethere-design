import { Component } from 'react';
import FILM from '../../lib/film.js';
import RT from '../../lib/store.js';

export default class InviteLogic extends Component {
  film = (c) => {
    if (this._f) this._f();
    this._f = c ? FILM(c, () => !this.state.stop) : null;
  };
  state = { cp: false };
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

  renderVals() {
    const R = RT.load(),
      s = this.state;
    const T = R.trips.find((x) => x.id === R.tid) || R.trips[0];
    return {
      film: this.film,
      fon: !this.state.stop,
      foff: !!this.state.stop,
      flab: this.state.stop ? '필름 움직이기' : '필름 멈추기',
      fflip: () => this.setState({ stop: !this.state.stop }),
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      who: R.me + '님이 함께 가자고 해요',
      t: T.t,
      d: RT.span(T) + ', 촬영지 ' + T.it.filter((x) => x.p).length + '곳',
      cp: s.cp ? '초대 링크를 복사했어요' : '초대 링크 복사',
      copy: () => {
        RT.copy(T.t + ' 함께 가요, Re:There');
        this.set({ cp: true });
      },
    };
  }
}
