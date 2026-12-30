import { Component } from 'react';
import { adminStore as RT } from '../../lib/store.js';

export default class AdminDashboardLogic extends Component {
  state = { m: 'r', p: 4 };
  vals() {
    const D = {
      r: ['방문 리뷰', '건', [0, 0, 1, 0, 1, 0, 1, 1, 3, 5, 4, 7, 6, 9, 12, 14]],
      s: ['장소 저장', '건', [2, 4, 5, 9, 8, 12, 14, 13, 18, 24, 22, 39, 35, 48, 61, 72]],
      u: ['새 회원', '명', [1, 2, 2, 3, 4, 3, 5, 6, 6, 9, 8, 14, 11, 17, 21, 26]],
    };
    const W = [
      '9.7',
      '9.14',
      '9.21',
      '9.28',
      '10.5',
      '10.12',
      '10.19',
      '10.26',
      '11.2',
      '11.9',
      '11.16',
      '11.23',
      '11.30',
      '12.7',
      '12.14',
      '12.21',
    ];
    const { m, p } = this.state;
    const sum = (a) => a.reduce((x, y) => x + y, 0);
    const calc = (v) => [sum(v.slice(-p)), sum(v.slice(-2 * p, -p))];
    const [name, un, all] = D[m];
    const v = all.slice(-2 * p),
      w = W.slice(-2 * p),
      mx = Math.max(...v),
      [now, was] = calc(all);
    return {
      n: 2 * p,
      gap: p === 4 ? '10px' : '4px',
      head: name + ', 주별',
      sub: '진한 막대가 최근 ' + p + '주, 옅은 막대가 그 전 ' + p + '주예요',
      alt: name + ' 주별 수: ' + v.map((x, i) => w[i] + ' 시작 주 ' + x + un).join(', '),
      bars: v.map((x, i) => ({
        v: x,
        d: p === 8 && i % 2 ? '' : w[i],
        h: Math.round((x / mx) * 170) + 'px',
        c: i < p ? '#a9b0b8' : '#17191c',
        mk: w[i] === '12.14' ? '#b03a1c' : 'transparent',
        tip: w[i] + ' 시작 주, ' + name + ' ' + x + un,
      })),
      spans: [4, 8].map((k) => ({
        t: '최근 ' + k + '주',
        on: k === p,
        bg: k === p ? '#ffffff' : 'transparent',
        pick: () => this.setState({ p: k }),
      })),
      stats: ['r', 's', 'u'].map((k) => {
        const [t, u, a] = D[k],
          [x, y] = calc(a),
          q = a.slice(-p),
          hi = Math.max(...q),
          lo = Math.min(...q);
        return {
          t,
          v: x + u,
          g: '그 전보다 ' + (x - y) + u + ' 늘었어요',
          on: k === m,
          bd: k === m ? '#17191c' : '#e6e8eb',
          sh: k === m ? 'inset 0 0 0 1px #17191c' : 'none',
          p:
            'M' +
            q
              .map(
                (z, i) =>
                  (3 + (i * 90) / (q.length - 1)).toFixed(1) + ' ' + (40 - ((z - lo) / (hi - lo || 1)) * 36).toFixed(1),
              )
              .join('L'),
          pick: () => this.setState({ m: k }),
        };
      }),
    };
  }
  componentDidMount() {
    const KS = {};
    this._s = () => {
      const R = RT.load(),
        o = {};
      Object.keys(KS).forEach((k) => {
        o[k] = KS[k] === 'places' ? RT.places() : R[KS[k]];
      });
      this.setState(o);
    };
    try {
      window.addEventListener('storage', this._s);
    } catch (e) {}
  }
  componentWillUnmount() {
    try {
      window.removeEventListener('storage', this._s);
    } catch (e) {}
  }

  renderVals() {
    const R = RT.load();
    return {
      ...this.vals(R),
      sb: (() => {
        const td = (l) => {
          const o = l.length ? Math.max(...l.map((x) => x.ago || 0)) : 0,
            z = !l.length
              ? ['모두 끝냈어요', '#1b7049', '#e6f3ec']
              : o > 14
                ? ['14일 넘게 밀림', '#b03a1c', '#fbeae4']
                : o > 7
                  ? ['7일 넘게 밀림', '#6a5410', '#f6f0dc']
                  : ['제때 처리 중', '#1b7049', '#e6f3ec'];
          return {
            n: l.length || '0',
            b: l.length || '',
            o: l.length ? (o ? '가장 오래된 것 ' + o + '일째' : '오늘 들어왔어요') : '새로 들어온 것이 없어요',
            l: z[0],
            c: z[1],
            g: z[2],
          };
        };
        const P = RT.places(),
          c = (k) => P.filter((p) => RT.PILL(p.s)[3] === k).length,
          w = c('w'),
          ok = c('o'),
          no = c('b'),
          gone = c('g'),
          pc = (x) => Math.round((x / P.length) * 100);
        return {
          a: td(R.a18),
          b: td(R.a22),
          c: td(R.a23),
          d: td(R.a24),
          e: { b: R.rpc.length || '' },
          me: R.me,
          pn: P.length,
          w,
          ok,
          no,
          gone,
          wp: pc(w),
          okp: pc(ok),
          nop: pc(no),
          gonep: pc(gone),
          al:
            '촬영지 ' +
            P.length +
            '곳의 방문 상태: 확인 중 ' +
            w +
            '곳, 방문 가능 ' +
            ok +
            '곳, 방문 불가 ' +
            no +
            '곳, 없어진 촬영지 ' +
            gone +
            '곳',
        };
      })(),
      go: {
        p2: () => RT.save({ ap: 2 }),
        p28: () => RT.save({ ap: 28 }),
        p35: () => RT.save({ ap: 35 }),
        p5: () => RT.save({ ap: 5 }),
        p41: () => RT.save({ ap: 41 }),
      },
    };
  }
}
