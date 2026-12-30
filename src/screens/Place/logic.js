import { Component } from 'react';
import * as img from '../../data/images.js';
import RT from '../../lib/store.js';

export default class PlaceLogic extends Component {
  state = { tp: false, rp: false, why: '', rpt: '', so: false, more: false };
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
  glint(k) {
    clearTimeout(this._g);
    this.setState({ sp: 0 });
    setTimeout(() => this.setState({ sp: k }), 0);
    this._g = setTimeout(() => this.setState({ sp: 0 }), 1100);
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
    for (const [k, n, g] of [['rv', 3, R.pid]]) {
      const P = this.page(k, o[k], n, g);
      out[k] = P.l;
      out['P' + k] = P;
    }
    return out;
  }
  vals0() {
    const R = RT.load(),
      s = this.state;
    const p = RT.places().find((x) => x.id === R.pid) || RT.places()[0],
      v = RT.view(p),
      has = R.lists.some((l) => l.ps.includes(p.id)),
      rs = R.reviews.filter((r) => r.p === p.id).sort((a, b) => (b.day < a.day ? -1 : 1)),
      avg = rs.length ? (rs.reduce((a, r) => a + r.star, 0) / rs.length).toFixed(1) : '';
    const RS = ['없어졌어요', '들어갈 수 없어요', '위치가 달라요', '쉬는 날이 달라요', '작품이 달라요'],
      cd = p.cd && p.cs && !p.cs.startsWith('2022') ? p.cd : '아직 몰라요';
    const put = (t) => {
      const l = t.it.filter((x) => x.d === 1);
      return { it: [...t.it, { d: 1, tm: '', p: p.id, n: '', x: '', i: '' }] };
    };
    return {
      nav: this.nav(R),
      msg: s.msg || '',
      err: s.err || '',
      toR: () => RT.save({ ct: 'R' }),
      phh: v.img ? '380px' : '200px',
      p: v,
      t: v.t,
      a: v.a,
      sv: has,
      nsv: !has,
      svt: has ? '저장됨' : '저장',
      notice: p.m,
      cap: v.img ? '임시로 넣은 사진이에요' : '아직 올라온 사진이 없어요',
      sp: !!s.sp,
      pc: s.sp ? 'popped' : '',
      save: () => {
        const on = RT.toggle(p.id);
        if (on) this.glint(1);
        this.set({ msg: on ? '가고 싶은 곳에 저장했어요.' : '저장을 풀었어요.' });
      },
      cd,
      cm: p.cm && cd !== '아직 몰라요' ? p.cm : '없음',
      last: rs.length ? RT.md(rs[0].day) : '없음',
      dr: v.sl,
      pkt: p.pk && p.pk.length ? '약 ' + p.pk[0][1] + 'm' : '1km 안에 없음',
      pk: !!(p.pk && p.pk.length),
      pks: (p.pk || []).map((x) => ({ t: x[0], d: '직선거리 약 ' + x[1] + 'm' })),
      ...(() => {
        const A = p.w
            .map((x) => [RT.work(x[0]), x[1]])
            .filter((x) => x[0])
            .sort((a, b) => (b[1] ? 2 : 0) + (b[0][3] ? 1 : 0) - (a[1] ? 2 : 0) - (a[0][3] ? 1 : 0)),
          N = A.length > 6 ? 5 : 6,
          H = A.slice(0, N),
          Q = A.slice(N),
          [w, r] = A.find((x) => x[0][0] === s.w) || A[0],
          q = RT.wview(w),
          c = p.sc
            .filter((x) => x[0] === w[0])
            .map((x) => x[1])
            .join(' / '),
          on = !!s.sc,
          pick = (id) => this.setState({ w: id, sc: false }),
          inQ = Q.some((x) => x[0] === w);
        return {
          wn: A.length,
          wks: H.map(([x]) => ({ ...this.chip(x[1], x === w, () => pick(x[0])), on: x === w ? 'true' : 'false' })),
          more: Q.length > 0,
          moreT: '다른 작품 ' + Q.length + '편',
          opts: Q.map(([x]) => ({ v: String(x[0]), t: x[1] })),
          sv2: inQ ? String(w[0]) : '',
          pickS: (e) => e.target.value && pick(+e.target.value),
          sb: this.chip('', inQ),
          y: {
            y: w[3] || '',
            ny: !w[3],
            t: w[1],
            k: w[2] + (w[3] ? ', ' + w[3] : ''),
            img: q.img,
            no: !q.img,
            open: q.open,
            a: r ? '장면을 실제로 촬영한 곳이에요.' : '작품에 나온 곳이에요.',
            has: !!c,
            ns: !c,
            sc: c,
            on,
            ex: on ? 'true' : 'false',
            gl: on ? '접기' : '눌러서 보기',
            rt: on ? '180deg' : '0deg',
            go: () => this.setState({ sc: !on }),
          },
        };
      })(),
      ...(() => {
        const rad = Math.PI / 180,
          km = (q) => {
            const a = +p.la * rad,
              b = +q.la * rad,
              u = Math.sin((b - a) / 2),
              v2 = Math.sin(((+q.lo - +p.lo) * rad) / 2);
            return 12742 * Math.asin(Math.sqrt(u * u + Math.cos(a) * Math.cos(b) * v2 * v2));
          };
        const N =
          p.v === 'EXACT'
            ? RT.places()
                .filter((q) => q.id !== p.id && q.v === 'EXACT' && q.la)
                .map((q) => [q, km(q)])
                .sort((a, b) => a[1] - b[1])
                .slice(0, 2)
            : [];
        return {
          nrOn: N.length > 0,
          nr: N.map(([q, d]) => ({
            t: q.t,
            a: q.a.split(' ').slice(1, 3).join(' '),
            d: '직선거리 약 ' + (d < 1 ? Math.max(10, Math.round(d * 100) * 10) + 'm' : Math.round(d) + 'km'),
            img: RT.view(q).img || '',
            go: () => {
              RT.save({ pid: q.id });
              this.setState({ w: 0, sc: false, ra: false, msg: '' });
              try {
                window.scrollTo(0, 0);
              } catch (e) {}
            },
          })),
          rvm: false,
          rvl: s.ra ? '접기' : '더보기',
          rvGo: () => this.setState({ ra: !s.ra }),
        };
      })(),
      rvn: rs.length ? avg + ' (' + rs.length + ')' : '아직 없어요',
      rvc: '리뷰 ' + rs.length + '개',
      avg: avg || '없음',
      norv: !rs.length,
      rv: rs.map((r) => ({
        im: r.ph ? img.pier : { 5: img.coastA, 2: img.coastB }[r.id] || '',
        who: r.me ? R.me : r.who,
        a: (r.me ? R.me : r.who)[0],
        d: RT.md(r.day) + ' 방문' + (r.ed ? ', 수정됨' : '') + (r.me ? ', 내 리뷰' : ''),
        star: r.star,
        stars: this.stars(r.star),
        tg: [r.look, ...r.tags].map((t) => ({ t })),
        txt: r.txt,
        ph: !!r.ph,
      })),
      way: 'https://map.naver.com/p/search/' + encodeURIComponent(p.v === 'EXACT' ? p.t : p.a),
      ok: v.c,
      so: !!s.so,
      soT: s.so ? '출처 닫기' : '출처 보기',
      soGo: () => this.set({ so: !s.so }),
      sos: p.so.map((x) => ({
        u: /^http/.test(x[0]) ? x[0] : 'https://www.google.com/search?q=' + encodeURIComponent(x[0]),
        h: x[0].replace(/^https?:\/\/(www\.)?/, '').split('/')[0],
        k: x[1],
      })),
      tpOn: !!s.tp,
      tpGo: () => this.set({ tp: !s.tp, rp: false }),
      tps: R.trips
        .filter((t) => !t.del_ && !t.pend && RT.gap(t.s) >= 0)
        .map((t) => ({
          t: t.t,
          d: t.it.some((x) => x.p === p.id) ? '담겨 있어요' : RT.span(t),
          go: () => {
            if (t.it.some((x) => x.p === p.id)) return this.set({ tp: false, msg: '이미 ‘' + t.t + '’에 있어요.' });
            RT.trip(t.id, put);
            RT.save({ tid: t.id });
            this.set({ tp: false, msg: '‘' + t.t + '’ 1일차에 담았어요.' });
          },
        })),
      tpNew: () => {
        RT.newTrip({ t: (p.t + ' 여행').slice(0, 20), it: [{ d: 1, tm: '10:00', p: p.id, n: '', x: '', i: '' }] });
        this.set({ tp: false, msg: '새 여행을 만들어 담았어요. 내 여행에서 날짜를 바꿔 주세요.' });
      },
      write: () => RT.save({ rid: 0 }),
      rpOn: !!s.rp,
      rpGo: () => this.set({ rp: !s.rp, tp: false }),
      rpX: () => this.set({ rp: false }),
      rps: RS.map((x) => this.chip(x, s.why === x, () => this.set({ why: x }))),
      rpt: s.rpt,
      setRpt: (e) => this.setState({ rpt: e.target.value }),
      rpSend: () => {
        if (!s.why) return this.set({ err: '다른 점을 골라 주세요.' });
        this.put(
          { a24: [...R.a24, { id: Date.now(), t: p.t, why: s.why, note: s.rpt.trim(), sent: '오늘', ago: 0, s: p.s }] },
          { rp: false, why: '', rpt: '', msg: '알려 주셔서 고마워요. 확인하고 고칠게요.' },
        );
      },
      share: () => {
        RT.copy(p.t + ', Re:There');
        this.set({ msg: '링크를 복사했어요.' });
      },
    };
  }
}
