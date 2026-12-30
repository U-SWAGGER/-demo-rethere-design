import { Component } from 'react';
import RT from '../../lib/store.js';

export default class PostLogic extends Component {
  state = { cx: '', rx: '', rp: 0, op: {}, mn: '' };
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

  who(n) {
    const R = RT.load(),
      C = [
        ['#e6d5c6', '#7f452e'],
        ['#dfe5d6', '#3d6146'],
        ['#eee0cf', '#7d4a20'],
        ['#e4dbdf', '#5f4a5c'],
        ['#eed9d3', '#8c3a37'],
      ],
      me = n === '수영' || n === R.me;
    const k = me ? ['#241f1a', '#f9f3eb'] : C[[...n].reduce((a, c) => a + c.charCodeAt(0), 0) % 5];
    return { w: me ? R.me : n, a: (me ? R.me : n)[0], bg: k[0], fg: k[1], mine: me };
  }
  cn(on) {
    const R = RT.load();
    return R.cms.filter((c) => c.on === on && !R.hid.includes('c' + c.id)).length;
  }
  need() {
    if (RT.load().login) return false;
    this.set({ err: '로그인하면 함께할 수 있어요.' });
    return true;
  }
  game(g) {
    const R = RT.load(),
      ALL = RT.places(),
      my = R.gv[g.id],
      did = my !== undefined,
      n = g.o.map((o, i) => o[1] + (my === i ? 1 : 0)),
      sum = Math.max(
        1,
        n.reduce((a, b) => a + b, 0),
      ),
      P = (id) => ALL.find((p) => p.id === id);
    const pick = (i) => {
      if (did && g.k === 'q') return;
      if (this.need()) return;
      const gv = { ...RT.load().gv };
      if (gv[g.id] === i) delete gv[g.id];
      else gv[g.id] = i;
      this.put({ gv });
    };
    const near = (g.k === 'q' ? [g.pid] : did ? g.o[my][2] : [])
      .map(P)
      .filter((p) => p && (did || g.k !== 'q'))
      .map((p) => {
        const v = RT.view(p),
          sv = R.lists.some((l) => l.ps.includes(p.id));
        return {
          ...v,
          sv,
          nsv: !sv,
          sl2: sv ? v.t + ', 저장됨' : v.t + ' 저장',
          save: () => {
            const on = RT.toggle(p.id);
            this.set({ msg: on ? v.t + ': 가고 싶은 곳에 저장했어요.' : v.t + ': 저장을 풀었어요.' });
          },
        };
      });
    const right = did && my === g.ans;
    return {
      id: g.id,
      q: g.q,
      B: g.k === 'b',
      Q: g.k === 'q',
      did,
      day: RT.md(g.day),
      sum: (did || sum > 1 ? sum : 0) + '명 참여',
      near,
      nearOn: near.length > 0,
      nearT: g.k === 'q' ? '그 장면을 찍은 곳' : did ? g.o[my][3] : '',
      res: !did
        ? ''
        : g.k === 'q'
          ? right
            ? '맞았어요! ' + Math.round((n[g.ans] / sum) * 100) + '%가 맞힌 문제예요.'
            : '아쉬워요. 정답은 ' + RT.j(g.o[g.ans][0], '이에요.', '예요.')
          : n[my] > 1
            ? RT.j(g.o[my][0], '을', '를') + ' 고른 사람이 나 말고 ' + (n[my] - 1) + '명 더 있어요.'
            : '첫 번째로 골랐어요!',
      cm: this.cn('g' + g.id),
      open: () => RT.save({ cid: 'g' + g.id }),
      o: g.o.map((o, i) => {
        const pc = Math.round((n[i] / sum) * 100),
          im = (o[2] || []).map((x) => P(x) && RT.view(P(x)).img).find(Boolean) || '',
          on = my === i;
        return {
          t: o[0],
          pc: pc + '%',
          did,
          on,
          img: im,
          w: did && g.k === 'b' ? Math.min(74, Math.max(26, pc)) : 50,
          op: did && !on ? '.62' : '.34',
          bar: did ? pc + '%' : '0%',
          bbg: !did ? '#f9f3eb' : i === g.ans ? '#ced9c4' : on ? '#ebcfc1' : '#e4d8cb',
          bd: did && i === g.ans ? '#3d6146' : on ? '#9a3b24' : '#bfae9d',
          ok: did && i === g.ans && g.k === 'q',
          no: did && on && i !== g.ans && g.k === 'q',
          pick: () => pick(i),
        };
      }),
    };
  }
  req(x) {
    const R = RT.load(),
      on = R.mine.includes(x.id),
      go = x.on || x.n >= RT.near;
    return {
      ...this.who(
        x.who ||
          { 1: '민지', 2: '수영', 3: '하린', 4: '도현', 5: '겨울바다', 6: '여름밤', 7: '민지', 8: '도현' }[x.id] ||
          '수영',
      ),
      t: x.t,
      sc: x.sc,
      ep: x.ep && x.ep !== '모름' ? x.ep : '',
      n: x.n,
      on,
      vb: on ? '#241f1a' : 'transparent',
      vc: on ? '#f9f3eb' : '#241f1a',
      vd: on ? '#241f1a' : '#bfae9d',
      vl: x.t + ' 장면에 투표하기, 지금 ' + x.n + '표',
      st: go ? '운영에서 확인 중' : RT.near - x.n + '표 더 모이면 확인해요',
      sc2: go ? '#7f452e' : '#51463d',
      bar: Math.min(100, (x.n / RT.near) * 100) + '%',
      bc: go ? '#8a4b32' : '#241f1a',
      cm: this.cn('r' + x.id),
      open: () => RT.save({ cid: 'r' + x.id }),
      vote: () => {
        if (this.need()) return;
        const m = RT.vote(x.id);
        this.set({ msg: m });
      },
    };
  }
  post(p) {
    const R = RT.load(),
      on = R.lk.includes(p.id),
      pl = p.p && RT.places().find((x) => x.id === p.p),
      v = pl ? RT.view(pl) : null;
    return {
      ...this.who(p.who),
      at: p.at,
      x: p.x,
      pl: !!v,
      pt: v ? v.t : '',
      img: p.ph && v ? v.img : '',
      no: false,
      ph: !!(p.ph && v && v.img),
      goP: () => v && v.open(),
      like: p.like + (on ? 1 : 0),
      lf: on ? '#b5452e' : 'none',
      lc: on ? '#b5452e' : '#241f1a',
      ll: on ? '좋아요 취소' : '좋아요',
      lk: () => {
        if (this.need()) return;
        this.put({ lk: on ? R.lk.filter((i) => i !== p.id) : [...R.lk, p.id] });
      },
      cm: this.cn('p' + p.id),
      open: () => RT.save({ cid: 'p' + p.id }),
    };
  }

