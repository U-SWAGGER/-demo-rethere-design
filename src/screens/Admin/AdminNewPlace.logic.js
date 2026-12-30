import { Component } from 'react';
import { adminStore as RT } from '../../lib/store.js';

export default class AdminNewPlaceLogic extends Component {
  blank = {
    wid: null,
    nw: false,
    wq: '',
    kind: '드라마',
    rel: '',
    pn: '',
    lv: 'EXACT',
    pa: '',
    pm: '',
    ty: '명소',
    st: '모름',
    la: '',
    lo: '',
    ctr: null,
    z: 1.5,
    ft: '',
    sd: '',
    ep: '',
    src: [],
    su: '',
    sk: '공식',
    rq: [],
    ok: null,
    errS: '',
  };
  state = {
    ...{
      wid: null,
      nw: false,
      wq: '',
      kind: '드라마',
      rel: '',
      pn: '',
      lv: 'EXACT',
      pa: '',
      pm: '',
      ty: '명소',
      st: '모름',
      la: '',
      lo: '',
      ctr: null,
      z: 1.5,
      ft: '',
      sd: '',
      ep: '',
      src: [],
      su: '',
      sk: '공식',
      rq: [],
      ok: null,
      errS: '',
    },
    nw: true,
    wq: '갯마을 차차차',
    rel: '2021-08-28',
    ft: '실제 촬영',
    sd: '오징어 동상 옆 계단에서 만난 장면',
    ep: '4',
    rq: [1],
  };
  clear = {};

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
    const SL = {
      자유: '방문 가능',
      '유료·예약': '방문 가능 (유료·예약)',
      사유지: '사유지',
      통제: '통제',
      불가: '방문 불가',
      모름: '확인 중',
      '없어진 촬영지': '없어진 촬영지',
    };
    const WK = RT.works(),
      RQ = RT.load().a22.map((q) => [q.id, q.t, q.sc, q.n]),
      FT = ['실제 촬영', '세트', '배경지'];
    const CF = [
        [492.448843, 460.5031593],
        [166.3455128, 1.8669697],
        [-0.7884659, -208.8473659],
        [-0.5218784, -1.8012371],
        [0.0348764, -0.9620005],
      ],
      PT = [
        ['BBQ 종로본점 (문 닫음)', 37.56853, 126.98657],
        ['감고당길', 37.577861, 126.982358],
        ['건국대학교', 37.5425241, 127.073699],
        ['경복궁', 37.5806736, 126.976952],
        ['경원재 바이 워커힐', 37.391611, 126.63723],
        ['계명대학교 대명캠퍼스', 35.85427, 128.580543],
        ['계명한학촌', 35.8555794, 128.484165],
        ['고산정', 36.767715, 128.892121],
        ['광화문', 37.575923, 126.976897],
        ['구 서도역', 35.490738, 127.329307],
        ['그랜드 워커힐 서울', 37.555208, 127.111341],
        ['나주영상테마파크', 34.979823, 126.60098],
        ['넓은들 학원농장', 35.37545, 126.542953],
        ['대학로', 37.582205, 127.00189],
        ['덕성여자대학교', 37.65247, 127.01583],
        ['덕수궁 돌담길', 37.565924, 126.97501],
        ['드림파크', 37.574796, 126.654209],
        ['롯데월드몰', 37.512599, 127.102714],
        ['만휴정', 36.41043, 128.9099],
        ['모카책방 벽화', 37.542826, 127.05326],
        ['문화공감수정', 35.125713, 129.042622],
        ['발왕산 관광케이블카', 37.642873, 128.680066],
        ['사근용답간인도교', 37.562502, 127.05006],
        ['삼릉숲', 35.798733, 129.208281],
        ['삼양라운드힐', 37.723053, 128.719629],
        ['선샤인스튜디오', 36.102539, 127.10657],
        ['송현근린공원', 37.479176, 126.640268],
        ['신촌벽화터널', 37.560188, 126.94127],
        ['쌈지길', 37.574295, 126.98487],
        ['아이즈빌아울렛', 37.521801, 126.70363],
        ['안성 석남사', 36.939541, 127.306754],
        ['안양 동편마을', 37.407881, 126.971295],
        ['연세대학교 연희관', 37.5637563, 126.937546],
        ['영진해변', 37.8691601, 128.8365243],
        ['옛 신촌역사', 37.5595153, 126.9428133],
        ['운보의 집', 36.692197, 127.5651],
        ['운현궁 양관', 37.576111, 126.987749],
        ['월정사 전나무 숲길', 37.731998, 128.599855],
        ['윤보선길', 37.577559, 126.98376],
        ['이화벽화마을', 37.578224, 127.008009],
        ['인사동길', 37.573114, 126.9862],
        ['인천아트플랫폼', 37.472906, 126.62001],
        ['자유공원', 37.4752537, 126.621846],
        ['자작나무이야기', 37.57864, 126.98183],
        ['제물포구락부', 37.474586, 126.622487],
        ['중앙고등학교', 37.584081, 126.986846],
        ['지노카페', 37.800985, 126.686346],
        ['청라호수공원', 37.533275, 126.63381],
        ['포스코타워송도', 37.389269, 126.64424],
        ['한미서점', 37.472555, 126.63665],
        ['한옥카페 선운각', 37.6549982, 126.999365],
        ['합천영상테마파크', 35.5489346, 128.072475],
        ['화왕산성', 35.546106, 128.537389],
        ['황매산성', 35.486018, 127.97475],
      ];
    const xy = (la, lo) => {
      const a = lo - 128,
        b = la - 36.5,
        f = [1, a, b, a * b, b * b];
      return [0, 1].map((i) => f.reduce((s, q, k) => s + q * CF[k][i], 0));
    };
    const ll = (x, y) => {
      let la = 36.5,
        lo = 128;
      for (let k = 0; k < 12; k++) {
        const [X, Y] = xy(la, lo);
        lo += (x - X) / 166.35;
        la -= (y - Y) / 208.85;
      }
      return [la, lo];
    };
    const map = (la, lo, ctr, z, set) => {
      const ok = la !== '' && lo !== '' && +la > 32 && +la < 39.5 && +lo > 124 && +lo < 132.5,
        W = 800 / z,
        H = W * 0.47,
        [cx, cy] = ctr ? ctr : [400, 420],
        x0 = cx - W / 2,
        y0 = cy - H / 2,
        px = (v) => v.toFixed(2) + '%',
        p = ok ? xy(+la, +lo) : [0, 0];
      return {
        la,
        lo,
        on: ok,
        w: px((800 / W) * 100),
        h: px((900 / H) * 100),
        l: px((-x0 / W) * 100),
        t: px((-y0 / H) * 100),
        x: px(((p[0] - x0) / W) * 100),
        y: px(((p[1] - y0) / H) * 100),
        near: PT.map(([t, a, o]) => {
          const q = xy(a, o);
          return {
            t,
            x: px(((q[0] - x0) / W) * 100),
            y: px(((q[1] - y0) / H) * 100),
            i: q[0] > x0 && q[0] < x0 + W && q[1] > y0 && q[1] < y0 + H,
            far: !ok || Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.5,
          };
        }).filter((q) => q.i && q.far),
        put: (e) => {
          const r = e.currentTarget.getBoundingClientRect(),
            q = ll(x0 + ((e.clientX - r.left) / r.width) * W, y0 + ((e.clientY - r.top) / r.height) * H);
          set({ la: q[0].toFixed(7), lo: q[1].toFixed(7), ctr: [cx, cy] });
        },
        setLa: (e) => set({ la: e.target.value, ctr: null }),
        setLo: (e) => set({ lo: e.target.value, ctr: null }),
        zin: () => set({ z: Math.min(z * 2, 24), ctr: ok ? p : [cx, cy] }),
        zout: () => set({ z: Math.max(z / 2, 1.5), ctr: [cx, cy] }),
        home: () => set(ok ? { ctr: p } : { ctr: [400, 420], z: 1.5 }),
      };
    };

