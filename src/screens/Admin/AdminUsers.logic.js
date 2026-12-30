import { Component } from 'react';
import { adminStore as RT } from '../../lib/store.js';

export default class AdminUsersLogic extends Component {
  clear = { why: '' };
  state = RT.ad(27, { list: [], sel: 1000301, q: '', term: '', why: '' }, { list: 'a27' });

  set(o) {
    const KS = { list: 'a27' };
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
      hit = (l, q) => (q ? l.filter((x) => String(x.id) === q || x.t.includes(q)) : l.filter((x) => x.bl));
    const shown = hit(s.list, s.term),
      v = this.base(shown, (x) => ({
        t: x.t,
        r: x.bl ? '정지' : x.adm ? '관리자' : '',
        rc: x.bl ? '#b03a1c' : '#5f6670',
        b: x.bl ? x.bl + '에 정지' : '번호 ' + x.id,
      })),
      c = v.cur,
      idle = !s.ask;
    const put = (o, msg) =>
        this.set({
          list: s.list.map((x) => (x.id === c.id ? { ...x, ...o } : x)),
          term: String(c.id),
          q: String(c.id),
          msg,
          why: '',
        }),
      no = () => this.set({});
    c.sub = '계정 번호 ' + c.id;
    return {
      ...v,
      q: s.q,
      why: s.why,
      setQ: (e) => this.setState({ q: e.target.value }),
      setWhy: (e) => this.set({ why: e.target.value }),
      find: (e) => {
        e.preventDefault();
        const q = s.q.trim(),
          l = hit(s.list, q);
        this.set({ term: q, sel: (l[0] || {}).id, why: '' });
      },
      found: s.term
        ? shown.length
          ? '찾은 회원 ' + shown.length + '명'
          : '찾는 회원이 없어요.'
        : shown.length
          ? '정지한 회원 ' + shown.length + '명'
          : '정지한 회원이 없어요.',
      facts: [
        { k: '상태', v: c.bl ? c.bl + '에 정지' : c.adm ? '관리자' : '이용 중' },
        { k: '가입한 날', v: c.j },
        ...(c.bl ? [{ k: '정지한 까닭', v: c.why }] : []),
      ],
      admin: !!c.adm,
      canBlock: !!c.id && !c.adm && !c.bl,
      blockBtn: idle && !!c.id && !c.adm && !c.bl,
      blockedBtn: idle && !!c.bl,
      block: () => {
        const w = s.why.trim();
        if (!w) return this.set({ err: '정지하는 까닭을 적어 주세요.' });
        this.set({
          ask: {
            t: c.t + ' 계정을 정지할까요?',
            b: '풀어 줄 때까지 로그인할 수 없어요.',
            y: '정지하기',
            yes: () => put({ bl: '12월 29일', why: w }, c.t + ': 계정을 정지했어요.'),
            no,
          },
        });
      },
      free: () =>
        this.set({
          ask: {
            t: '정지를 풀까요?',
            b: '바로 다시 로그인해서 쓸 수 있어요. 적어 둔 까닭은 지워져요.',
            y: '풀기',
            yes: () => put({ bl: '', why: '' }, c.t + ': 정지를 풀었어요.'),
            no,
          },
        }),
      del: () =>
        this.set({
          ask: {
            t: '이 계정을 지울까요?',
            b: '되돌릴 수 없어요. 본인이 탈퇴한 것처럼 리뷰와 사진, 혼자 쓰던 여행까지 지워져요.',
            y: '지우기',
            yes: () => {
              const list = s.list.filter((x) => x.id !== c.id);
              this.set({ list, q: '', term: '', sel: (hit(list, '')[0] || {}).id, msg: c.t + ': 계정을 지웠어요.' });
            },
            no,
          },
        }),
    };
  }
  componentDidMount() {
    const KS = { list: 'a27' };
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
