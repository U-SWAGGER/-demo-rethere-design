import { Component } from 'react';
import { adminStore as RT } from '../../lib/store.js';

export default class AdminStatusLogic extends Component {
  state = { i: 48 };
  vals() {
    const T = [
        '14:00',
        '14:30',
        '15:00',
        '15:30',
        '16:00',
        '16:30',
        '17:00',
        '17:30',
        '18:00',
        '18:30',
        '19:00',
        '19:30',
        '20:00',
        '20:30',
        '21:00',
        '21:30',
        '22:00',
        '22:30',
        '23:00',
        '23:30',
        '00:00',
        '00:30',
        '01:00',
        '01:30',
        '02:00',
        '02:30',
        '03:00',
        '03:30',
        '04:00',
        '04:30',
        '05:00',
        '05:30',
        '06:00',
        '06:30',
        '07:00',
        '07:30',
        '08:00',
        '08:30',
        '09:00',
        '09:30',
        '10:00',
        '10:30',
        '11:00',
        '11:30',
        '12:00',
        '12:30',
        '13:00',
        '13:30',
        '지금',
      ],
      R = [
        36.3, 37.2, 39.1, 36.6, 36.4, 36.0, 33.0, 33.3, 32.4, 31.5, 35.1, 34.2, 31.0, 32.4, 29.6, 24.1, 26.7, 24.5,
        11.9, 9.9, 6.0, 3.9, 5.2, 2, 2, 2, 2, 3.0, 3.4, 6.2, 5.6, 7.4, 8.2, 10.8, 11.6, 12.7, 18.4, 20.6, 22.1, 23.6,
        23.8, 25.5, 27.8, 28.5, 33.6, 33.2, 36.6, 35.3, 38.8,
      ],
      E = [
        0.35, 0.07, 0.14, 0.37, 0.23, 0.39, 0.2, 0.09, 0.28, 0.33, 0.16, 0.1, 0.18, 0.39, 0.32, 0.11, 0.15, 0.1, 0.09,
        0.33, 0.13, 0.25, 0.22, 0.13, 0.31, 0.11, 0.28, 2.6, 1.4, 0.14, 0.16, 0.39, 0.34, 0.17, 0.36, 0.14, 0.2, 0.35,
        0.28, 0.1, 0.4, 0.14, 0.16, 0.32, 0.18, 0.9, 0.09, 0.1, 0.26,
      ],
      P = [
        231, 245, 241, 239, 256, 239, 236, 247, 222, 219, 252, 247, 221, 222, 235, 232, 211, 233, 207, 193, 180, 165,
        165, 191, 166, 182, 167, 640, 410, 176, 171, 193, 172, 182, 195, 207, 210, 203, 227, 206, 200, 212, 222, 210,
        224, 430, 243, 226, 240,
      ];
    const i = Math.max(0, Math.min(48, +this.state.i));
    return {
      i,
      time: T[i],
      x: (i / 48) * 100 + '%',
      rq: Math.round(R[i]),
      er: E[i].toFixed(1),
      p9: P[i],
      slide: (e) => this.setState({ i: +e.target.value }),
      move: (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        this.setState({ i: Math.round(((e.clientX - r.left) / r.width) * 48) });
      },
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
      rft: this.state && this.state.rf ? '새로 고쳤어요' : '지금 새로 고침',
      rfn: this.state && this.state.rf ? '방금 새로 고쳤어요. ' : '',
      rf: () => {
        this.setState({ rf: true });
        clearTimeout(this._r);
        this._r = setTimeout(() => this.setState({ rf: false }), 2500);
      },
    };
  }
}
