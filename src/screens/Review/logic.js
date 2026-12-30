import { Component } from 'react';
import RT from '../../lib/store.js';

export default class ReviewLogic extends Component {
  state = { f: {}, ph: [], sw: false, q: '' };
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
    const ALL = RT.places(),
      ed = R.rid && R.reviews.find((r) => r.id === R.rid),
      p = ALL.find((x) => x.id === (ed ? ed.p : R.pid)) || ALL[0],
      v = RT.view(p),
      pt = R.trips.find(
        (x) => !x.del_ && !x.pend && RT.gap(RT.add(x.s, x.days - 1)) < 0 && x.it.some((y) => y.p === p.id),
      ),
      c = {
        day: pt ? RT.add(pt.s, pt.it.find((y) => y.p === p.id).d - 1) : '2026-12-28',
        wk: null,
        star: 0,
        look: '',
        tags: [],
        txt: '',
        ...(ed ? { day: ed.day, star: ed.star, look: ed.look, tags: ed.tags, txt: ed.txt } : {}),
        ...s.f,
      },
      set = (o) => this.set({ f: { ...s.f, ...o } });
    const WS = p.w
        .slice(0, 5)
        .map((x) => (RT.work(x[0]) || [])[1])
        .filter(Boolean),
      wk = c.wk === null ? WS.slice(0, 1) : c.wk,
      NO = '작품을 보지 않고 갔어요',
      tg = (l, x) => (l.includes(x) ? l.filter((y) => y !== x) : [...l, x]),
      q = s.q.trim(),
      T = R.trips.find(
        (t) => !t.del_ && !t.pend && t.it.some((x) => x.p === p.id) && c.day >= t.s && c.day <= RT.add(t.s, t.days - 1),
      );
    const O = (t, on, go) => ({
      t,
      ...this.ck(on),
      go,
      bd: on ? '#241f1a' : '#bfae9d',
      sh: on ? 'inset 0 0 0 1px #241f1a' : 'none',
      r: on ? 'inset 0 0 0 5px #241f1a' : 'none',
      rb: on ? '#241f1a' : '#6a5c50',
    });
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      p: v,
      t: v.t,
      ad: v.a,
      tr: T ? T.t + '에서 다녀온 곳' : '일정에 없던 곳이에요',
      h: ed ? '리뷰 고치기' : '다녀온 이야기 남기기',
      day: c.day,
      setDay: (e) => set({ day: e.target.value }),
      wks: [...WS, NO].map((t) =>
        O(t, t === NO ? !wk.length : wk.includes(t), () => set({ wk: t === NO ? [] : tg(wk, t) })),
      ),
      st: [1, 2, 3, 4, 5].map((i) => ({
        l: i + '점',
        f: i <= c.star ? '#241f1a' : 'none',
        s: i <= c.star ? '#241f1a' : '#b7a696',
        go: () => set({ star: i }),
      })),
      looks: ['그대로예요', '달라졌어요', '없어졌어요', '위치가 잘못됐어요', '기타'].map((t) =>
        O(t, c.look === t, () => set({ look: t })),
      ),
      tags: ['찾아가기 쉬워요', '주차가 편해요', '사진 찍기 좋아요', '분위기가 좋아요'].map((t) =>
        O(t, c.tags.includes(t), () => set({ tags: tg(c.tags, t) })),
      ),
      txt: c.txt,
      n: c.txt.length + ' / 500자',
      setTxt: (e) => set({ txt: e.target.value }),
      phs: s.ph.map((u, i) => ({ u, x: () => this.set({ ph: s.ph.filter((_, j) => j !== i) }) })),
      pn: s.ph.length + ' / 4',
      full: s.ph.length < 4,
      pick: (e) => {
        const f = [...e.target.files].slice(0, 4 - s.ph.length).map((x) => URL.createObjectURL(x));
        this.set({ ph: [...s.ph, ...f] });
      },
      sw: !!s.sw,
      swGo: () => this.set({ sw: !s.sw, q: '' }),
      q: s.q,
      setQ: (e) => this.setState({ q: e.target.value }),
      swl: ALL.filter((x) => (q ? x.t.includes(q) : R.lists[0].ps.includes(x.id)))
        .slice(0, 6)
        .map((x) => ({
          ...RT.view(x),
          go: () => {
            RT.save({ pid: x.id, rid: 0 });
            this.set({ sw: false, f: {}, ph: [] });
          },
        })),
      go: ed ? '고친 내용 올리기' : '모두에게 공개하고 올리기',
      send: (e) => {
        const x =
          !c.day || c.day > RT.TODAY
            ? '방문한 날을 오늘이나 그 전으로 골라 주세요.'
            : !c.star
              ? '별점을 골라 주세요.'
              : !c.look
                ? '지금 모습을 골라 주세요.'
                : '';
        if (x) {
          e.preventDefault();
          return this.set({ err: x });
        }
        const o = {
            p: p.id,
            me: 1,
            tr: T ? T.id : 0,
            day: c.day,
            star: c.star,
            look: c.look,
            tags: c.tags,
            txt: c.txt.trim(),
          },
          id = Date.now(),
          rs = ed ? R.reviews.map((r) => (r.id === ed.id ? { ...r, ...o, ed: 1 } : r)) : [{ id, ...o }, ...R.reviews],
          q18 =
            c.look === '그대로예요'
              ? R.a18
              : [
                  ...R.a18,
                  {
                    id,
                    t: p.t,
                    ans: c.look,
                    note: '',
                    txt: o.txt || '적은 글 없음',
                    day: RT.md(c.day),
                    ago: 0,
                    s: p.s,
                  },
                ];
        RT.save({ reviews: rs, a18: q18, rid: 0, done: ed ? '리뷰를 고쳤어요.' : p.t + ' 리뷰를 올렸어요.' });
      },
    };
  }
}