    const s = this.state,
      w = WK.find((x) => x[0] === s.wid),
      name = w ? w[1] : s.nw ? s.wq.trim() : '',
      kind = w ? w[2] : s.kind,
      ex = s.lv === 'EXACT',
      q = s.wq.trim();
    const on = (k) => (e) => this.set({ [k]: e.target.value }),
      pk = (k, l, f) => l.map((x) => this.chip(f ? f[x] : x, s[k] === x, () => this.set({ [k]: x })));
    const mine = name ? RQ.filter((r) => r[1] === name) : [],
      sel = mine.filter((r) => s.rq.includes(r[0])),
      n = sel.reduce((a, r) => a + r[3], 0),
      off = s.src.filter((x) => x.k === '공식').length;
    const mp = map(s.la, s.lo, s.ctr || (+s.la && +s.lo ? xy(+s.la, +s.lo) : null), s.z, (o) => this.set(o)),
      P0 = s.pn.trim(),
      dup =
        P0.length > 1 &&
        [...PT, ...RT.load().np.map((p) => [p.t])].find((p) => p[0].replace(/\s/g, '') === P0.replace(/\s/g, ''));
    const area = /[동가읍면리]$/.test(s.pa.trim()),
      okk = [
        ['작품', !!name && (!!w || /^\d{4}-\d\d-\d\d$/.test(s.rel.trim()))],
        ['장소 이름과 주소', !!P0 && !dup && (ex ? !!s.pa.trim() : area)],
        [ex ? '지도 핀' : '안내', ex ? mp.on : !!s.pm.trim()],
        ['장면', !!s.ft && !!s.sd.trim()],
        ['확인한 자료', s.src.length > 0],
      ];
    const left = okk.filter((x) => !x[1]);
    const pick = (o, t) => this.set({ ...o, rq: RQ.filter((r) => r[1] === t).map((r) => r[0]) });
    const V = {
      form: !s.ok,
      okOn: !!s.ok,
      okT: (s.ok || {}).t || '',
      okB: (s.ok || {}).b || '',
      err: s.err || '',
      errS: s.errS,
      mp,
      wOn: !!name && (!!w || s.nw),
      wPick: !w && !s.nw,
      isNew: s.nw,
      wName: name,
      wSub: w ? w[2] + (w[3] ? ', ' + w[3] : '') : '새 작품',
      wOff: () => this.set({ wid: null, nw: false, wq: '', rq: [] }),
      wq: s.wq,
      setWq: on('wq'),
      wf: !q
        ? []
        : WK.filter((x) => x[1].includes(q))
            .slice(0, 5)
            .map((x) => ({
              t: x[1],
              y: x[2] + (x[3] ? ', ' + x[3] : ''),
              add: () => pick({ wid: x[0], nw: false }, x[1]),
            })),
      wNew: !!q && !WK.some((x) => x[1] === q),
      mkNew: () => pick({ nw: true, wid: null }, q),
      kinds: pk('kind', ['드라마', '영화']),
      rel: s.rel,
      setRel: on('rel'),
      pn: s.pn,
      setPn: on('pn'),
      dup: dup ? '‘' + dup[0] + '’은(는) 이미 올린 장소예요.' : '',
      lvs: pk('lv', ['EXACT', 'AREA_ONLY'], { EXACT: '정확히 공개', AREA_ONLY: '동네까지만' }),
      ex,
      nx: !ex,
      paL: ex ? '주소' : '동 이름까지의 주소',
      paH: ex ? '도로명 주소' : '예: 서울특별시 종로구 평창동',
      pa: s.pa,
      setPa: on('pa'),
      pm: s.pm,
      setPm: on('pm'),
      types: pk('ty', ['명소', '카페', '식당', '숙박']),
      sts: pk('st', Object.keys(SL), SL),
      fts: pk('ft', FT),
      sd: s.sd,
      sdn: s.sd.length,
      setSd: on('sd'),
      tv: kind === '드라마',
      ep: s.ep,
      setEp: on('ep'),
      srcs: s.src.map((x, i) => ({ ...x, cut: () => this.set({ src: s.src.filter((_, k) => k !== i) }) })),
      su: s.su,
      setSu: (e) => this.set({ su: e.target.value, errS: '' }),
      sks: pk('sk', ['공식', '언론', '비공식']),
      off,
      addS: () => {
        const u = s.su.trim();
        if (!/^https?:\/\/\S+\.\S+$/.test(u))
          return this.set({ errS: '자료의 주소를 https://로 시작하게 적어 주세요.' });
        if (s.src.some((x) => x.u === u)) return this.set({ errS: '이미 더한 자료예요.' });
        this.set({ src: [...s.src, { u, k: s.sk }], su: '', errS: '' });
      },
      todo: okk.map(([t, y]) => ({
        t,
        s: y ? '됐어요' : '아직',
        c: y ? '#17191c' : '#5f6670',
        b: y ? '#1b7049' : '#8a9099',
        f: y ? '#1b7049' : 'transparent',
      })),
      rqOn: mine.length > 0,
      rqs: mine.map((r) => {
        const y = s.rq.includes(r[0]);
        return {
          t: r[2],
          n: r[3],
          on: y,
          bg: y ? '#17191c' : '#ffffff',
          bd: y ? '#17191c' : '#8a9099',
          flip: () => this.set({ rq: y ? s.rq.filter((x) => x !== r[0]) : [...s.rq, r[0]] }),
        };
      }),
      add: () => {
        const R = RT.load(),
          id = Date.now(),
          wid = w ? w[0] : id + 1;
        const FQ = R.a22.find((q) => s.rq.includes(q.id));
        RT.save({
          pid: id,
          ...(FQ
            ? {
                fby: {
                  ...R.fby,
                  [id]:
                    FQ.who ||
                    { 1: '민지', 2: '수영', 3: '하린', 4: '도현', 5: '겨울바다', 6: '여름밤', 7: '민지', 8: '도현' }[
                      FQ.id
                    ] ||
                    '수영',
                },
              }
            : {}),
          np: [
            {
              id,
              t: P0,
              a: s.pa.trim(),
              s: s.st,
              c: off >= 2,
              o: off > 0,
              v: s.lv,
              m: s.pm.trim(),
              la: ex ? s.la : '',
              lo: ex ? s.lo : '',
              cd: '',
              cs: '',
              cm: '',
              w: [[wid, s.ft]],
              sc: [[wid, s.sd.trim()]],
              so: s.src.map((x) => [x.u, x.k]),
              pk: [],
            },
            ...R.np,
          ],
          ...(w ? {} : { nw: [[wid, name, s.kind, s.rel.slice(0, 4)], ...R.nw] }),
          a22: R.a22.filter((q) => !s.rq.includes(q.id)),
          ...(R.mine.some((i) => s.rq.includes(i))
            ? {
                mine: R.mine.filter((i) => !s.rq.includes(i)),
                rend: [
                  ...R.a22
                    .filter((q) => R.mine.includes(q.id) && s.rq.includes(q.id))
                    .map((q) => ({ t: q.t, sc: q.sc, st: '지도에 올렸어요', c: '#1b7049' })),
                  ...R.rend,
                ],
                news: [
                  { t: '찾아 달라고 한 장소를 지도에 올렸어요', n: P0, p: 'place', pid: id, at: '방금' },
                  ...R.news,
                ],
                un: 1,
              }
            : {}),
        });
      },
      goT: n ? '올리고 ' + n + '명에게 알리기' : '지도에 올리기',
      go: () =>
        left.length
          ? this.set({ err: '아직 채우지 않은 것이 있어요: ' + left.map((x) => x[0]).join(', ') })
          : this.set({
              ...(this._add(), {}),
              ok: {
                t: P0 + ', 지도에 올렸어요',
                b:
                  '‘' +
                  name +
                  '’ 촬영지로 이었어요.' +
                  (n ? ' 기다리던 ' + n + '명에게도 알렸어요.' : '') +
                  (off >= 2 ? ' 공식 자료가 2건이라 확인 아이콘도 붙었어요.' : ''),
              },
            }),
      again: () => this.set({ ...this.blank }),
    };
    this._add = V.add;
    return V;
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
