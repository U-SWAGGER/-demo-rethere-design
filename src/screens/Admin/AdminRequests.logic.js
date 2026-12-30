import { Component } from 'react';
import { adminStore as RT } from '../../lib/store.js';

export default class AdminRequestsLogic extends Component {
  clear = { way: '', q: '', pickId: null, why: '' };
  state = RT.ad(22, { list: [], sel: 1, f: 'all', way: '', q: '', pickId: null, why: '' }, { list: 'a22' });

  set(o) {
    const KS = { list: 'a22' };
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
    const PL = RT.places()
      .filter((p) => p.v === 'EXACT')
      .map((p) => [p.id, p.t]);
    const s = this.state,
      sorted = [...s.list].sort((a, b) => b.n - a.n),
      shown = sorted.filter((x) => s.f === 'all' || x.on === (s.f === 'on'));
    const v = this.base(shown, (x) => ({ t: x.t, r: x.n + '명', b: x.sc })),
      c = s.list.find((x) => x.id === s.sel) || {},
      W = { done: '지도에 올렸어요', merge: '같은 요청에 합치기', close: '올리지 않고 닫기' };
    const others = sorted.filter((x) => x.id !== c.id),
      q = s.q.trim();
    const src =
      s.way === 'done'
        ? PL.filter((p) => q && p[1].includes(q)).slice(0, 5)
        : others.map((x) => [x.id, x.t + ', ' + x.sc]);
    return {
      ...v,
      cur: { ...c, sub: (c.on ? '찾는 중' : '요청 받음') + ', ' + c.ago + '일째 기다리는 중' },
      has: !!c.id,
      none: !s.list.length,
      cnt: s.list.length || '',
      q: s.q,
      waiting: !!c.id && !c.on,
      way: !!s.way,
      filters: [
        ['all', '전체'],
        ['off', '요청 받음'],
        ['on', '찾는 중'],
      ].map(([k, t]) =>
        this.chip(t + ' ' + s.list.filter((x) => k === 'all' || x.on === (k === 'on')).length, s.f === k, () => {
          const l = sorted.filter((x) => k === 'all' || x.on === (k === 'on'));
          this.set({ f: k, ...(l.length ? { sel: l[0].id } : {}), ...this.clear });
        }),
      ),
      facts: [
        { k: '장면', v: c.sc },
        { k: '회차', v: c.ep || '모름' },
        { k: '기다리는 사람', v: c.n + '명' },
        { k: '참고 링크', v: c.link || '없음' },
      ],
      ways: Object.keys(W).map((k) => this.chip(W[k], s.way === k, () => this.set({ ...this.clear, way: k }))),
      isDone: s.way === 'done',
      isMerge: s.way === 'merge',
      isClose: s.way === 'close',
      found: src.map(([id, t]) => this.chip(t, s.pickId === id, () => this.set({ pickId: id }))),
      why: ['장소를 찾지 못함', '누군가 사는 집'].map((k) => this.chip(k, s.why === k, () => this.set({ why: k }))),
      setQ: (e) => this.set({ q: e.target.value, pickId: null }),
      start: () =>
        this.set({
          list: s.list.map((x) => (x.id === c.id ? { ...x, on: true } : x)),
          f: 'all',
          msg: c.t + ': 찾기 시작했어요.',
        }),
      goText: s.way === 'merge' ? '합치기' : c.n + '명에게 알리고 끝내기',
      go: () => {
        const R = RT.load(),
          tell = (st, col, x) => {
            if (R.mine.includes(c.id))
              RT.save({
                mine: R.mine.filter((i) => i !== c.id),
                rend: [{ t: c.t, sc: c.sc, st, c: col }, ...R.rend],
                news: [{ at: '방금', ...x }, ...R.news],
                un: 1,
              });
          };
        if (s.way === 'done' && s.pickId)
          (RT.save({
            fby: {
              ...R.fby,
              [s.pickId]:
                c.who ||
                { 1: '민지', 2: '수영', 3: '하린', 4: '도현', 5: '겨울바다', 6: '여름밤', 7: '민지', 8: '도현' }[
                  c.id
                ] ||
                '수영',
            },
          }),
          0) ||
            tell('지도에 올렸어요', '#1b7049', {
              t: '찾아 달라고 한 장소를 지도에 올렸어요',
              n: PL.find((p) => p[0] === s.pickId)[1],
              p: 'place',
              pid: s.pickId,
            });
        if (s.way === 'close' && s.why)
          tell('찾지 못했어요', '#5f6670', { t: '‘' + c.t + '’ 찾기 요청을 마쳤어요', n: s.why, p: '/' });
        if (s.way === 'merge' && s.pickId && R.mine.includes(c.id))
          RT.save({ mine: [...R.mine.filter((i) => i !== c.id && i !== s.pickId), s.pickId] });
        if (s.way === 'done')
          return s.pickId
            ? this.done(
                c.id,
                c.t + ': ‘' + PL.find((p) => p[0] === s.pickId)[1] + '’ 지도에 올렸다고 ' + c.n + '명에게 알렸어요.',
              )
            : this.set({ err: '올린 장소를 골라 주세요.' });
        if (s.way === 'merge')
          return s.pickId
            ? this.done(c.id, '고른 요청으로 합쳤어요.', (l) =>
                l.map((x) => (x.id === s.pickId ? { ...x, n: x.n + c.n } : x)),
              )
            : this.set({ err: '합칠 요청을 골라 주세요.' });
        return s.why
          ? this.done(c.id, c.t + ': 닫고 ' + c.n + '명에게 알렸어요.')
          : this.set({ err: '닫는 까닭을 골라 주세요.' });
      },
    };
  }
  componentDidMount() {
    const KS = { list: 'a22' };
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
