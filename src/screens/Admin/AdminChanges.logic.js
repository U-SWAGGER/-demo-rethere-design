import { Component } from 'react';
import { adminStore as RT } from '../../lib/store.js';

export default class AdminChangesLogic extends Component {
  clear = {};
  state = RT.ad(26, { list: [], log: [], sel: 36, q: '' }, { list: 'places', log: 'a26' });

  set(o) {
    const KS = { log: 'a26' };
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
      q = s.q.trim(),
      n = (id) => s.log.filter((e) => e.p === id).length;
    const shown = s.list.filter((x) => (q ? x.t.includes(q) : n(x.id))),
      v = this.base(shown, (x) => ({
        t: x.t,
        r: n(x.id) ? n(x.id) + '번' : '',
        b: n(x.id) ? '마지막: ' + s.log.find((e) => e.p === x.id).at : '변경한 적 없음',
      })),
      c = s.list.find((x) => x.id === s.sel),
      log = s.log.filter((e) => e.p === c.id);
    const undo = (e) => {
      RT.undo(e);
      this.set({
        log: [
          { id: Date.now(), p: e.p, f: e.f, b: log.find((x) => x.f === e.f).a, a: e.b, who: '수영', at: '방금' },
          ...s.log,
        ],
        msg: e.f + ': 이전 값으로 되돌렸어요. 되돌린 것도 이력에 남아요.',
      });
    };
    return {
      ...v,
      cur: { ...c, sub: c.a },
      has: true,
      q: s.q,
      setQ: (e) => this.set({ q: e.target.value }),
      empty: !log.length,
      found: q
        ? shown.length
          ? shown.length + '곳'
          : '그런 이름의 장소가 없어요.'
        : '변경한 적이 있는 ' + shown.length + '곳',
      log: log.map((e) => {
        const last = log.find((x) => x.f === e.f),
          lock = e.f === '위치 공개' || e.f === '안내',
          same = last.a === e.b;
        return {
          ...e,
          can: !lock && !same,
          no: lock ? '되돌릴 수 없어요. 장소 자료에서 새로 바꿔요.' : same ? '지금 값과 같아요.' : '',
          undo: () =>
            last.id === e.id
              ? undo(e)
              : this.set({
                  ask: {
                    t: '그 뒤에 또 고쳤어요. 그래도 되돌릴까요?',
                    b: '지금 값 ‘' + last.a + '’ 대신 ‘' + e.b + '’(으)로 바뀌어요.',
                    y: '되돌리기',
                    yes: () => undo(e),
                    no: () => this.set({}),
                  },
                }),
        };
      }),
    };
  }
  componentDidMount() {
    const KS = { list: 'places', log: 'a26' };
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
          p = RT.places().find((x) => (x.id === c.id && true) || x.t === c.t);
        return {
          toEdit: () => p && RT.save({ ap: p.id }),
          toPlace: () => p && RT.save({ pid: p.id }),
          toUser: () => RT.save({ au: c.who || '' }),
        };
      })(),
    };
  }
}
