import { Component } from 'react';
import RT from '../../lib/store.js';

export default class LoginLogic extends Component {
  state = { by: '', nm: null, a: [false, false, false] };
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
    const A = ['만 14세 이상이에요', '이용약관에 동의해요', '개인정보 처리에 동의해요'],
      a = s.a,
      all = a.every(Boolean),
      nm = s.nm === null ? R.me : s.nm;
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      one: !s.by,
      two: !!s.by,
      by: s.by + ' 계정으로 가입하는 중이에요.',
      socs: [
        ['카카오', '#fee500', '#191919', '카카오 로그인'],
        ['네이버', '#03c75a', '#ffffff', '네이버 로그인'],
        ['구글', '#ffffff', '#1f1f1f', 'Google 계정으로 로그인'],
      ].map(([t, bg, c, lb]) => ({
        t: lb,
        isK: t === '카카오',
        isN: t === '네이버',
        isG: t === '구글',
        bg,
        c,
        bd: bg,
        go: () => this.set({ by: t }),
      })),
      back: () => this.set({ by: '' }),
      nm,
      setNm: (e) => this.setState({ nm: e.target.value, err: '' }),
      all: { ...this.ck(all), go: () => this.set({ a: a.map(() => !all) }) },
      ags: A.map((t, i) => ({ ...this.ck(a[i]), t, go: () => this.set({ a: a.map((x, j) => (j === i ? !x : x)) }) })),
      done: (e) => {
        const n = nm.trim(),
          x = !n
            ? '이름을 적어 주세요.'
            : n.length > 12
              ? '이름은 12자까지예요.'
              : !all
                ? '세 가지에 모두 동의해 주세요.'
                : '';
        if (x) {
          e.preventDefault();
          return this.set({ err: x });
        }
        RT.save({ login: 1, me: n, by: s.by });
      },
    };
  }
}
