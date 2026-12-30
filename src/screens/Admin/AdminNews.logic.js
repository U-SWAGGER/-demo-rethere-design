import { Component } from 'react';
import { adminStore as RT } from '../../lib/store.js';

export default class AdminNewsLogic extends Component {
  clear = {};
  state = RT.ad(28, { ti: '', no: '', pa: '', sent: [] }, { sent: 'a28' });

  set(o) {
    const KS = { sent: 'a28' };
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
      ti = s.ti.trim(),
      no = s.no.trim(),
      pa = s.pa.trim();
    return {
      msg: s.msg || '',
      err: s.err || '',
      ask: s.ask || null,
      idle: !s.ask,
      ti: s.ti,
      no: s.no,
      pa: s.pa,
      tc: s.ti.length,
      nc: s.no.length,
      sent: s.sent,
      pt: ti || '제목이 여기에 보여요',
      pn: no || '설명이 여기에 보여요',
      setT: (e) => this.set({ ti: e.target.value }),
      setN: (e) => this.set({ no: e.target.value }),
      setP: (e) => this.set({ pa: e.target.value }),
      paths: [
        ['도깨비', '/works/1'],
        ['지도', '/map'],
        ['작품 목록', '/works'],
      ].map(([t, p]) => this.chip(t, s.pa === p, () => this.set({ pa: p }))),
      send: () => {
        if (!ti || !no) return this.set({ err: '제목과 설명을 적어 주세요.' });
        if (!/^\/(?![\/\\])\S*$/.test(pa)) return this.set({ err: '눌렀을 때 갈 화면을 /works/1처럼 적어 주세요.' });
        if (s.sent.some((x) => x.t === ti && x.n === no && x.p === pa))
          return this.set({ err: '똑같은 소식을 이미 보냈어요.' });
        this.set({
          ask: {
            t: '214명에게 보낼까요?',
            b: '‘' + ti + '’ 소식이 바로 가요. 보낸 뒤에는 고치거나 거둘 수 없어요.',
            y: '보내기',
            yes: () => {
              const R = RT.load();
              if (R.sw.n) RT.save({ news: [{ t: ti, n: no, p: pa, at: '방금', ad: 1 }, ...R.news], un: 1 });
              this.set({
                sent: [{ t: ti, n: no, p: pa, at: '방금', c: 214 }, ...s.sent],
                ti: '',
                no: '',
                pa: '',
                msg: '214명에게 보냈어요.',
              });
            },
            no: () => this.set({}),
          },
        });
      },
    };
  }
  componentDidMount() {
    const KS = { sent: 'a28' };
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
    };
  }
}
