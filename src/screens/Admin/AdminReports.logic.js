import { Component } from 'react';
import { adminStore as RT } from '../../lib/store.js';

export default class AdminReportsLogic extends Component {
  clear = { nv: false };
  state = RT.ad(23, { list: [], sel: 1, nv: false }, { list: 'a23' });

  set(o) {
    const KS = { list: 'a23' };
    Object.keys(KS).forEach((k) => {
      if (k in o) RT.save({ [KS[k]]: o[k] });
    });
    this.setState({ msg: '', err: '', ask: null, ...o });
  }
  chip(t, on, pick) {
    return {
      t,
      on,
      pick,
      bg: on ? '#17191c' : '#ffffff',
      c: on ? '#ffffff' : '#17191c',
      bd: on ? '#17191c' : '#d5d8dc',
    };
  }
  base(list, item) {
    const s = this.state;
    const cur = list.find((x) => x.id === s.sel);
    return {
      cur: cur || {},
      has: !!cur,
      none: !list.length,
      cnt: list.length || '',
      msg: s.msg || '',
      err: s.err || '',
      ask: s.ask || null,
      items: list.map((x) => ({
        rc: '#5f6670',
        ...item(x),
        on: x.id === s.sel,
        bg: x.id === s.sel ? '#f5f6f7' : '#ffffff',
        pick: () => this.set({ sel: x.id, ...this.clear }),
      })),
    };
  }
  done(id, msg, patch) {
    const list = (patch || ((l) => l))(this.state.list).filter((x) => x.id !== id);
    this.set({ list, sel: (list[0] || {}).id, msg, ...this.clear });
  }

  vals() {
    const s = this.state,
      v = this.base(s.list, (x) => ({ t: x.t, r: x.ago + '일째', b: x.why })),
      c = v.cur;
    c.sub = '신고한 이유: ' + c.why;
    return {
      ...v,
      nv: s.nv,
      nvBg: s.nv ? '#17191c' : '#ffffff',
      nvBd: s.nv ? '#17191c' : '#8a9099',
      idle: !s.ask,
      flip: () => this.set({ nv: !s.nv }),
      facts: [
        { k: '리뷰의 글', v: c.txt },
        { k: '별점', v: '5점 중 ' + c.star + '점' },
        { k: '방문한 날', v: c.day },
        { k: '쓴 사람', v: c.who },
        { k: '신고한 날', v: c.sent },
      ],
      del: () =>
        this.set({
          ask: {
            t: '이 리뷰를 지울까요?',
            b:
              '바로 보이지 않게 되고 되살릴 수 없어요. 쓴 사람에게는 알리지 않아요.' +
              (s.nv ? ' 현장 상태로 답한 것도 함께 빠져요.' : ''),
            y: '지우기',
            yes: () => {
              RT.save({ reviews: RT.load().reviews.filter((r) => !(r.who === c.who && r.txt === c.txt)) });
              this.done(c.id, c.t + ': 리뷰를 지웠어요.');
            },
            no: () => this.set({}),
          },
        }),
      keep: () => this.done(c.id, c.t + ': 그대로 뒀어요.'),
    };
  }
  componentDidMount() {
    const KS = { list: 'a23' };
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
      ...(() => {
        const c = (this.state.list || []).find((x) => x.id === this.state.sel) || {},
          p = RT.places().find((x) => (x.id === c.id && false) || x.t === c.t);
        return {
          toEdit: () => p && RT.save({ ap: p.id }),
          toPlace: () => p && RT.save({ pid: p.id }),
          toUser: () => RT.save({ au: c.who || '' }),
        };
      })(),
    };
  }
}