  turn(k, p, s) {
    this.setState((st) => ({ pg: { ...(st.pg || {}), [k]: { p, s } } }));
  }
  page(k, l, n, s) {
    s = String(s);
    const c = (this.state.pg || {})[k],
      last = Math.max(0, Math.ceil(l.length / n) - 1),
      p = c && c.s === s ? Math.min(c.p, last) : 0,
      from = Math.max(0, Math.min(p - 2, last - 4)),
      cut = l.slice(p * n, p * n + n);
    const go = (t) => {
      if (t === p || t < 0 || t > last) return;
      this.turn(k, t, s);
      setTimeout(() => {
        const e = document.querySelector('[data-pg="' + k + '"]');
        if (!e) return;
        let b = e.parentElement;
        while (b && !/auto|scroll/.test(getComputedStyle(b).overflowY)) b = b.parentElement;
        let f = e;
        for (let i = Math.min(n, l.length - t * n); i > 0 && f.previousElementSibling; i--)
          f = f.previousElementSibling;
        const top = f.getBoundingClientRect().top;
        if (b && b !== document.body && b !== document.documentElement) {
          const r = b.getBoundingClientRect(),
            z = b.clientHeight / (r.height || 1);
          if (top < r.top) b.scrollTop += (top - r.top) * z - 14;
        } else if (top < 0) window.scrollBy(0, top - 24);
      }, 40);
    };
    return {
      l: cut,
      on: last > 0,
      po: p ? 1 : 0.3,
      no: p < last ? 1 : 0.3,
      prev: () => go(p - 1),
      next: () => go(p + 1),
      ps: Array.from({ length: Math.min(5, last + 1) }, (_, i) => {
        const t = from + i,
          on = t === p;
        return {
          t: t + 1,
          cur: on ? 'page' : 'false',
          bg: on ? '#241f1a' : 'transparent',
          c: on ? '#f9f3eb' : '#241f1a',
          go: () => go(t),
        };
      }),
    };
  }
  renderVals() {
    const o = this.vals0(),
      R = RT.load(),
      s = this.state,
      out = { ...o };
    for (const [k, n, g] of [['cs', 5, R.gid]]) {
      const P = this.page(k, o[k], n, g);
      out[k] = P.l;
      out['P' + k] = P;
    }
    return out;
  }
  vals0() {
    const R = RT.load(),
      s = this.state;
    const id = R.cid || 'g1',
      k = id[0],
      n = +id.slice(1),
      src = (k === 'g' ? R.gms : k === 'r' ? R.a22 : R.cps).find((x) => x.id === n),
      gone = !src || R.hid.includes(id),
      g = k === 'g' && src ? this.game(src) : { o: [], near: [] },
      r = k === 'r' && src ? this.req(src) : {},
      p = k === 'p' && src ? this.post(src) : {},
      all = R.cms.filter((c) => c.on === id && !R.hid.includes('c' + c.id));
    const send = (key, re) => {
      if (this.need()) return;
      const x = (s[key] || '').trim();
      if (!x) return this.set({ err: re ? '답글을 적어 주세요.' : '댓글을 적어 주세요.' });
      this.put(
        { cms: [...R.cms, { id: Date.now(), on: id, who: '수영', at: '방금', x, re }] },
        { [key]: '', rp: 0, op: re ? { ...s.op, [re]: true } : s.op },
      );
    };
    const del = (key, what) =>
        this.put(
          { hid: [...R.hid, key], rpc: R.rpc.filter((x) => x.on !== key) },
          { mn: '', msg: what + '을 지웠어요.' },
        ),
      rep = (key, why) => {
        if (this.need()) return;
        this.put(
          { rpc: [...R.rpc.filter((x) => x.on !== key), { id: Date.now(), on: key, why, ago: 0 }] },
          { mn: '', msg: '신고했어요. 운영에서 확인하고 처리할게요.' },
        );
      };
    const mn = (key, mine, what) => ({
      mnOn: s.mn === key,
      mineOn: s.mn === key && mine,
      othOn: s.mn === key && !mine,
      mnGo: () => this.set({ mn: s.mn === key ? '' : key }),
      del: () => del(key, what),
      rs: ['광고예요', '욕설이나 비난이에요', '개인정보가 있어요'].map((t) => ({ t, go: () => rep(key, t) })),
    });
    const V = (c) => {
      const w = this.who(c.who);
      return { ...w, at: c.at, x: c.x, ...mn('c' + c.id, w.mine, c.re ? '답글' : '댓글') };
    };
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      gone,
      G: k === 'g' && !gone,
      Rq: k === 'r' && !gone,
      Po: k === 'p' && !gone,
      live: !gone,
      g,
      r,
      p: { ...p, ...mn(id, p.mine, '글') },
      gd: k === 'g' && src ? (src.day === RT.TODAY ? '오늘의 한 판' : g.day + '의 한 판') : '',
      past: false,
      toToday: () => {},
      vs: !g.did,
      back: () => RT.save({ ct: k === 'g' ? 'G' : k === 'r' ? 'R' : 'P' }),
      ttl: k === 'g' ? '한 판' : k === 'r' ? '찾아 주세요' : '이야기',
      ct: '댓글 ' + all.length + '개',
      none: !all.length,
      cs: all
        .filter((c) => !c.re)
        .map((c) => {
          const L = all.filter((x) => x.re === c.id),
            op = s.op[c.id] !== undefined ? s.op[c.id] : L.length < 2;
          return {
            ...V(c),
            th: L.length > 0,
            thT: op ? '답글 접기' : '답글 ' + L.length + '개 보기',
            thGo: () => this.set({ op: { ...s.op, [c.id]: !op } }),
            rl: op ? L.map(V) : [],
            rpOn: s.rp === c.id,
            rpGo: () => this.set({ rp: s.rp === c.id ? 0 : c.id, rx: '' }),
            sendR: (e) => {
              e.preventDefault();
              send('rx', c.id);
            },
          };
        }),
      cx: s.cx,
      rx: s.rx,
      setCx: (e) => this.setState({ cx: e.target.value, err: '' }),
      setRx: (e) => this.setState({ rx: e.target.value, err: '' }),
      sendC: (e) => {
        e.preventDefault();
        send('cx', 0);
      },
      av: this.who('수영'),
    };
  }
}
