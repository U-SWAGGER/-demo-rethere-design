import { Component } from 'react';
import { adminStore as RT } from '../../lib/store.js';

export default class AdminPlacesLogic extends Component {
  clear = { d: null, lv: null, ar: null, no: null, h: null, pin: null, wq: '' };
  state = RT.ad(
    25,
    {
      list: [],
      sel: 2,
      q: '',
      f: 'all',
      tab: 1,
      z: 6,
      d: null,
      lv: null,
      ar: null,
      no: null,
      h: null,
      pin: null,
      wq: '',
    },
    { list: 'places' },
  );

  set(o) {
    const KS = {};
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
    const SL = {
      자유: '방문 가능',
      '유료·예약': '방문 가능 (유료·예약)',
      사유지: '사유지',
      통제: '통제',
      불가: '방문 불가',
      모름: '확인 중',
      '없어진 촬영지': '없어진 촬영지',
    };
    const SC = (s) =>
      s === '모름'
        ? '#6a5410'
        : s === '자유' || s === '유료·예약'
          ? '#1b7049'
          : s === '없어진 촬영지'
            ? '#5f6670'
            : '#b03a1c';
    const WK = RT.works(),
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
      F = {
        all: ['전체', () => true],
        w: ['확인 중', (x) => x.s === '모름'],
        o: ['갈 수 있음', (x) => x.s === '자유' || x.s === '유료·예약'],
        b: ['갈 수 없음', (x) => ['사유지', '통제', '불가', '없어진 촬영지'].includes(x.s)],
      };
    const shown = s.list.filter((x) => F[s.f][1](x) && x.t.includes(s.q.trim()));
    const v = this.base(shown, (x) => ({
        t: x.t,
        r: x.v !== 'EXACT' && !x.m ? '안 보임' : SL[x.s].replace(' (유료·예약)', ''),
        rc: SC(x.s),
        b: x.v === 'HIDDEN' ? '위치를 알리지 않음' : x.a,
      })),
      c = s.list.find((x) => x.id === s.sel);
    const d = s.d || { t: c.t, a: c.a, s: c.s, c: c.c },
      ed = (o) => this.set({ d: { ...d, ...o } }),
      can = c.o || c.c,
      T = Object.fromEntries(WK.map((w) => [w[0], w]));
    const lv = s.lv || c.v,
      ar = s.ar === null ? (c.v === 'AREA_ONLY' ? c.a : '') : s.ar,
      no = s.no === null ? c.m : s.no,
      LV = { EXACT: '정확히 공개', AREA_ONLY: '동네까지만', HIDDEN: '알리지 않음' };
    const put = (o, msg) => {
      RT.edit(c.id, o);
      this.set({ ...this.clear, list: s.list.map((x) => (x.id === c.id ? { ...x, ...o } : x)), msg });
    };
    const h = s.h || { cd: c.cd, cs: c.cs, cm: c.cm },
      hd = (o) => this.set({ h: { ...h, ...o } }),
      good = h.cd.trim() && h.cs.trim() && !h.cs.startsWith('2022 ') && h.cm.trim();
    const pin = s.pin || { la: c.la, lo: c.lo },
      pp = pin.la !== '' && pin.lo !== '' && +pin.la && +pin.lo ? xy(+pin.la, +pin.lo) : null;
    const mp = map(pin.la, pin.lo, pin.ctr || pp, s.z, (o) => {
      const { z, ...r } = o;
      this.set({ ...(z ? { z } : {}), pin: { ...pin, ...r } });
    });
    const W0 = (w) => ({ t: T[w[0]][1], y: T[w[0]][2] + (T[w[0]][3] ? ', ' + T[w[0]][3] : '') }),
      FF = [...FT, ''],
      wq = s.wq.trim(),
      hits = wq ? WK.filter((w) => w[1].includes(wq) && !c.w.some((x) => x[0] === w[0])).slice(0, 5) : [];
    const first = c.w[0] && T[c.w[0][0]][1];
    return {
      ...v,
      cur: {
        t: c.t,
        sub: first ? first + (c.w.length > 1 ? ' 외 ' + (c.w.length - 1) + '편' : '') : '이어진 작품 없음',
      },
      has: true,
      none: false,
      q: s.q,
      d,
      exact: c.v === 'EXACT',
      notExact: c.v !== 'EXACT',
      found: shown.length ? shown.length + '곳' : '그런 이름의 장소가 없어요.',
      tabs: ['기본 정보', '쉬는 날', '지도 핀', '작품', '위치 공개'].map((t, i) => ({
        t,
        on: s.tab === i + 1,
        ln: s.tab === i + 1 ? '#17191c' : 'transparent',
        co: s.tab === i + 1 ? '#17191c' : '#5f6670',
        pick: () => this.set({ ...this.clear, tab: i + 1 }),
      })),
      T1: s.tab === 1,
      T2: s.tab === 2,
      T3: s.tab === 3,
      T4: s.tab === 4,
      T5: s.tab === 5,
      filters: Object.keys(F).map((k) => this.chip(F[k][0], s.f === k, () => this.set({ f: k }))),
      opts: Object.keys(SL).map((k) => this.chip(SL[k], d.s === k, () => ed({ s: k }))),
      iconHelp: can ? '공식 자료로 확인한 촬영지에만 붙여요.' : '공식 자료가 없어서 붙일 수 없어요.',
      swOp: can ? 1 : 0.45,
      swBg: d.c ? '#17191c' : '#8a9099',
      swPos: d.c ? 'flex-end' : 'flex-start',
      flip: () => (can ? ed({ c: !d.c }) : this.set({ err: '공식 자료가 없어서 붙일 수 없어요.' })),
      setQ: (e) => this.set({ q: e.target.value }),
      setN: (e) => ed({ t: e.target.value }),
      setA: (e) => ed({ a: e.target.value }),
      save: () => {
        const t = d.t.trim(),
          a = d.a.trim();
        if (!t) return this.set({ err: '장소 이름을 적어 주세요.' });
        if (!a && c.v === 'EXACT') return this.set({ err: '주소를 적어 주세요.' });
        if (t === c.t && a === c.a && d.s === c.s && d.c === c.c) return this.set({ err: '바뀐 내용이 없어요.' });
        put({ t, a, s: d.s, c: d.c }, t + ': 저장했어요.');
      },
      cd: h.cd,
      cs: h.cs,
      cm: h.cm,
      setCd: (e) => hd({ cd: e.target.value }),
      setCs: (e) => hd({ cs: e.target.value }),
      setCm: (e) => hd({ cm: e.target.value }),
      days: ['연중무휴', '월요일', '화요일', '설·추석', '일정하지 않음'].map((k) => {
        const on = h.cd
            .split(',')
            .map((x) => x.trim())
            .includes(k),
          solo = ['연중무휴', '일정하지 않음'];
        return this.chip(k, on, () => {
          const l = h.cd
            .split(',')
            .map((x) => x.trim())
            .filter(Boolean);
          hd({
            cd: on
              ? l.filter((x) => x !== k).join(', ')
              : solo.includes(k)
                ? k
                : [...l.filter((x) => !solo.includes(x)), k].join(', '),
          });
        });
      }),
      cdShow: good
        ? '방문자에게 보이는 글: 쉬는 날은 ' + h.cd.trim() + ' (' + h.cm.trim() + ' 확인)'
        : '방문자에게는 아직 보이지 않아요. 쉬는 날, 확인한 자료, 확인한 달이 모두 있어야 보여요. 2022년 자료만으로는 보이지 않아요.',
      saveCd: () => {
        if (h.cd === c.cd && h.cs === c.cs && h.cm === c.cm) return this.set({ err: '바뀐 내용이 없어요.' });
        if (h.cs.trim() && !/^https?:\/\/\S+$/.test(h.cs.trim()))
          return this.set({ err: '자료의 주소를 https://로 시작하게 적어 주세요.' });
        if (h.cm.trim() && !/^20\d\d-(0[1-9]|1[0-2])$/.test(h.cm.trim()))
          return this.set({ err: '확인한 달을 2026-12처럼 적어 주세요.' });
        put({ cd: h.cd.trim(), cs: h.cs.trim(), cm: h.cm.trim() }, c.t + ': 쉬는 날을 저장했어요.');
      },
      mp,
      pinMoved: pin.la !== c.la || pin.lo !== c.lo,
      resetPin: () => this.set({ pin: null }),
      savePin: () =>
        !mp.on
          ? this.set({ err: '한국 안의 좌표를 적어 주세요.' })
          : pin.la === c.la && pin.lo === c.lo
            ? this.set({ err: '핀을 옮긴 뒤에 저장해 주세요.' })
            : put({ la: pin.la, lo: pin.lo }, c.t + ': 핀을 옮겼어요.'),
      wn: c.w.length,
      wq: s.wq,
      setWq: (e) => this.set({ wq: e.target.value }),
      wNone: !!wq && !WK.some((w) => w[1].includes(wq)),
      wl: c.w.map((w) => ({
        ...W0(w),
        f: w[1] || '미확인',
        next: () => put({ w: c.w.map((x) => (x[0] === w[0] ? [x[0], FF[(FF.indexOf(x[1]) + 1) % 4]] : x)) }, ''),
        cut: () =>
          this.set({
            ask: {
              t: '‘' + T[w[0]][1] + '’ 연결을 끊을까요?',
              b:
                '이 장소와 이어진 장면 설명과 출처도 함께 빠져요.' +
                (c.w.length === 1 ? ' 이어진 작품이 없으면 작품에서 이 장소를 찾을 수 없어요.' : ''),
              y: '연결 끊기',
              yes: () => put({ w: c.w.filter((x) => x[0] !== w[0]) }, '‘' + T[w[0]][1] + '’ 연결을 끊었어요.'),
              no: () => this.set({}),
            },
          }),
      })),
      wf: hits.map((w) => ({
        ...W0(w),
        add: () => put({ w: [[w[0], ''], ...c.w] }, '‘' + w[1] + '’ 작품을 이었어요. 촬영 구분을 골라 주세요.'),
      })),
      levels: Object.keys(LV).map((k) => this.chip(LV[k], lv === k, () => this.set({ lv: k }))),
      area: lv === 'AREA_ONLY',
      hid: lv !== 'EXACT',
      ar,
      no,
      idle: !s.ask,
      setAr: (e) => this.set({ ar: e.target.value }),
      setNo: (e) => this.set({ no: e.target.value }),
      saveLoc: () => {
        if (lv === c.v && (lv === 'EXACT' || (no === c.m && (lv === 'HIDDEN' || ar === c.a))))
          return this.set({ err: '바뀐 내용이 없어요.' });
        if (lv === 'AREA_ONLY' && !/[동가읍면리]$/.test(ar.trim()))
          return this.set({ err: '시·군·구와 동 이름까지만 적어 주세요.' });
        const yes = () =>
          put(
            {
              v: lv,
              a: lv === 'AREA_ONLY' ? ar.trim() : '',
              m: lv === 'EXACT' ? c.m : no.trim(),
              ...(lv === 'EXACT' ? {} : { la: '', lo: '' }),
            },
            c.t + ': 위치 공개를 바꿨어요.',
          );
        this.set({
          ask: {
            t: lv === 'EXACT' ? '위치를 모두에게 공개할까요?' : '위치를 숨길까요?',
            b:
              lv === 'EXACT'
                ? '지운 주소와 좌표는 돌아오지 않아서 주소와 핀을 새로 넣어야 해요.'
                : '좌표와 자세한 주소가 지워지고 되돌릴 수 없어요.' +
                  (no.trim() ? '' : ' 안내가 비어 있어 장소가 화면에서 사라져요.'),
            y: lv === 'EXACT' ? '공개하기' : '숨기기',
            yes,
            no: () => this.set({}),
          },
        });
      },
    };
  }
  componentDidMount() {
    const KS = { list: 'places' };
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
