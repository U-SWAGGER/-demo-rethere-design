import { Component } from 'react';
import { adminStore as RT } from '../../lib/store.js';

export default class AdminCommunityLogic extends Component {
  clear = {};
  state = {
    sel: null,
    tab: 'R',
    k: 'b',
    gq: '',
    a0: '',
    a1: '',
    s0: '',
    s1: '',
    p0: [],
    p1: [],
    an: 0,
    dy: '2027-01-01',
  };

  set(o) {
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
      R = RT.load(),
      find = (on) => (on[0] === 'c' ? R.cms : R.cps).find((x) => x.id === +on.slice(1)) || {},
      L = R.rpc.map((r) => {
        const o = find(r.on);
        return {
          ...r,
          t: o.who === '수영' ? R.me : o.who || '지운 글',
          x: o.x || '',
          kd: r.on[0] === 'p' ? '글' : o.re ? '답글' : '댓글',
          at: o.at || '',
        };
      }),
      sl = L.some((x) => x.id === s.sel) ? s.sel : (L[0] || {}).id;
    const o0 = this.state;
    this.state = { ...o0, sel: sl };
    const v = this.base(L, (x) => ({ t: x.t, r: x.ago ? x.ago + '일째' : '오늘', b: x.kd + ', ' + x.why }));
    this.state = o0;
    const c = v.cur;
    c.sub = c.kd ? c.kd + '이 신고됐어요' : '';
    const ALL = RT.places(),
      nm = (id) => (ALL.find((p) => p.id === id) || {}).t,
      f = (k) => (e) => this.setState({ [k]: e.target.value, err: '' }),
      side = (i) => {
        const q = s['s' + i].trim(),
          P = s['p' + i];
        return {
          ['p' + i + 'T']: P.length ? P.map(nm).join(', ') : '아직 없어요',
          ['f' + i]:
            q && P.length < 3
              ? ALL.filter((p) => p.t.includes(q) && !P.includes(p.id))
                  .slice(0, 4)
                  .map((p) => ({ t: p.t, pick: () => this.set({ ['p' + i]: [...P, p.id], ['s' + i]: '' }) }))
              : [],
        };
      },
      B = s.k === 'b';
    const next = (l) => {
      const x = l.filter((y) => y.id !== c.id);
      return (x[0] || {}).id;
    };
    return {
      ...v,
      ...side(0),
      ...side(1),
      isR: s.tab === 'R',
      isG: s.tab === 'G',
      tabs: [
        this.chip('신고 ' + L.length, s.tab === 'R', () => this.set({ tab: 'R' })),
        this.chip('오늘의 한 판', s.tab === 'G', () => this.set({ tab: 'G' })),
      ],
      idle: !s.ask,
      facts: [
        { k: '신고한 까닭', v: c.why },
        { k: '쓴 사람', v: c.t },
        { k: '올린 때', v: c.at },
      ],
      del: () =>
        this.setState({
          msg: '',
          err: '',
          ask: {
            t: '이 ' + c.kd + '을 지울까요?',
            b: '다른 회원에게 더 보이지 않고, 되돌릴 수 없어요.',
            y: '지우기',
            yes: () => {
              RT.save({ hid: [...R.hid, c.on], rpc: R.rpc.filter((x) => x.id !== c.id) });
              this.set({ sel: next(L), msg: c.t + '님의 ' + c.kd + '을 지웠어요.' });
            },
            no: () => this.set({}),
          },
        }),
      keep: () => {
        RT.save({ rpc: R.rpc.filter((x) => x.id !== c.id) });
        this.set({ sel: next(L), msg: c.t + '님의 ' + c.kd + '은 그대로 뒀어요.' });
      },
      kinds: [
        this.chip('밸런스 게임', B, () => this.set({ k: 'b' })),
        this.chip('장면 퀴즈', !B, () => this.set({ k: 'q' })),
      ],
      isB: B,
      isQ: !B,
      gq: s.gq,
      setGq: f('gq'),
      l0: B ? '첫 번째 선택' : '첫 번째 답',
      l1: B ? '두 번째 선택' : '두 번째 답',
      e0: B ? '예: 산' : '예: 영진해변',
      e1: B ? '예: 바다' : '예: 자유공원',
      a0: s.a0,
      a1: s.a1,
      setA0: f('a0'),
      setA1: f('a1'),
      s0: s.s0,
      s1: s.s1,
      setS0: f('s0'),
      setS1: f('s1'),
      ans: [0, 1].map((i) =>
        this.chip(s['a' + i] || (i ? '두 번째 답' : '첫 번째 답'), s.an === i, () => this.set({ an: i })),
      ),
      gdy: s.dy,
      setDy: f('dy'),
      add: () => {
        const q = s.gq.trim(),
          a = s.a0.trim(),
          b = s.a1.trim(),
          m =
            !q || !a || !b
              ? '질문과 두 선택을 모두 적어 주세요.'
              : B && (!s.p0.length || !s.p1.length)
                ? '선택마다 이어 줄 촬영지를 하나 이상 골라 주세요.'
                : !s.dy || s.dy < RT.TODAY
                  ? '올리는 날은 오늘이나 그 뒤로 골라 주세요.'
                  : s.dy !== RT.TODAY && R.gms.some((g) => g.day === s.dy)
                    ? RT.md(s.dy) + '에는 이미 준비한 한 판이 있어요.'
                    : '';
        if (m) return this.set({ err: m });
        const pid = (ALL.find((p) => p.t === [a, b][s.an]) || {}).id || 0;
        RT.save({
          gms: [
            ...R.gms,
            {
              id: Date.now(),
              k: s.k,
              q,
              o: B
                ? [
                    [a, 0, s.p0, RT.j(a, '을', '를') + ' 골랐다면 여기는 어때요?'],
                    [b, 0, s.p1, RT.j(b, '을', '를') + ' 골랐다면 여기는 어때요?'],
                  ]
                : [
                    [a, 0],
                    [b, 0],
                  ],
              ans: B ? undefined : s.an,
              pid,
              day: s.dy,
            },
          ],
        });
        this.set({
          gq: '',
          a0: '',
          a1: '',
          p0: [],
          p1: [],
          dy: (() => {
            let d = RT.add(s.dy, 1);
            while (R.gms.some((g) => g.day === d)) d = RT.add(d, 1);
            return d;
          })(),
          msg: s.dy === RT.TODAY ? '커뮤니티에 바로 올렸어요.' : RT.md(s.dy) + '에 올라가도록 준비했어요.',
        });
      },
      gl: [...R.gms]
        .sort((a, b) => (a.day < b.day ? 1 : -1))
        .map((g) => {
          const d = RT.gap(g.day),
            n = g.o.reduce((a, o) => a + o[1], 0) + (R.gv[g.id] !== undefined ? 1 : 0);
          return {
            q: g.q,
            b: RT.md(g.day) + (d > 0 ? '' : ', ' + n + '명 참여'),
            st: d > 0 ? '준비됨' : d === 0 ? '오늘' : '끝남',
            sb: d === 0 ? '#e6f3ec' : d > 0 ? '#eaf1fb' : '#eceef0',
            sk: d === 0 ? '#1b7049' : d > 0 ? '#1f4b8f' : '#5f6670',
            can: d > 0,
            del: () => {
              RT.save({ gms: RT.load().gms.filter((x) => x.id !== g.id) });
              this.set({ msg: '준비한 한 판을 지웠어요.' });
            },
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
    };
  }
}
