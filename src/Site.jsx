import { Component } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Dialogs from './components/Dialogs.jsx';
import Home from './screens/Home.jsx';
import Landing from './screens/Landing.jsx';
import Works from './screens/Works.jsx';
import Work from './screens/Work.jsx';
import Place from './screens/Place.jsx';
import MapView from './screens/MapView.jsx';
import Search from './screens/Search.jsx';
import Records from './screens/Records.jsx';
import Request from './screens/Request.jsx';
import Review from './screens/Review.jsx';
import Trip from './screens/Trip.jsx';
import TripForm from './screens/TripForm.jsx';
import SharedTrip from './screens/SharedTrip.jsx';
import Join from './screens/Join.jsx';
import Friends from './screens/Friends.jsx';
import Me from './screens/Me.jsx';
import Help from './screens/Help.jsx';
import NotFound from './screens/NotFound.jsx';
import Admin from './screens/Admin.jsx';
import Settle from './screens/Settle.jsx';
import TripLog from './screens/TripLog.jsx';
import Invite from './screens/Invite.jsx';
import Notifications from './screens/Notifications.jsx';
import { IM } from './data/images.js';
import { AT, REGION, ST, TAGS, VOTE } from './data/labels.js';
import { PLACES, WORKS } from './data/places.js';
import { costT } from './lib/costMessage.js';
import { areaKey, byId, byT } from './lib/find.js';
import { TODAY, agoT, byTime, dot, kmOf, mdT, nos, spanT, tripDays, wday, won } from './lib/format.js';
import { settle } from './lib/settle.js';

const SCREENS = {
  home: Home,
  works: Works,
  work: Work,
  place: Place,
  map: MapView,
  search: Search,
  records: Records,
  request: Request,
  review: Review,
  trip: Trip,
  tripnew: TripForm,
  shared: SharedTrip,
  join: Join,
  me: Me,
  friends: Friends,
  help: Help,
  err: NotFound,
  admin: Admin,
  settle: Settle,
  log: TripLog,
  invite: Invite,
  noti: Notifications,
};

// 모든 화면의 상태와 동작. 서버 없이 브라우저 안에서만 움직이는 시안이다.
// 화면(src/screens)은 renderVals()가 만든 값 v를 받아 그리기만 한다.
export default class Site extends Component {
  constructor(props) {
    super(props);
    const [r, id, x] = String(props.start || 'home').split(':');
    this.fresh = {
      xf: { n: '', a: '', who: '', d: '', m: '' },
      xo: false,
      xt: '',
      xe: null,
      xet: '',
      xcut: null,
      mt: 'cost',
      md: {},
      pe: null,
      pa: null,
      paf: { n: '', tm: '' },
      paErr: false,
      mday: 0,
    };
    this.empty = {
      rd: '',
      rw: [],
      rseen: true,
      rs: 0,
      rv: '',
      ro: '',
      rt: [],
      rx: '',
      rp: 0,
      rtry: false,
      redit: null,
    };
    this.state = {
      r,
      id: id || '',
      user: !['home', 'shared', 'join', 'invite'].includes(r) && x !== 'login',
      nm: '유수',
      scr: false,
      menu: false,
      dlg: ['login', 'share', 'fix', 'inv', 'img', 'off', 'link'].includes(x) ? x : '',
      toast: '',
      load: false,
      ar: 1.4,
      mc: ['no', 'fail'].includes(x) ? x : '',
      lw: r === 'join' && ['구글', '네이버'].includes(id) ? id : '카카오',
      cut: 28.7,
      shot: 0,
      z: 1,
      saved: ['jumunjin', 'hanbyeok', 'jidong'],
      trips: [
        {
          t: '영월 주말 여행',
          d: '12월 26일 – 27일',
          s: '2026-12-26',
          e: '2026-12-27',
          p: ['seondol', 'cheong', 'dabang'],
        },
        {
          t: '문경 당일치기',
          d: x === 'off' ? '1월 1일' : '날짜 미정',
          ...(x === 'off' ? { s: '2027-01-01', e: '2027-01-01' } : {}),
          p: x === 'off' ? [] : ['saejae'],
        },
        {
          t: '영월 가을 여행',
          d: '11월 7일 – 8일',
          s: '2026-11-07',
          e: '2026-11-08',
          p: ['seondol', 'dabang', 'byeol'],
        },
      ],
      tn: '',
      recs:
        props.start === 'records:empty'
          ? []
          : [
              { id: 'baekbin', d: '2026-12-06', w: ['나의 아저씨'], s: 5, v: 'ok', x: '' },
              {
                id: 'dabang',
                d: '2026-11-08',
                w: ['라디오 스타'],
                s: 4,
                v: 'ok',
                x: '커피를 시키니 영화 이야기부터 꺼내 주셨다. 창가 자리가 그대로다.',
              },
              {
                id: 'seondol',
                d: '2026-11-07',
                w: ['왕과 사는 남자'],
                s: 5,
                v: 'ok',
                x: '해 질 무렵에 도착했다. 두 바위 사이로 강이 붉어지는 걸 한참 봤다.',
              },
            ],
      q: r === 'search' ? id || '' : '',
      qt: 'all',
      wq: '',
      wk: '전체',
      we: '',
      wo: 'n',
      wp: 0,
      ps: 'all',
      rg: '전체',
      hr: '전체',
      ho: false,
      mq: '',
      ms: 'all',
      mr: '',
      pk: r === 'map' ? id || 'saejae' : '',
      mv: 'list',
      tab: r === 'records' && ['save', 'trip'].includes(id) ? id : 'been',
      rf: '',
      nav: false,
      req: { t: '', e: '', s: '', l: '' },
      sent: false,
      ask: {},
      ...this.empty,
      exp: {
        '영월 주말 여행': [
          { id: 3, n: '간식', a: 23500, who: x === 'link' ? '수빈' : '유수', d: '', m: '' },
          { id: 2, n: '기차표', a: 86400, who: '현우', d: '', m: '' },
          { id: 1, n: '숙소', a: 120000, who: '지은', d: '2026-12-20', m: '조식 포함' },
        ],
      },
      plan: {
        '영월 주말 여행': [
          [
            { id: 1, pid: 'seondol', n: '선돌', tm: '10:00', memo: '' },
            { id: 2, pid: 'cheong', n: '청령포', tm: '11:20', memo: '배를 타고 들어가요. 표 먼저 끊기' },
            { id: 3, n: '점심', tm: '13:00', memo: '곤드레밥이나 메밀' },
            { id: 4, pid: 'set', n: '청령포 오픈세트', tm: '14:30', memo: '' },
            { id: 5, n: '숙소', tm: '16:00', memo: '' },
          ],
          [
            { id: 6, pid: 'dabang', n: '청록다방', tm: '10:30', memo: '가기 전에 영화 한 번 더 보기' },
            { id: 7, n: '집으로 출발', tm: '14:00', memo: '' },
          ],
        ],
        '영월 가을 여행': [
          [{ id: 11, pid: 'seondol', n: '선돌', tm: '17:00', memo: '' }],
          [
            { id: 12, pid: 'dabang', n: '청록다방', tm: '11:00', memo: '' },
            { id: 13, pid: 'byeol', n: '별마로천문대', tm: '19:00', memo: '' },
          ],
        ],
      },
      mem: {
        '영월 주말 여행': [
          { n: '', me: true, own: x !== 'mate' },
          { n: '지은', own: x === 'mate' },
          { n: '현우' },
          { n: '수빈', ghost: true },
          ...(x === 'link' ? [{ n: '빈이' }] : []),
        ],
      },
      note: {
        '영월 주말 여행': [
          { t: '배 탈 때 신분증 챙기기', w: '지은', k: true },
          { t: '보조 배터리 하나씩', w: '유수', k: false },
          { t: '강가라 추워요. 장갑 챙기기', w: '현우', k: false },
        ],
      },
      mmN: '',
      lk: x === 'link' ? '수빈' : '',
      lkP: '',
      lkS: false,
      noN: '',
      paid: {},
      ivd: {},
      fr: [{ n: '지은' }, { n: '민지' }, { n: '도현' }, { n: '서연', ask: true }],
      frC: '',
      frx: false,
      nt: ['a', 'b'],
      li: '',
      lists: [{ n: '주말 강릉 갈 곳', p: ['jumunjin'] }],
      lip: '',
      liN: '',
      trash: [],
      tkD: '',
      tkx: false,
      tkp: null,
      pend:
        x === 'off'
          ? { t: '문경새재 오픈세트장은 1월 1일, 설날과 추석 당일에 쉬어요. 1월 1일에 그래도 넣을까요?' }
          : null,
      aeid: 'saejae',
      aeq: '',
      aef: null,
      aed: {},
      aeh: [
        {
          id: 'saejae',
          k: 'a',
          d: '12.16',
          t: '주소: 경북 문경시 상초리 → 경북 문경시 문경읍',
          w: '유수',
          o: '경북 문경시 상초리',
        },
        { id: 'saejae', k: 'p', d: '12.09', t: '확인 아이콘: 없음 → 붙임', w: '유수', o: false },
      ],
      nw: { n: '', s: '', e: '', p: [], was: '' },
      nwx: '',
      jn: { n: '', age: false, use: false, priv: false },
      jnx: '',
      meE: false,
      meN: '',
      al: { a: true, b: true, c: false },
      hp: { c: '이용 방법', e: '', t: '' },
      hpx: '',
      rp: '',
      fx_: '',
      fxt: '',
      adt: r === 'admin' && id === 'edit' ? 'edit' : 'req',
      adk: '',
      af: { n: '', a: '', l: '', k: '촬영지' },
      afx: '',
      ac: '',
      aq: {
        req: [
          { t: '폭싹 속았수다', s: '12명이 기다려요', d: '12.18', x: '유채꽃밭 옆 돌담길을 나란히 걷던 장면' },
          { t: '선재 업고 튀어', s: '8명이 기다려요', d: '12.15', x: '비 오는 날 우산을 씌워 주던 골목' },
        ],
        chg: [
          {
            t: '별마로천문대',
            s: '강원 영월',
            d: '12.21',
            x: '공사 중이라 안으로 들어갈 수 없었어요.',
            id: 'byeol',
            v: '들어갈 수 없어요 2명',
          },
          {
            t: '지동 벽화마을',
            s: '경기 수원',
            d: '12.19',
            x: '벽화 일부가 새로 칠해져 있어요.',
            id: 'jidong',
            v: '달라졌어요 1명',
          },
        ],
        rep: [{ t: '청록다방 리뷰', s: '도현 님이 씀', d: '12.22', x: '사람 얼굴이 보여요', id: 'dabang' }],
      },
      ...this.fresh,
      tt: ['link', 'mate'].includes(x) ? 'mem' : ['cost', 'mem'].includes(x) ? x : 'plan',
    };
  }
  componentDidMount() {
    this.fit();
    this.sc = () => {
      if (!this.top) return;
      const on = this.top.getBoundingClientRect().top < -24;
      if (on !== this.state.scr) this.setState({ scr: on });
    };
    document.addEventListener('scroll', this.sc, true);
    if (typeof ResizeObserver !== 'undefined') {
      this.ro = new ResizeObserver(() => this.fit());
      if (this.box) this.ro.observe(this.box);
    }
  }
  componentDidUpdate(a, b) {
    if (b && (b.r !== this.state.r || b.id !== this.state.id || b.tt !== this.state.tt || b.tab !== this.state.tab))
      this.props.onMove?.(this.where());
    if (
      b &&
      (b.r !== this.state.r || b.id !== this.state.id || (b.user !== this.state.user && this.state.r === 'home'))
    ) {
      try {
        window.scrollTo(0, 0);
      } catch (e) {}
    }
    this.fit();
  }
  componentWillUnmount() {
    document.removeEventListener('scroll', this.sc, true);
    clearTimeout(this.tt);
    clearTimeout(this.lt);
    if (this.ro) this.ro.disconnect();
  }
  fit() {
    const b = this.box;
    if (!b || !b.clientHeight) return;
    const a = Math.round((b.clientWidth / b.clientHeight) * 100) / 100;
    if (Math.abs(a - this.state.ar) > 0.02) this.setState({ ar: a });
  }
  say(t) {
    clearTimeout(this.tt);
    this.setState({ toast: t });
    this.tt = setTimeout(() => this.setState({ toast: '' }), 2600);
  }
  go(r, id, more) {
    return (e) => {
      if (e && e.preventDefault) e.preventDefault();
      this.setState({
        r,
        id: id || '',
        menu: false,
        dlg: '',
        nav: false,
        z: 1,
        cut: 28.7,
        shot: 0,
        ps: 'all',
        ...(r === 'home' ? { q: '', load: false } : {}),
        ...(r === 'review' ? { ...this.empty, rw: byId(id).works.length === 1 ? [byId(id).works[0]] : [] } : {}),
        ...(more || {}),
      });
    };
  }
  need(f) {
    return (e) => {
      if (e && e.preventDefault) e.preventDefault();
      if (this.state.user) f(e);
      else {
        this.after = f;
        this.setState({ dlg: 'login', menu: false });
      }
    };
  }
  typeQ(q) {
    clearTimeout(this.lt);
    this.setState({ q, load: !!q.trim() });
    this.lt = setTimeout(() => this.setState({ load: false }), 420);
  }
  P(p) {
    const S = this.state,
      on = S.user && S.saved.includes(p.id),
      cur = S.pk === p.id;
    return {
      ...p,
      open: this.go('place', p.id),
      onMap: this.go('map', '', { pk: p.id, mq: '', ms: 'all', mr: '', mv: 'map' }),
      bg: p.img ? IM[p.img] : 'none',
      pos: p.pos || '50% 50%',
      noimg: !p.img,
      hasimg: !!p.img,
      // 사진이 있으면 사진, 없으면 그림
      photo: IM[p.shot ? p.shot[0][1] : p.ph || p.img] || 'none',
      photoPos: p.shot || p.ph ? '50% 50%' : p.pos || '50% 50%',
      area: p.do + ' ' + p.gu,
      work: p.works.length > 1 ? '작품 ' + p.works.length + '편' : p.works[0],
      ok: p.s === 'ok',
      gone: p.s === 'gone',
      wait: p.s === 'wait',
      stT: ST[p.s],
      when: agoT(p),
      gray: p.s === 'gone' ? 'grayscale(1)' : 'none',
      proof: !!p.proofs,
      lead: p.ep || p.kind,
      saved: on,
      notSaved: !on,
      svFill: on ? 'currentColor' : 'none',
      svL: p.name + (on ? ' 저장 빼기' : ' 저장'),
      save: this.need(() => {
        this.setState({ saved: on ? S.saved.filter((x) => x !== p.id) : [p.id, ...S.saved] });
        this.say(on ? '저장한 곳에서 뺐어요' : '저장한 곳에 담았어요');
      }),
      cur,
      curBg: cur ? '#e8e1d5' : 'transparent',
      pick: () => this.setState({ pk: p.id, z: 1 }),
      over: () => S.pk !== p.id && this.setState({ pk: p.id }),
    };
  }
  W(w) {
    return {
      ...w,
      open: this.go('work', w.t),
      bg: w.img ? IM[w.img] : 'none',
      photo: w.img ? IM[w.img === 'dabang' ? 'dabangFront' : w.img] : 'none',
      pos: w.pos || '50% 50%',
      noimg: !w.img,
      hasimg: !!w.img,
      meta: w.k + ' ' + w.y,
      cnt: '촬영지 ' + w.n + '곳',
    };
  }
  chip(on, label, pick, n) {
    return { on, label, pick, n: n === undefined ? '' : n };
  }
  map(list, one) {
    const S = this.state,
      g = {};
    list.forEach((p) => {
      const k = areaKey(p);
      (g[k] = g[k] || []).push(p);
    });
    const a = Object.keys(g).map((k) => {
      const m = g[k],
        av = (i) => m.reduce((s, p) => s + p.ll[i], 0) / m.length;
      return { k, m, x: 157 + (av(1) - 126.968) * 51.05, y: 144 - (av(0) - 37.523) * 61.5 };
    });
    const sel = list.find((p) => p.id === S.pk),
      sk = sel ? areaKey(sel) : '',
      xs = a.map((o) => o.x),
      ys = a.map((o) => o.y),
      r = S.ar;
    let x0 = Math.min(...xs, 400),
      x1 = Math.max(...xs, 0),
      y0 = Math.min(...ys, 400),
      y1 = Math.max(...ys, 0);
    if (!a.length) {
      x0 = 120;
      x1 = 260;
      y0 = 110;
      y1 = 410;
    }
    let cx = (x0 + x1) / 2,
      cy = (y0 + y1) / 2,
      hh = Math.max(y1 - y0 + 60, (x1 - x0 + 90) / r, one ? 90 : 110);
    const f = a.find((o) => o.k === sk);
    if (S.z !== 1 && f) {
      cx = f.x;
      cy = f.y;
    }
    hh = Math.min(420, hh / S.z);
    const lift = S.r === 'map' && sel && !one;
    if (lift) {
      hh *= 1.24;
    }
    const ww = hh * r,
      vx = cx - ww / 2,
      vy = cy - hh / 2 + (lift ? hh * 0.12 : 0);
    return {
      vb: [vx, vy, ww, hh].map((n) => n.toFixed(1)).join(' '),
      sw: (hh / 460).toFixed(2),
      pins: a.map((o) => {
        const on = o.k === sk;
        return {
          t: o.k + (one ? '' : ' ' + o.m.length),
          on,
          l: (((o.x - vx) / ww) * 100).toFixed(2) + '%',
          top: (((o.y - vy) / hh) * 100).toFixed(2) + '%',
          tf: 'translate(' + (AT[o.k] || '-50%, -50%') + ')',
          z: on ? 3 : 2,
          bg: on ? '#cf3425' : '#FFFFFF',
          fg: on ? '#FFFFFF' : '#211e1c',
          lab: o.k + ' 촬영지 ' + o.m.length + '곳',
          pick: () => {
            const i = o.m.findIndex((p) => p.id === S.pk);
            this.setState({ pk: o.m[(i + 1) % o.m.length].id });
          },
        };
      }),
      zin: () => this.setState({ z: Math.min(3, S.z * 1.5) }),
      zout: () => this.setState({ z: Math.max(0.67, S.z / 1.5) }),
    };
  }
  // 지금 화면을 주소로 쓸 값
  where() {
    const S = this.state;
    return [S.r, S.r === 'records' && S.tab !== 'been' ? S.tab : S.id, S.r === 'trip' && S.tt !== 'plan' ? S.tt : '']
      .join(':')
      .replace(/:+$/, '');
  }
  renderVals() {
    const S = this.state,
      set = (o) => () => this.setState(o),
      val = (k, more) => (e) => this.setState({ [k]: e.target.value, ...(more || {}) }),
      P = (p) => this.P(p),
      W = (w) => this.W(w),
      R = {};
    [
      'home',
      'works',
      'work',
      'place',
      'map',
      'search',
      'records',
      'request',
      'review',
      'trip',
      'tripnew',
      'shared',
      'join',
      'me',
      'friends',
      'help',
      'err',
      'admin',
      'settle',
      'log',
      'invite',
      'noti',
    ].forEach((k) => {
      R['r_' + k] = S.r === k;
      R['go_' + k] = this.go(k);
    });
    R.go_records = this.need(this.go('records'));
    R.go_me = this.need(this.go('me', '', { meE: false }));
    R.go_friends = this.need(this.go('friends', '', { frC: '', frx: false }));
    R.go_tripL = this.go('records', '', { tab: 'trip' });
    R.go_tripnew = this.go('tripnew', '', { nw: { n: '', s: '', e: '', p: [], was: '' }, nwx: '' });
    R.go_join = this.go('join', '', { jn: { n: '', age: false, use: false, priv: false }, jnx: '' });
    const cur = (k) => (k.includes(S.r) ? 'page' : 'false');
    const O = {
      ...R,
      c_map: cur(['map']),
      c_works: cur(['works', 'work']),
      c_rec: cur(['records', 'review', 'trip', 'tripnew', 'settle', 'log']),
      c_me: cur(['me']),
      c_fr: cur(['friends']),
      nm: S.nm,
      nmT: S.nm + ' 님',
      isAd: S.r === 'admin' ? 'true' : 'false',
      boxRef: (el) => {
        if (this.ro && this.box && this.box !== el) this.ro.unobserve(this.box);
        this.box = el;
        if (this.ro && el) this.ro.observe(el);
      },
      menu: S.menu,
      burgerL: S.menu ? '메뉴 닫기' : '메뉴 열기',
      togMenu: set({ menu: !S.menu }),
      user: S.user,
      guest: !S.user,
      toast: S.toast,
      hasToast: !!S.toast,
      openLogin: () => {
        this.after = null;
        this.setState({ dlg: 'login', menu: false });
      },
      closeDlg: () => {
        this.after = null;
        this.setState({ dlg: '' });
      },
      d_login: S.dlg === 'login',
      d_rule: S.dlg === 'rule',
      d_trip: S.dlg === 'trip',
      d_share: S.dlg === 'share',
      d_report: S.dlg === 'report',
      d_fix: S.dlg === 'fix',
      d_del: S.dlg === 'del',
      d_quit: S.dlg === 'quit',
      d_inv: S.dlg === 'inv',
      d_img: S.dlg === 'img',
      d_take: S.dlg === 'take',
      d_off: S.dlg === 'off',
      d_list: S.dlg === 'list',
      d_link: S.dlg === 'link',
      mc: S.mc,
      mcYes: set({ mc: 'ok' }),
      // 모바일의 지도 화면은 목록으로 돌아간다
      mcNo: set({ mc: 'no', mv: 'list' }),
      lw: S.lw,
      openRule: set({ dlg: 'rule' }),
      doLogin: (lw) => {
        const f = this.after;
        this.after = null;
        this.setState({ dlg: '', user: true, lw }, () => {
          this.say('로그인했어요');
          if (f) f();
        });
      },
      scr: S.scr ? 'true' : 'false',
      topRef: (el) => {
        this.top = el;
      },
      logout: () => {
        this.setState({ user: false, menu: false, r: 'home', id: '', q: '', load: false });
        this.say('로그아웃했어요');
      },
      soonFix: (e) => {
        e.preventDefault();
        this.say('운영자에게 알렸어요. 확인하고 고칠게요');
      },
      homeR: [...S.recs]
        .sort((a, b) => b.d.localeCompare(a.d))
        .slice(0, 3)
        .map((r) => this.rec(r)),
      homeR0: !S.recs.length,
      soon: (e) => {
        e.preventDefault();
        this.say('아직 준비하고 있는 문서예요');
      },
      notMap: S.r !== 'map' && S.r !== 'admin',
      notHome: S.r !== 'home' && S.r !== 'search',
    };
    // 검색
    const k = nos(S.q),
      hr = k ? PLACES.filter((p) => nos(p.name + p.addr + p.do + p.gu).includes(k)).flatMap((p) => p.works) : [],
      hp = k ? PLACES.filter((p) => nos(p.name + p.addr + p.do + p.gu + p.works.join('')).includes(k)) : [],
      hw = k ? WORKS.filter((w) => nos(w.t).includes(k) || hr.includes(w.t)) : [];
    Object.assign(O, {
      q: S.q,
      setQ: (e) => this.typeQ(e.target.value),
      hasQ: !!k,
      clearQ: () => this.typeQ(''),
      submitQ: (e) => {
        e.preventDefault();
        this.setState({ r: 'search', id: '', qt: 'all' });
      },
      sug: S.r === 'home' && !!k,
      sugs: [
        ...hw.slice(0, 3).map((w) => ({ a: w.t, b: w.k + ' ' + w.y, open: this.go('work', w.t) })),
        ...hp.slice(0, 4).map((p) => ({ a: p.name, b: p.do + ' ' + p.gu, open: this.go('place', p.id) })),
      ],
      sugNone: !hw.length && !hp.length,
      tryq: ['도깨비', '나의 아저씨', '문경새재', '영월'].map((t) => ({
        t,
        pick: () => {
          this.typeQ(t);
          this.setState({ r: 'search', id: '', qt: 'all' });
        },
      })),
    });
    if (S.r === 'home') {
      const reg = PLACES.filter((p) => (S.hr === '전체' || p.do === S.hr) && (!S.ho || p.s === 'ok') && p.img);
      Object.assign(O, {
        b1: W(byT('라디오 스타')),
        b2: W(byT('도깨비')),
        b3: W(byT('나의 아저씨')),
        w4: ['스물다섯 스물하나', '그 해 우리는', '태조 왕건', '우리들의 블루스'].map((t) => W(byT(t))),
        now3: ['saejae', 'baekbin', 'hanbyeok'].map((i) => P(byId(i))),
        topW: WORKS.slice(0, 5).map(W),
        allW: WORKS.length,
        feat: P(byId('saejae')),
        featW: byId('saejae')
          .works.slice(0, 4)
          .map((t) => ({ ...W(byT(t)), proof: byId('saejae').proofs.includes(t) })),
        featMore: '작품 ' + byId('saejae').works.length + '편 모두 보기',
        rec4: ['baekbin', 'seondol', 'hanbyeok', 'byeol'].map((i) => P(byId(i))),
        tn_: P(byId('dabang')),
        tnY: byId('dabang').then[0],
        tnT: byId('dabang').then[1],
        regs: ['전체', ...REGION].map((r) => {
          const n = PLACES.filter((p) => r === '전체' || p.do === r).length;
          return {
            ...this.chip(S.hr === r, r, set({ hr: r }), n),
            fg: S.hr === r ? '#cf3425' : '#6d6860',
            w: S.hr === r ? 700 : 500,
            bd: S.hr === r ? '#cf3425' : 'transparent',
          };
        }),
        ho: S.ho,
        togHo: set({ ho: !S.ho }),
        regL: reg.slice(0, 6).map(P),
        regNone: !reg.length,
        regMap: this.go('map', '', { mr: S.hr === '전체' ? '' : S.hr, ms: S.ho ? 'ok' : 'all', mq: '', pk: '' }),
        regReset: set({ hr: '전체', ho: false }),
      });
    }
    // 작품 목록
    if (S.r === 'works') {
      const f = WORKS.filter(
        (w) =>
          (S.wk === '전체' || w.k === S.wk) &&
          (!S.we || Math.floor(w.y / 10) * 10 === +S.we) &&
          nos(w.t).includes(nos(S.wq)),
      );
      f.sort(
        {
          n: (a, b) => b.n - a.n,
          new: (a, b) => b.y - a.y,
          old: (a, b) => a.y - b.y,
          ab: (a, b) => a.t.localeCompare(b.t, 'ko'),
        }[S.wo],
      );
      const pn = Math.max(1, Math.ceil(f.length / 10)),
        pg = Math.min(S.wp, pn - 1),
        to = (i) => () => {
          this.setState({ wp: i });
          try {
            window.scrollTo(0, 0);
          } catch (e) {}
        };
      Object.assign(O, {
        wq: S.wq,
        setWq: val('wq', { wp: 0 }),
        kinds: ['전체', '드라마', '영화'].map((t) => this.chip(S.wk === t, t, set({ wk: t, wp: 0 }))),
        we: S.we,
        setWe: val('we', { wp: 0 }),
        wo: S.wo,
        setWo: val('wo', { wp: 0 }),
        wL: f.slice(pg * 10, pg * 10 + 10).map(W),
        wn: f.length,
        wNone: !f.length,
        wReset: set({ wq: '', wk: '전체', we: '', wp: 0 }),
        pages:
          pn > 1
            ? Array.from({ length: pn }, (_, i) => ({
                n: i + 1,
                on: i === pg,
                c: i === pg ? 'page' : 'false',
                pick: to(i),
              }))
            : [],
        hasPg: pn > 1,
        first: pg === 0,
        last: pg === pn - 1,
        prevP: to(Math.max(0, pg - 1)),
        nextP: to(Math.min(pn - 1, pg + 1)),
      });
    }
    const chips = (L, key) =>
      [
        ['all', '전체'],
        ['ok', '방문 가능'],
        ['wait', '확인 중'],
        ['gone', '없어진 곳'],
      ]
        .map(([i, t]) =>
          this.chip(S[key] === i, t, set({ [key]: i }), i === 'all' ? L.length : L.filter((p) => p.s === i).length),
        )
        .filter((c) => c.n || c.on);
    // 작품 상세
    if (S.r === 'work') {
      const w = byT(S.id) || byT('도깨비'),
        L = PLACES.filter((p) => p.works.includes(w.t)),
        e = (p) => (p.ep ? parseInt(p.ep) : 99);
      const so = [...L].sort((a, b) => e(a) - e(b)),
        v = so.filter((p) => S.ps === 'all' || p.s === S.ps);
      Object.assign(O, {
        w: W(w),
        wps: v.map((p) => ({
          ...P(p),
          proof: !!p.proofs && p.proofs.includes(w.t),
          sc2: w.t === '왕과 사는 남자' && p.scK ? p.scK : p.sc,
          noEp: w.k === '드라마' && !p.ep,
          hasEp: w.k !== '드라마' || !!p.ep,
        })),
        wst: chips(L, 'ps'),
        wHas: L.length > 0,
        wEmpty: !L.length,
        wFew: L.length < w.n && L.length > 0,
        wFewT: '전체 ' + w.n + '곳 가운데 ' + L.length + '곳을 먼저 옮겼어요. 나머지는 준비하고 있어요.',
        wOk: L.filter((p) => p.s === 'ok').length + '곳',
        wWait: L.filter((p) => p.s === 'wait').length + '곳',
        wGone: L.filter((p) => p.s === 'gone').length + '곳',
        wAll: w.n + '곳',
        m: this.map(v.length ? v : L),
        wMap: this.go('map', '', { mq: w.t, ms: 'all', mr: '', pk: '' }),
      });
    }
    // 장소 상세
    if (S.r === 'place') {
      const p = byId(S.id) || byId('saejae'),
        km = (a, b) => {
          const y = (a[0] - b[0]) * 111,
            x = (a[1] - b[1]) * 88.5;
          return Math.sqrt(x * x + y * y);
        };
      const near = PLACES.filter((o) => o.id !== p.id && o.s !== 'gone')
        .map((o) => ({ ...P(o), km: km(o.ll, p.ll) }))
        .sort((a, b) => a.km - b.km)
        .slice(0, 3)
        .map((o) => ({ ...o, when: '직선거리 ' + (o.km < 10 ? o.km.toFixed(1) : Math.round(o.km)) + 'km' }));
      const mine = S.recs.filter((r) => r.id === p.id),
        n = encodeURIComponent(p.name),
        vs = p.votes,
        full = (d) => (/^\d\d\./.test(d) ? '20' + d : d),
        shot = p.shot && (p.shot[S.shot] || p.shot[0]);
      Object.assign(O, {
        p: {
          ...P(p),
          day: p.day ? full(p.day) : '',
          off: p.off || '',
          hasOff: !!p.off,
          hasDay: !!p.day,
          why: p.why || '',
        },
        leadT: p.works.length > 1 ? '작품 ' + p.works.length + '편' : p.works[0] + ' · ' + byT(p.works[0]).y,
        memo: p.then ? p.works[0] + '의 기억이 남아 있는 그곳, ' + p.name : p.sc,
        // 큰 사진. shot이 있으면 [작은 그림, 큰 그림, 이름], 없으면 대표 그림 한 장
        hero: shot
          ? { bg: IM[shot[1]], pos: '50% 50%', cap: p.name + ' ' + shot[2] + ' · 사진 예시', cmp: shot[2] === '외관' }
          : { bg: p.img ? IM[p.img] : 'none', pos: p.pos, cap: p.img ? p.name + ' · 그림 예시' : '', cmp: false },
        shots: (p.shot || []).map((s, i) => ({
          bg: IM[s[0]],
          on: S.shot === i,
          lab: p.name + ' ' + s[2] + ' 사진 ' + (i + 1),
          pick: set({ shot: i, cut: 28.7 }),
        })),
        cut: S.cut,
        setCut: (e) => this.setState({ cut: +e.target.value }),
        nowBg: IM[p.now || p.img],
        mapBg: p.map ? IM[p.map] : '',
        z: S.z,
        share: () =>
          this.copy(window.location.href, this.top).then((ok) =>
            this.say(ok ? '링크를 복사했어요' : '복사하지 못했어요'),
          ),
        jump: (id) => () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }),
        tabs: [
          p.then && ['pl-then', '그때와 지금'],
          ['pl-works', '작품'],
          p.s !== 'gone' && ['pl-talk', '방문 기록'],
          ['pl-src', '확인 근거'],
        ]
          .filter(Boolean)
          .map(([id, t]) => ({ id, t })),
        pw: [...p.works]
          .sort((a, b) => byT(b).y - byT(a).y)
          .map((t) => ({ ...W(byT(t)), proof: !!p.proofs && p.proofs.includes(t) })),
        pwn: p.works.length,
        one: p.works.length === 1,
        many: p.works.length > 1,
        w1: W(byT(p.works[0])),
        then: !!p.then,
        thenY: p.then ? p.then[0] : '',
        thenT: p.then ? p.then[1] : '',
        park: (p.park || []).map(([t, m]) => ({ t, m: '걸어서 ' + m + '분' })),
        hasPark: !!p.park,
        src: p.src.map(([a, b, c]) => ({ a, b, c: full(c) })),
        hasSrc: p.src.length > 0,
        noSrc: !p.src.length,
        near,
        upT: p.works.length > 1 ? p.do + ' ' + p.gu : p.works[0],
        up:
          p.works.length > 1
            ? this.go('map', '', { mr: p.do, mq: '', ms: 'all', pk: p.id })
            : this.go('work', p.works[0]),
        m: this.map([p], 1),
        nav: S.nav,
        togNav: set({ nav: !S.nav }),
        can: p.s !== 'gone',
        kk: 'https://map.kakao.com/link/search/' + n,
        nv: 'https://map.naver.com/p/search/' + n,
        gg: 'https://www.google.com/maps/search/?api=1&query=' + n,
        trip: this.need(set({ dlg: 'trip' })),
        write: this.need(this.go('review', p.id)),
        votes: vs
          ? [
              ['그대로예요', vs[0]],
              ['달라졌어요', vs[1]],
              ['없어졌어요', vs[2]],
            ].map(([t, c]) => ({ t, c }))
          : [],
        hasVotes: !!vs,
        // 내 기록과 다른 사람 기록을 최근 날짜부터
        rvL: [
          ...mine.map((r) => ({ u: S.nm, d: r.d.replace(/-/g, '.'), x: r.x, my: true })),
          ...(p.rv || []).map(([u, d, , , x]) => ({ u, d: full(d), x, rL: u + ' 님 리뷰 신고' })),
        ].sort((a, b) => b.d.localeCompare(a.d)),
        noRev: !vs && !mine.length,
        talk: p.s !== 'gone',
        trips: S.trips.map((t, i) => {
          const on = t.p.includes(p.id);
          return {
            t: t.t,
            d: t.d,
            n: t.p.length + '곳',
            on,
            a: on ? '빼기' : '담기',
            tap: () =>
              this.setState({
                trips: S.trips.map((x, j) =>
                  j === i ? { ...x, p: on ? x.p.filter((y) => y !== p.id) : [...x.p, p.id] } : x,
                ),
              }),
          };
        }),
        tn: S.tn,
        setTn: val('tn'),
        addTrip: (e) => {
          e.preventDefault();
          if (S.tn.trim())
            this.setState({ trips: [...S.trips, { t: S.tn.trim(), d: '날짜 미정', p: [p.id] }], tn: '' });
        },
      });
    }
    // 지도
    if (S.r === 'map') {
      const L = PLACES.filter(
          (p) => (!S.mr || p.do === S.mr) && nos(p.name + p.addr + p.do + p.gu + p.works.join('')).includes(nos(S.mq)),
        ),
        v = L.filter((p) => S.ms === 'all' || p.s === S.ms),
        sel = v.find((p) => p.id === S.pk);
      Object.assign(O, {
        mq: S.mq,
        setMq: val('mq'),
        mr: S.mr,
        setMr: val('mr', { z: 1 }),
        regO: REGION,
        mst: chips(L, 'ms'),
        // 지도가 없으면 고른 장소를 띄울 자리가 없어 바로 장소로 간다
        mL: v.map(P).map((p) => (S.mc === 'ok' ? p : { ...p, pick: p.open, cur: false, curBg: 'transparent' })),
        mn: v.length,
        mNone: !v.length,
        mReset: set({ mq: '', mr: '', ms: 'all' }),
        m: this.map(v),
        sel: sel ? P(sel) : P(PLACES[0]),
        hasSel: !!sel,
        unsel: set({ pk: '' }),
        mv: S.mv,
        isL: S.mv === 'list',
        isM: S.mv === 'map',
        vL: set({ mv: 'list' }),
        vM: set({ mv: 'map' }),
      });
    }
    // 검색 결과
    if (S.r === 'search') {
      const no = !hw.length && !hp.length,
        aw = S.qt !== 'p',
        ap = S.qt !== 'w',
        ASK = [
          ['폭싹 속았수다', 12],
          ['선재 업고 튀어', 8],
        ];
      Object.assign(O, {
        idle: !k,
        loading: !!k && S.load,
        res: !!k && !S.load && !no,
        nores: !!k && !S.load && no,
        sW: hw.map(W),
        sP: hp.map(P),
        showW: aw && hw.length > 0,
        showP: ap && hp.length > 0,
        qtabs: [
          ['all', '전체', hw.length + hp.length],
          ['w', '작품', hw.length],
          ['p', '장소', hp.length],
        ].map(([i, t, n]) => this.chip(S.qt === i, t, set({ qt: i }), n)),
        topW: WORKS.slice(0, 5).map(W),
        asks: ASK.map(([t, n]) => {
          const on = !!S.ask[t];
          return {
            t,
            n: n + (on ? 1 : 0) + '명이 기다려요',
            on,
            a: on ? '기다리는 중' : '저도 기다려요',
            tap: this.need(() => this.setState({ ask: { ...S.ask, [t]: !on } })),
          };
        }),
        reqQ: this.go('request', '', { sent: false, req: { t: S.q, e: '', s: '', l: '' } }),
        sMap: this.go('map', '', { mq: S.q, ms: 'all', mr: '', pk: '' }),
      });
    }
    // 내 기록
    if (S.r === 'records') {
      const rs = [...S.recs].sort((a, b) => b.d.localeCompare(a.d)),
        f = rs.filter((r) => !S.rf || r.w.includes(S.rf)),
        ws = [...new Set(rs.flatMap((r) => r.w))];
      const ym = [...new Set(f.map((r) => r.d.slice(0, 7)))];
      Object.assign(O, {
        tabs: [
          ['been', '다녀온 곳', rs.length],
          ['save', '저장한 곳', S.saved.length],
          ['trip', '여행 일정', S.trips.length],
        ].map(([i, t, n]) => ({
          ...this.chip(S.tab === i, t, set({ tab: i }), n),
          ln: S.tab === i ? '#cf3425' : 'transparent',
          fg: S.tab === i ? '#cf3425' : '#6d6860',
        })),
        t_been: S.tab === 'been',
        t_save: S.tab === 'save',
        t_trip: S.tab === 'trip',
        been0: !rs.length,
        been1: rs.length > 0,
        save0: !S.saved.length,
        trip0: !S.trips.length,
        rf: S.rf,
        setRf: val('rf'),
        rws: ws,
        groups: ym.map((m) => ({
          m: m.slice(0, 4) + '년 ' + +m.slice(5) + '월',
          l: f.filter((r) => r.d.startsWith(m)).map((r) => this.rec(r)),
        })),
        m: this.map(rs.map((r) => byId(r.id))),
        sL: S.saved
          .filter((i) => !S.li || (S.lists.find((l) => l.n === S.li) || { p: [] }).p.includes(i))
          .map((i) => ({
            ...P(byId(i)),
            tlL: byId(i).name + ' 목록에 넣기',
            toList: () => this.setState({ dlg: 'list', lip: i, liN: '' }),
          })),
        tL: S.trips.map((t) => ({
          ...t,
          open: this.trip(t.t),
          n: t.p.length + '곳',
          ps: t.p.map((i) => P(byId(i))),
          names: t.p.map((i) => byId(i).name).join(', '),
        })),
      });
    }
    // 요청
    if (S.r === 'request') {
      const q = S.req,
        up = (key) => (e) => this.setState({ req: { ...q, [key]: e.target.value } });
      Object.assign(O, {
        req: q,
        setRt: up('t'),
        setRe: up('e'),
        setRs: up('s'),
        setRl: up('l'),
        rlen: q.s.length,
        sent: S.sent,
        form: !S.sent,
        bad: S.rtry && !(q.t.trim() && q.s.trim()),
        send: this.need(() => this.setState(q.t.trim() && q.s.trim() ? { sent: true, rtry: false } : { rtry: true })),
        again: set({ sent: false, req: { t: '', e: '', s: '', l: '' } }),
      });
    }
    // 리뷰
    if (S.r === 'review') {
      const p = byId(S.id) || byId('saejae'),
        ok = S.rd && S.rd <= TODAY,
        miss = [
          [ok, '다녀온 날짜'],
          [!S.rseen || S.rw.length, '보고 온 작품'],
          [S.rs, '만족도'],
          [S.rv, '지금 모습'],
          [S.rv !== 'etc' || S.ro.trim(), '기타에 적을 한 줄'],
        ]
          .filter((x) => !x[0])
          .map((x) => x[1]),
        last = p.day ? '20' + p.day.replace(/\./g, '-') : '';
      Object.assign(O, {
        p: P(p),
        rd: S.rd,
        setRd: val('rd'),
        days: [
          ['오늘', TODAY],
          ['어제', '2026-12-21'],
        ].map(([t, d]) => this.chip(S.rd === d, t, set({ rd: d }))),
        rwk: [
          ...p.works.map((t) =>
            this.chip(
              S.rseen && S.rw.includes(t),
              t,
              set({ rseen: true, rw: S.rw.includes(t) ? S.rw.filter((x) => x !== t) : [...S.rw, t] }),
            ),
          ),
          this.chip(!S.rseen, '작품은 안 봤어요', set({ rseen: !S.rseen, rw: [] })),
        ],
        stars: [1, 2, 3, 4, 5].map((n) => ({
          n,
          on: S.rs === n,
          l: '5점 중 ' + n + '점',
          c: n <= S.rs ? '#cf3425' : '#fff',
          pick: set({ rs: n }),
        })),
        rsT: S.rs ? S.rs + '점' : '',
        vts: Object.keys(VOTE).map((i) => this.chip(S.rv === i, VOTE[i], set({ rv: i }))),
        fx: !S.rv
          ? ''
          : S.rv !== 'ok'
            ? '운영자가 확인한 뒤 장소 정보에 반영해요.'
            : !ok
              ? '다녀온 날짜를 고르면 마지막 확인일에 반영돼요.'
              : S.rd > last
                ? '올리면 마지막 확인일이 바뀌어요. ' + (last ? dot(last) + '\u00a0→\u00a0' : '') + dot(S.rd)
                : '이미 더 최근에 확인된 곳이라 마지막 확인일은 그대로 둬요.',
        rtg: TAGS.map((t) =>
          this.chip(S.rt.includes(t), t, set({ rt: S.rt.includes(t) ? S.rt.filter((x) => x !== t) : [...S.rt, t] })),
        ),
        isEtc: S.rv === 'etc',
        ro: S.ro,
        setRo: val('ro'),
        roBad: S.rtry && !S.ro.trim() ? 'true' : 'false',
        rxLen: S.rx.length,
        rx: S.rx,
        setRx: val('rx'),
        pics: Array.from({ length: S.rp }, (_, i) => ({ i })),
        addPic: set({ rp: Math.min(4, S.rp + 1) }),
        warn: S.rtry && miss.length > 0,
        miss: '아직 안 고른 것: ' + miss.join(', '),
        cancel: this.go('place', p.id),
        post: () => {
          if (miss.length) return this.setState({ rtry: true });
          const nr = {
            id: p.id,
            d: S.rd,
            w: S.rw,
            s: S.rs,
            v: S.rv,
            o: S.rv === 'etc' ? S.ro.trim() : '',
            x: S.rx,
            t: S.rt,
          };
          this.setState({
            recs: S.redit ? S.recs.map((y) => (y === S.redit ? { ...nr, ed: true } : y)) : [...S.recs, nr],
            r: 'records',
            id: '',
            tab: 'been',
            rf: '',
          });
          this.say(S.redit ? '고쳤어요' : '기록에 남겼어요');
        },
        postT: S.redit ? '고친 내용 저장' : '기록 남기기',
      });
    }
    // 여행 상세. 지출(exp)은 일정과 잇지 않고, 정산 메시지를 쓸 때만 읽음
    if (S.r === 'trip') {
      const t = S.trips.find((x) => x.t === S.id) || S.trips[0],
        X = S.exp[t.t] || [],
        sum = X.reduce((a, x) => a + x.a, 0),
        put = (l, more) => this.setState({ exp: { ...S.exp, [t.t]: l }, ...(more || {}) });
      const num = (v) => {
          const n = String(v).replace(/\D/g, '').slice(0, 9);
          return n ? won(+n) : '';
        },
        F = (key, err) => {
          const f = S[key],
            up = (k, g) => (e) =>
              this.setState({ [key]: { ...this.state[key], [k]: g ? g(e.target.value) : e.target.value }, [err]: '' });
          return {
            ...f,
            bn: S[err] && !f.n.trim() ? 'true' : 'false',
            ba: S[err] && !+f.a.replace(/,/g, '') ? 'true' : 'false',
            setN: up('n'),
            setA: up('a', num),
            setW: up('who'),
            setD: up('d'),
            setM: up('m'),
          };
        };
      const bad = (f) =>
          !f.n.trim() && !+f.a.replace(/,/g, '')
            ? '지출 항목과 금액을 적어 주세요.'
            : !f.n.trim()
              ? '지출 항목을 적어 주세요.'
              : !+f.a.replace(/,/g, '')
                ? '금액을 적어 주세요.'
                : '',
        row = (f, id) => ({ id, n: f.n.trim(), a: +f.a.replace(/,/g, ''), who: f.who.trim(), d: f.d, m: f.m.trim() });
      Object.assign(O, {
        xT: won(sum),
        xN: '총 지출, ' + X.length + '건',
        xf: F('xf', 'xt'),
        xo: S.xo,
        xoR: S.xo ? 'rotate(180deg)' : 'none',
        xMore: set({ xo: !S.xo }),
        xErr: !!S.xt,
        xErrT: S.xt,
        xRef: (el) => {
          this.xi = el;
        },
        xWho: [...new Set(X.map((x) => x.who).filter(Boolean))],
        xHas: X.length > 0,
        xNone: !X.length,
        xAdd: (e) => {
          e.preventDefault();
          const b = bad(S.xf);
          if (b) return this.setState({ xt: b });
          put([row(S.xf, Date.now()), ...X], { xf: this.fresh.xf, xt: '', xcut: null });
          if (this.xi) this.xi.focus();
        },
        xL: X.map((x) => {
          const ed = !!S.xe && S.xe.id === x.id,
            s = [x.who && x.who + ' 결제', x.d && +x.d.slice(5, 7) + '월 ' + +x.d.slice(8) + '일', x.m]
              .filter(Boolean)
              .join(', ');
          return {
            ...x,
            ed,
            view: !ed,
            at: won(x.a),
            s,
            hasS: !!s,
            eL: x.n + ' 고치기',
            dL: x.n + ' 지우기',
            edit: () => this.setState({ xe: { ...x, a: won(x.a) }, xet: '', xcut: null }),
            del: () =>
              put(
                X.filter((y) => y !== x),
                { xcut: { x, i: X.indexOf(x), k: t.t } },
              ),
          };
        }),
        xe: S.xe ? F('xe', 'xet') : { n: '', a: '', who: '', d: '', m: '' },
        xeErr: !!S.xet,
        xeErrT: S.xet,
        xOff: set({ xe: null, xet: '' }),
        xSave: (e) => {
          e.preventDefault();
          const b = bad(S.xe);
          if (b) return this.setState({ xet: b });
          put(
            X.map((x) => (x.id === S.xe.id ? row(S.xe, x.id) : x)),
            { xe: null, xet: '' },
          );
        },
        xCut: !!S.xcut,
        xCutT: S.xcut ? S.xcut.x.n + ' ' + won(S.xcut.x.a) + '원을 지웠어요' : '',
        xUndo: () => {
          const l = [...X];
          l.splice(S.xcut.i, 0, S.xcut.x);
          put(l, { xcut: null });
        },
      });
      // 메시지. 고친 글은 상황마다 남기고, 지출 줄은 손대지 않았으면 새 내역으로 바꿔 줌
      const day = t.d === '날짜 미정' ? '' : t.d,
        blk = X.map((x) => x.n + x.a + x.who).join('|');
      const W = this.crew(t.t).map((m) => m.n),
        TPL = {
          cost: costT(t, X, settle(X, W), W),
          plan:
            t.t +
            ' 일정이에요.\n' +
            (day ? day + '\n' : '') +
            '\n' +
            this.planOf(t)
              .map(
                (d, i) =>
                  i +
                  1 +
                  '일: ' +
                  (d
                    .filter((x) => x.pid && byId(x.pid).s !== 'gone')
                    .map((x) => x.n)
                    .join(', ') || '자유 시간'),
              )
              .join('\n') +
            '\n\n일정 보기 https://rethere.example/t/8Fk2Qz',
          meet:
            t.t +
            ' 집합 안내예요.\n\n날짜: ' +
            day.split(' – ')[0] +
            '\n시간: \n장소: \n\n늦을 것 같으면 미리 알려 주세요.',
          pack:
            t.t +
            ' 준비물이에요.\n\n- 신분증\n- 편한 신발\n- 보조 배터리\n- 각자 필요한 약\n\n빠진 것이 있으면 알려 주세요.',
          chg: t.t + ' 일정이 바뀌었어요.\n\n바뀌기 전: \n바뀐 뒤: \n이유: \n\n확인하면 답장 부탁해요.',
          free: '',
        };
      const base = TPL[S.mt],
        mk = t.t + '|' + S.mt,
        D = S.md[mk],
        cost = S.mt === 'cost',
        v = D ? D.t : base,
        moved = cost && !!D && D.b !== blk,
        blank = v
          .split('\n')
          .filter((l) => /\S:\s*$/.test(l))
          .map((l) => l.replace(/:\s*$/, '').trim());
      const drop = () => {
          const m = { ...S.md };
          delete m[mk];
          return m;
        },
        no = !v.trim(),
        after = blank.length ? ' 빈칸이 ' + blank.length + '곳 있어요' : '';
      O.mNoteT = moved
        ? '지출이 바뀌었어요. 기본 문구로 되돌리면 새 금액으로 채워져요.'
        : v.length > 200
          ? '200자가 넘어 카카오톡으로는 보낼 수 없어요. 복사하거나 다른 앱으로 보내 주세요.'
          : cost && !X.length
            ? '여행 정산에 지출을 적으면 내역과 총액이 채워져요.'
            : blank.length
              ? '아직 빈칸이에요: ' + blank.join(', ')
              : '';
      Object.assign(O, {
        mTs: [
          ['cost', '여행 경비 정산'],
          ['plan', '여행 일정 공유'],
          ['meet', '집합 시간과 장소'],
          ['pack', '준비물'],
          ['chg', '일정과 장소 변경'],
          ['free', '자유 메시지'],
        ].map(([i, l]) => this.chip(S.mt === i, l, set({ mt: i }))),
        mV: v,
        mEd: !!D && v !== base,
        mNo: no,
        mNoK: no || v.length > 200,
        mLen: v.length + ' / 200',
        mWarn: cost || S.mt === 'plan',
        mWarnT: cost
          ? '보내기 전에 일행이 아닌 사람이 있는 방인지 확인하세요.'
          : '링크를 받은 사람은 누구나 일정을 볼 수 있고, 보낸 뒤에는 끌 수 없어요.',
        mNote: !!O.mNoteT,
        mPh: S.mt === 'free' ? '하고 싶은 말을 적어 주세요' : '',
        mRef: (el) => {
          this.ma = el;
        },
        setM: (e) => {
          const x = e.target.value;
          this.setState({ md: x === base ? drop() : { ...S.md, [mk]: { t: x, b: D ? D.b : blk } } });
        },
        mReset: () => this.setState({ md: drop() }),
        mCopy: () =>
          this.copy(v).then((ok) =>
            this.say(ok ? '복사했어요.' + after : '복사하지 못했어요. 글을 직접 선택해 복사해 주세요'),
          ),
        mKakao: () => this.send(v, '카카오톡'),
        mShare: () => this.send(v, '보낼 앱'),
      });
    }
    // 여행 상세의 일정, 여행 만들기, 공유받은 여행
    if (['trip', 'tripnew', 'shared'].includes(S.r)) {
      const t = S.trips.find((x) => x.t === S.id) || S.trips[0];
      if (t) {
        const G = this.planOf(t),
          days = tripDays(t, G.length),
          here = G.flat(),
          gone = here.filter((x) => x.pid && byId(x.pid).s === 'gone'),
          rest = t.p.filter((i) => !here.some((x) => x.pid === i)),
          ro = S.r === 'shared',
          setP = (g, more) => this.setState({ plan: { ...S.plan, [t.t]: g }, ...(more || {}) });
        const off = (x) => ({ trips: S.trips.map((y) => (y === t ? { ...y, p: y.p.filter((i) => i !== x.pid) } : y)) }),
          drop = (x) => {
            setP(
              G.map((d) => d.filter((y) => y !== x)),
              { ...off(x), pe: null },
            );
            this.say('일정에서 뺐어요');
          };
        const rows = (d) =>
          d.map((x, i) => {
            const p = x.pid ? P(byId(x.pid)) : {},
              nx = d[i + 1],
              ed = !ro && !!S.pe && S.pe.id === x.id,
              far =
                nx && x.pid && nx.pid && byId(x.pid).s !== 'gone' && byId(nx.pid).s !== 'gone'
                  ? kmOf(byId(x.pid).ll, byId(nx.pid).ll)
                  : 0;
            return {
              ...p,
              st: p.s || '',
              n: x.n,
              isP: !!x.pid,
              isT: !x.pid,
              tmT: x.tm || '미정',
              memo: x.memo,
              hasMemo: !!x.memo,
              rel: p.works ? p.area + ', ' + p.work : '',
              ed,
              view: !ed,
              eL: x.n + ' 고치기',
              hasGap: far > 0,
              gap: far ? nx.n + '까지 직선거리 ' + far.toFixed(1) + 'km' : '',
              edit: () =>
                this.setState({
                  pe: { id: x.id, tm: x.tm, memo: x.memo, day: String(G.findIndex((g) => g.includes(x))) },
                  pa: null,
                }),
              drop: () => drop(x),
            };
          });
        const up = (key, k) => (e) =>
            this.setState({ [key]: { ...this.state[key], [k]: e.target.value }, paErr: false }),
          shut = { pa: null, paErr: false },
          offD = (id, i) => days[i] && (byId(id).offD || []).includes(days[i].slice(5)),
          warn = (id, i, f) =>
            offD(id, i)
              ? this.setState({
                  dlg: 'off',
                  pend: {
                    t: byId(id).name + '은 ' + byId(id).off + '에 쉬어요. ' + mdT(days[i]) + '에 그래도 넣을까요?',
                    f,
                  },
                })
              : f(),
          addPid = (i, id, tm) =>
            warn(id, i, () =>
              setP(
                G.map((d, j) =>
                  j === i ? byTime([...d, { id: Date.now(), pid: id, n: byId(id).name, tm: tm || '', memo: '' }]) : d,
                ),
                { ...shut, trips: S.trips.map((y) => (y === t && !y.p.includes(id) ? { ...y, p: [...y.p, id] } : y)) },
              ),
            );
        const md = Math.min(S.mday, G.length - 1),
          pts = G[md].filter((x) => x.pid && byId(x.pid).s !== 'gone').map((x) => ({ n: x.n, ll: byId(x.pid).ll })),
          la = pts.map((o) => o.ll[0]),
          lo = pts.map((o) => o.ll[1]),
          at = (v, L, a, b) => {
            const lo_ = Math.min(...L),
              hi = Math.max(...L);
            return hi - lo_ < 0.0001 ? (a + b) / 2 : a + ((v - lo_) / (hi - lo_)) * (b - a);
          },
          pin = pts.map((o, i) => ({
            k: i + 1,
            n: o.n,
            x: at(o.ll[1], lo, 22, 78).toFixed(1),
            y: (100 - at(o.ll[0], la, 26, 82)).toFixed(1),
          }));
        Object.assign(O, {
          tp: { ...t, n: t.p.length + '곳' },
          tpTabs: [
            ['plan', '일정'],
            ['cost', '정산과 메시지'],
            ['mem', '일행과 메모'],
            ['log', '기록'],
          ].map(([i, l]) => ({
            ...this.chip(S.tt === i, l, i === 'log' ? this.go('log', t.t) : set({ tt: i })),
            ln: S.tt === i ? '#cf3425' : 'transparent',
            fg: S.tt === i ? '#cf3425' : '#6d6860',
          })),
          tt_plan: S.tt === 'plan',
          tt_cost: S.tt === 'cost',
          tt_mem: S.tt === 'mem',
          openShare: set({ dlg: 'share' }),
          tpEdit: this.go('tripnew', t.t, {
            nw: { n: t.t, s: t.s || '', e: t.e || '', p: [...t.p], was: t.t },
            nwx: '',
          }),
          tpGone: gone.length > 0,
          tpGoneT: gone.map((x) => x.n).join(', ') + (gone.length > 1 ? ' 등' : '') + ', 지금은 없어진 촬영지예요',
          tpGoneDrop: () => {
            setP(G.map((d) => d.filter((x) => !gone.includes(x))));
            this.say('일정에서 뺐어요');
          },
          dayO: G.map((_, i) => ({ v: String(i), t: i + 1 + '일' + (days[i] ? ', ' + mdT(days[i]) : '') })),
          dayL: G.map((d, i) => ({
            label: i + 1 + '일',
            date: days[i] ? mdT(days[i]) + ' ' + wday(days[i]) + '요일' : '날짜 미정',
            rows: rows(d),
            addT: i + 1 + '일 일정 추가',
            none: !d.length,
            adding: S.pa === i,
            shut: S.pa !== i,
            add: set({ pa: i, paf: { n: '', tm: '' }, paErr: false, pe: null }),
          })),
          pe: {
            ...(S.pe || { tm: '', memo: '', day: '0' }),
            setT: up('pe', 'tm'),
            setM: up('pe', 'memo'),
            setD: up('pe', 'day'),
          },
          peOff: set({ pe: null }),
          peSave: (e) => {
            e.preventDefault();
            const q = here.find((x) => x.id === S.pe.id),
              g = G.map((d) => d.filter((x) => x !== q)),
              k = +S.pe.day,
              f = () => setP(g, { pe: null });
            g[k] = byTime([...g[k], { ...q, tm: S.pe.tm, memo: S.pe.memo.trim() }]);
            if (q.pid && !G[k].includes(q)) warn(q.pid, k, f);
            else f();
          },
          pa: { ...S.paf, setN: up('paf', 'n'), setT: up('paf', 'tm') },
          paErr: S.paErr,
          paOff: set(shut),
          paSave: (e) => {
            e.preventDefault();
            const n = S.paf.n.trim();
            if (!n) return this.setState({ paErr: true });
            setP(
              G.map((d, j) => (j === S.pa ? byTime([...d, { id: Date.now(), n, tm: S.paf.tm, memo: '' }]) : d)),
              shut,
            );
          },
          paL: S.saved
            .filter((i) => !here.some((x) => x.pid === i) && byId(i).s !== 'gone')
            .map((i) => ({ label: byId(i).name, pick: () => addPid(S.pa, i, S.paf.tm) })),
          hasRest: rest.length > 0 && !ro,
          rest: rest.map((i) => ({
            n: byId(i).name,
            to: G.map((_, j) => ({ label: j + 1 + '일에 넣기', pick: () => addPid(j, i) })),
          })),
          mdC: G.length > 1 ? G.map((_, i) => this.chip(md === i, i + 1 + '일', set({ mday: i }))) : [],
          rm: {
            pins: pin,
            pts: pin.map((o) => o.x + ',' + o.y).join(' '),
            lab: md + 1 + '일 가는 순서. ' + (pts.map((o) => o.n).join(', ') || '장소 없음'),
            note: pts.length ? '실제 길이 아니라 직선으로 이었어요.' : '이날은 아직 장소가 없어요.',
          },
          shL: 'https://rethere.example/t/8Fk2Qz',
          shRef: (el) => {
            this.sl = el;
          },
          shCopy: () =>
            this.copy('https://rethere.example/t/8Fk2Qz', this.sl).then((ok) =>
              this.say(ok ? '링크를 복사했어요' : '복사하지 못했어요. 링크를 직접 선택해 주세요'),
            ),
          shView: this.go('shared', t.t),
          takeTrip: this.need(set({ dlg: 'take', tkD: '', tkx: false, tkp: null })),
          openImg: set({ dlg: 'img' }),
          imL: G.map((d, i) => ({
            label: i + 1 + '일',
            date: days[i] ? mdT(days[i]) : '',
            p:
              d
                .filter((x) => x.pid && byId(x.pid).s !== 'gone')
                .map((x) => x.n)
                .join(', ') || '자유 시간',
          })),
          imSave: () => this.saveImg(t, O.imL),
          tpWho: this.crew(t.t).length > 1,
          tpWhoT:
            this.crew(t.t)
              .map((m) => m.n)
              .join(', ') + '. 10분 전 지은 님이 고쳤어요',
        });
        O.paPick = O.paL.length > 0;
      }
    }
    if (S.r === 'tripnew') {
      const f = S.nw,
        up = (k) => (e) => this.setState({ nw: { ...this.state.nw, [k]: e.target.value }, nwx: '' }),
        dup = S.trips.some((x) => x.t === f.n.trim() && x.t !== f.was),
        late = f.s && f.e && f.e < f.s,
        L = [...new Set([...f.p, ...S.saved])].filter((i) => byId(i).s !== 'gone');
      Object.assign(O, {
        nwT: f.was ? '여행 고치기' : '새 여행',
        nwH: f.was ? '여행 고치기' : '어떤 여행인가요?',
        nwB: f.was ? '저장' : '여행 만들기',
        nwIsEdit: !!f.was,
        nw: { ...f, setN: up('n'), setS: up('s'), setE: up('e') },
        nwErr: !!S.nwx,
        nwErrT: S.nwx,
        nwBn: S.nwx && (!f.n.trim() || dup) ? 'true' : 'false',
        nwBs: S.nwx && !f.s ? 'true' : 'false',
        nwBe: S.nwx && late ? 'true' : 'false',
        nwC: f.p.length ? f.p.length + '곳을 골랐어요' : '고르지 않고 만들어도 돼요',
        nwL: L.map((i) => ({
          ...P(byId(i)),
          on: f.p.includes(i) ? 'true' : 'false',
          tap: () => this.setState({ nw: { ...f, p: f.p.includes(i) ? f.p.filter((x) => x !== i) : [...f.p, i] } }),
        })),
        openDel: set({ dlg: 'del' }),
        doDel: () => {
          this.setState({
            trips: S.trips.filter((x) => x.t !== f.was),
            trash: [{ t: S.trips.find((x) => x.t === f.was) }, ...S.trash],
            dlg: '',
            r: 'records',
            id: '',
            tab: 'trip',
          });
          this.say('여행을 지웠어요');
        },
        nwSave: (e) => {
          e.preventDefault();
          const n = f.n.trim(),
            x = !n
              ? '여행 이름을 적어 주세요.'
              : !f.s
                ? '가는 날을 골라 주세요.'
                : dup
                  ? '같은 이름의 여행이 있어요.'
                  : late
                    ? '오는 날이 가는 날보다 빨라요.'
                    : '';
          if (x) return this.setState({ nwx: x });
          const s = f.s,
            eD = f.e || s,
            t = { t: n, d: spanT(s, eD), s, e: eD, p: f.p },
            mv = (o) => {
              const c = { ...o };
              if (f.was && f.was !== n && c[f.was]) {
                c[n] = c[f.was];
                delete c[f.was];
              }
              return c;
            },
            plan = mv(S.plan),
            k = tripDays(t, 1).length,
            g = plan[n];
          if (g && g.length > k) plan[n] = [...g.slice(0, k - 1), byTime(g.slice(k - 1).flat())];
          this.setState({
            trips: f.was ? S.trips.map((y) => (y.t === f.was ? t : y)) : [t, ...S.trips],
            plan,
            exp: mv(S.exp),
            mem: mv(S.mem),
            note: mv(S.note),
            ...this.fresh,
            tt: 'plan',
            r: 'trip',
            id: n,
          });
          this.say(f.was ? '저장했어요' : '여행을 만들었어요');
        },
      });
    }
    // 가입, 내 정보
    if (S.r === 'join') {
      const f = S.jn,
        L = [
          ['age', '만 14세 이상이에요', false],
          ['use', '이용약관에 동의해요', true],
          ['priv', '개인정보 수집과 이용에 동의해요', true],
        ],
        all = L.every(([k]) => f[k]);
      Object.assign(O, {
        jn: f,
        jnLen: f.n.length,
        jnSetN: (e) => this.setState({ jn: { ...f, n: e.target.value }, jnx: '' }),
        jnBn: S.jnx && !f.n.trim() ? 'true' : 'false',
        jnErr: !!S.jnx,
        jnErrT: S.jnx,
        jnAll: all ? 'true' : 'false',
        jnTapAll: () => this.setState({ jn: { ...f, age: !all, use: !all, priv: !all }, jnx: '' }),
        jnL: L.map(([k, t, doc]) => ({
          t,
          doc,
          dl: t.split('에 ')[0] + ' 보기',
          on: f[k] ? 'true' : 'false',
          tap: () => this.setState({ jn: { ...f, [k]: !f[k] }, jnx: '' }),
        })),
        jnSave: (e) => {
          e.preventDefault();
          const x = !f.n.trim() ? '이름을 적어 주세요.' : !all ? '세 가지 모두 동의해야 시작할 수 있어요.' : '';
          if (x) return this.setState({ jnx: x });
          this.setState({ user: true, nm: f.n.trim(), r: 'records', id: '' });
          this.say(f.n.trim() + ' 님, 환영해요');
        },
      });
    }
    if (S.r === 'me') {
      const ST3 = ['요청 받음', '찾는 중', '지도에 올림'];
      Object.assign(O, {
        meView: !S.meE,
        meEd: S.meE,
        meN: S.meN,
        setMeN: val('meN'),
        meEdit: set({ meE: true, meN: S.nm }),
        meSave: (e) => {
          e.preventDefault();
          const n = S.meN.trim();
          if (!n) return;
          this.setState({ nm: n, meE: false });
          this.say('이름을 바꿨어요');
        },
        openQuit: set({ dlg: 'quit' }),
        alL: [
          ['a', '다녀온 다음 날', '오후 1시에 리뷰를 쓸 곳을 모아 알려 드려요'],
          ['b', '일행이 일정을 고쳤을 때', '누가 무엇을 바꿨는지 알려 드려요'],
          ['c', '방영 기념일', '저장한 작품이 10주년 같은 날을 맞으면 알려 드려요'],
        ].map(([k, t, d]) => ({
          t,
          d,
          on: S.al[k] ? 'true' : 'false',
          tap: () => this.setState({ al: { ...S.al, [k]: !S.al[k] } }),
        })),
        rqL: [
          ['폭싹 속았수다', '유채꽃밭 옆 돌담길을 나란히 걷던 장면', 1, '12월 18일 요청'],
          ['도깨비', '책을 보다 마주친 헌책방', 2, '', 'baedari'],
        ].map(([t, s, k, d, id]) => ({
          t,
          s,
          d,
          done: k === 2,
          wait: k < 2,
          ol: t + ' 장소 보기',
          open: id ? this.go('place', id) : () => {},
          st: ST3.map((x, i) => ({ t: x, on: i === k ? 'true' : 'false' })),
        })),
      });
    }
    // 고객센터
    if (S.r === 'help') {
      const f = S.hp,
        okE = /^\S+@\S+\.\S+$/.test(f.e),
        h = (k) => (e) => this.setState({ hp: { ...this.state.hp, [k]: e.target.value }, hpx: '' });
      Object.assign(O, {
        fqL: [
          [
            '‘확인 중’은 무슨 뜻인가요?',
            '촬영지로 등록됐지만 지금 모습을 알려 준 사람이 아직 없다는 뜻이에요. 다녀와서 리뷰를 남기면 바뀌어요.',
          ],
          [
            '없어진 촬영지는 왜 지우지 않나요?',
            '모르고 찾아가는 일을 막으려고 남겨 둬요. 대신 길찾기를 감추고 일정에 담을 수 없게 했어요.',
          ],
          [
            '작품 장면 사진은 왜 없나요?',
            '장면과 포스터는 저작권이 있어 쓰지 않아요. 장면은 글로 적고 사진은 다녀온 분이 직접 찍은 것만 보여 드려요.',
          ],
          [
            '찾는 작품이 없어요',
            '작품 이름과 기억나는 장면을 알려 주시면 찾아서 등록해요. 메뉴의 촬영지 찾기 요청에서 보낼 수 있어요.',
          ],
          [
            '여행 정산은 누가 볼 수 있나요?',
            '함께 가는 일행만 볼 수 있어요. 보기 링크나 여행 기록에는 정산과 메모가 나오지 않아요.',
          ],
        ].map(([q, a]) => ({ q, a })),
        hp: f,
        hpC: ['이용 방법', '계정', '장소 정보', '그 밖에'].map((t) =>
          this.chip(f.c === t, t, () => this.setState({ hp: { ...f, c: t } })),
        ),
        setHpe: h('e'),
        setHpt: h('t'),
        hpErr: !!S.hpx,
        hpErrT: S.hpx,
        hpBe: S.hpx && !okE ? 'true' : 'false',
        hpBt: S.hpx && !f.t.trim() ? 'true' : 'false',
        hpSend: (e) => {
          e.preventDefault();
          const x = !okE ? '답장 받을 이메일을 확인해 주세요.' : !f.t.trim() ? '내용을 적어 주세요.' : '';
          if (x) return this.setState({ hpx: x });
          this.setState({ hp: { c: '이용 방법', e: '', t: '' } });
          this.say('문의를 보냈어요. 이메일로 답장할게요');
        },
      });
    }
    // 신고, 정보 고치기, 탈퇴
    const pick1 = (L, k) => L.map((t) => this.chip(S[k] === t, t, set({ [k]: t })));
    Object.assign(O, {
      openReport: set({ dlg: 'report', rp: '' }),
      rpC: pick1(['가지 않고 쓴 것 같아요', '사람 얼굴이 보여요', '광고예요', '그 밖에'], 'rp'),
      rpNo: !S.rp,
      rpSend: () => {
        this.setState({ dlg: '', rp: '' });
        this.say('신고를 받았어요');
      },
      fxC: pick1(['없어졌어요', '들어갈 수 없어요', '위치가 달라요', '쉬는 날이 달라요', '작품이 달라요'], 'fx_'),
      fxNo: !S.fx_,
      fxt: S.fxt,
      setFxt: val('fxt'),
      fxSend: () => {
        this.setState({ dlg: '', fx_: '', fxt: '' });
        this.say('운영자에게 알렸어요. 확인하고 고칠게요');
      },
      soonFix: (e) => {
        e.preventDefault();
        this.setState({ dlg: 'fix', fx_: '', fxt: '' });
      },
      doQuit: () => {
        this.setState({
          dlg: '',
          mem: {},
          note: {},
          lists: [],
          trash: [],
          nt: [],
          user: false,
          r: 'home',
          id: '',
          recs: [],
          saved: [],
          trips: [],
          plan: {},
          exp: {},
          q: '',
        });
        this.say('탈퇴했어요. 그동안 고마웠어요');
      },
    });
    // 운영
    if (S.r === 'admin') {
      const T = S.adt,
        Q = S.aq[T] || [],
        a = Q.find((x) => x.t === S.adk) || Q[0],
        end = (m) => {
          this.setState({
            aq: { ...S.aq, [T]: Q.filter((x) => x !== a) },
            adk: '',
            af: { n: '', a: '', l: '', k: '촬영지' },
            afx: '',
            ac: '',
          });
          this.say(m);
        },
        f = S.af,
        up = (k) => (e) => this.setState({ af: { ...this.state.af, [k]: e.target.value }, afx: '' });
      Object.assign(O, {
        adT: [
          ['req', '찾기 요청'],
          ['chg', '달라진 곳'],
          ['rep', '신고'],
        ].map(([i, l]) => ({
          ...this.chip(T === i, l, set({ adt: i, adk: '', afx: '', ac: '' }), S.aq[i].length),
          ln: T === i ? '#cf3425' : 'transparent',
          fg: T === i ? '#cf3425' : '#6d6860',
        })),
        adHas: !!a,
        adNone: !a,
        adL: Q.map((x) => ({
          ...x,
          on: x === a,
          bg: x === a ? '#e8e1d5' : 'transparent',
          pick: set({ adk: x.t, afx: '', ac: '' }),
        })),
        ad: a
          ? {
              ...a,
              now: a.id ? ST[byId(a.id).s] + (byId(a.id).day ? ', 마지막 확인 ' + byId(a.id).day : '') : '',
              v: a.v || '',
              open: this.go('place', a.id || 'dabang'),
            }
          : {},
        ad_req: T === 'req' && !!a,
        ad_chg: T === 'chg' && !!a,
        ad_rep: T === 'rep' && !!a,
        af: { ...f, setN: up('n'), setA: up('a'), setL: up('l') },
        afK: ['촬영지', '세트', '배경지'].map((t) =>
          this.chip(f.k === t, t, () => this.setState({ af: { ...f, k: t } })),
        ),
        afErr: !!S.afx,
        afErrT: S.afx,
        adReg: (e) => {
          e.preventDefault();
          const m = [
            ['n', '장소 이름'],
            ['a', '주소'],
            ['l', '근거 링크'],
          ]
            .filter(([k]) => !f[k].trim())
            .map((x) => x[1]);
          if (m.length) return this.setState({ afx: '아직 안 적은 것: ' + m.join(', ') });
          end('지도에 올리고 요청한 분께 알렸어요');
        },
        adNo: () => end('찾지 못했다고 알렸어요'),
        acS: ['방문 가능', '방문 불가', '없어진 촬영지'].map((t) => this.chip(S.ac === t, t, set({ ac: t }))),
        acNo: !S.ac,
        acSave: () => end(a.t + ' 상태를 바꿨어요'),
        acKeep: () => end('그대로 뒀어요'),
        arHide: () => end('리뷰를 지우고 쓴 분께 알렸어요'),
        arKeep: () => end('그대로 뒀어요'),
      });
    }
    // 정산: 낸 사람을 모두 적었을 때만 누가 누구에게 보낼지 계산함. 남는 원 단위는 낸 사람이 냄
    const T0 = S.trips.find((x) => x.t === S.id) || S.trips[0];
    if (['trip', 'settle'].includes(S.r) && T0) {
      const t = T0,
        X = S.exp[t.t] || [],
        M = this.crew(t.t),
        K = settle(
          X,
          M.map((m) => m.n),
        ),
        nm = (i) => M[i].n,
        kk = (x) => t.t + '|' + nm(x.f) + '|' + nm(x.t) + '|' + x.a,
        sum = X.reduce((a, x) => a + x.a, 0);
      const raw = (m) => ({ ...m, n: m.me ? '' : m.n }),
        setM = (l) => this.setState({ mem: { ...S.mem, [t.t]: l.map(raw) } }),
        NO = S.note[t.t] || [],
        setN = (l, more) => this.setState({ note: { ...S.note, [t.t]: l }, ...(more || {}) }),
        own = M.some((m) => m.me && m.own),
        who = (m) =>
          m.left
            ? '나간 사람. 정산에는 남아 있어요'
            : m.own
              ? '여행을 만든 사람'
              : m.ghost
                ? '이름만 적은 사람'
                : m.as
                  ? '일행. ‘' + m.as + '’으로 적었던 사람'
                  : '일행';
      // 이름만 적은 사람과 이을 수 있는 일행. 이미 이은 사람은 뺀다
      const lkC = M.filter((m) => !m.me && !m.ghost && !m.left && !m.as),
        lkX = X.filter((x) => x.who === S.lk),
        lkN = M.filter((m) => m.n !== S.lk).length;
      Object.assign(O, {
        tp: { ...t, n: t.p.length + '곳' },
        xT: won(sum),
        xHas: X.length > 0,
        openInv: set({ dlg: 'inv' }),
        go_settle: this.go('settle', t.t),
        backCost: this.go('trip', t.t, { tt: 'cost' }),
        stP: won(K.per),
        stN: K.N,
        stOk: !K.miss && K.out.length > 0,
        stMiss: X.length > 0 && K.miss > 0,
        stMissT:
          '한 사람당 ' +
          won(K.per) +
          '원이에요. 낸 사람이 비어 있는 지출이 ' +
          K.miss +
          '건 있어 누가 보낼지는 아직 계산하지 않았어요.',
        stL: K.out.map((x) => ({ f: nm(x.f), to: nm(x.t), at: won(x.a) })),
        stC: M.map((m, i) => {
          const l = K.out.filter((x) => x.f === i || x.t === i),
            got = l.length > 0 && l[0].t === i;
          return {
            n: m.n,
            i: m.n[0],
            ghost: m.ghost ? 'true' : 'false',
            me: m.me,
            zero: !l.length,
            sum: !l.length ? '' : (got ? '받을 돈 ' : '보낼 돈 ') + won(l.reduce((a, x) => a + x.a, 0)) + '원',
            l: l.map((x) => {
              const d = !!S.paid[kk(x)],
                mine = !!m.me && x.f === i;
              return {
                t: x.f === i ? nm(x.t) + '에게 보낼 금액' : nm(x.f) + '에게 받을 돈',
                s: d ? '보냈다고 했어요. 받은 사람의 확인을 기다려요' : '아직 보내지 않았어요',
                at: won(x.a),
                mine,
                on: d,
                dT: d ? '되돌리기' : '송금 완료',
                copy: () =>
                  this.copy(String(x.a), this.top).then((ok) =>
                    this.say(ok ? '금액을 복사했어요' : '복사하지 못했어요'),
                  ),
                done: () => this.setState({ paid: { ...S.paid, [kk(x)]: !d } }),
              };
            }),
          };
        }).sort((a, b) => (b.me ? 1 : 0) - (a.me ? 1 : 0)),
        stSend: () =>
          this.send(
            costT(
              t,
              X,
              K,
              M.map((m) => m.n),
            ),
            '카카오톡',
          ),
        mmL: M.map((m) => ({
          n: m.n,
          i: m.n[0],
          r: who(m) + (m.me ? ', 나' : ''),
          ghost: m.ghost || m.left ? 'true' : 'false',
          canX: own && !m.me,
          canL: own && !!m.ghost && lkC.length > 0,
          link: set({ dlg: 'link', lk: m.n, lkP: '', lkS: false }),
          oL: m.n + (m.left || m.ghost ? ' 정산에서 빼기' : ' 내보내기'),
          out: () => {
            if (X.length && !m.left && !m.ghost) {
              setM(M.map((y) => (y === m ? { ...y, left: true } : y)));
              return this.say(m.n + ' 님을 내보냈어요. 정산에서는 계속 나눠요');
            }
            if (X.some((x) => x.who === m.n))
              return this.say(m.n + ' 님이 낸 지출이 있어요. 낸 사람을 먼저 고쳐 주세요');
            setM(M.filter((y) => y !== m));
            this.say(m.n + ' 님을 뺐어요');
          },
          canF: !m.me && !m.ghost && !m.left && !S.fr.some((f) => f.n === m.n),
          addF: () => {
            this.setState({ fr: [...S.fr, { n: m.n, w: true }] });
            this.say(m.n + ' 님에게 친구 요청을 보냈어요');
          },
        })),
        mmG: !own && M.some((m) => m.ghost),
        lk: S.lk,
        lkP: S.lkP,
        lkL: lkC.map((m) => ({ n: m.n, i: m.n[0], on: S.lkP === m.n, pick: set({ lkP: m.n }) })),
        lkAsk: S.lkS,
        lkNext: (e) => {
          e.preventDefault();
          if (S.lkP) this.setState({ lkS: true });
        },
        lkBack: set({ lkS: false }),
        lkCost: lkX.length
          ? lkX.length + '건, ' + won(lkX.reduce((a, x) => a + x.a, 0)) + '원이 ' + S.lkP + ' 님이 낸 것으로 바뀌어요'
          : S.lk + ' 이름으로 낸 지출은 없어요',
        lkPer: M.length + '명에서 ' + lkN + '명으로 줄어요',
        lkPerT: X.length
          ? '총액 ' +
            won(sum) +
            '원은 그대로이고, 한 사람당 ' +
            won(K.per) +
            '원에서 ' +
            won(Math.floor(sum / lkN)) +
            '원이 돼요'
          : '',
        lkDo: () => {
          this.setState({
            dlg: '',
            exp: { ...S.exp, [t.t]: X.map((x) => (x.who === S.lk ? { ...x, who: S.lkP } : x)) },
            mem: {
              ...S.mem,
              [t.t]: M.filter((m) => m.n !== S.lk).map((m) => raw(m.n === S.lkP ? { ...m, as: S.lk } : m)),
            },
          });
          this.say(S.lk + ', ' + S.lkP + ' 님을 이었어요');
        },
        mmN: S.mmN,
        setMmN: val('mmN'),
        mmAdd: (e) => {
          e.preventDefault();
          const n = S.mmN.trim();
          if (!n) return;
          if (M.some((m) => m.n === n)) return this.say('같은 이름이 있어요');
          this.setState({ mem: { ...S.mem, [t.t]: [...M.map(raw), { n, ghost: true }] }, mmN: '' });
        },
        noL: NO.map((o) => ({
          ...o,
          on: o.k ? 'true' : 'false',
          deco: o.k ? 'line-through' : 'none',
          fg: o.k ? '#6d6860' : '#211e1c',
          dL: o.t + ' 지우기',
          by: o.w + ' 님이 적음',
          tap: () => setN(NO.map((y) => (y === o ? { ...o, k: !o.k } : y))),
          del: () => setN(NO.filter((y) => y !== o)),
        })),
        noN: S.noN,
        setNoN: val('noN'),
        noAdd: (e) => {
          e.preventDefault();
          if (S.noN.trim()) setN([...NO, { t: S.noN.trim(), w: S.nm, k: false }], { noN: '' });
        },
        ivL: S.fr
          .filter((f) => !f.ask && !f.w && !M.some((m) => m.n === f.n))
          .map((f) => {
            const d = !!S.ivd[t.t + f.n];
            return {
              n: f.n,
              i: f.n[0],
              b: d ? '초대함' : '초대',
              off: d,
              tap: () => {
                this.setState({ ivd: { ...S.ivd, [t.t + f.n]: true } });
                this.say(f.n + ' 님에게 알렸어요. 수락하면 일행이 돼요');
              },
            };
          }),
        ivKakao: () =>
          this.send(
            t.t + '에 함께 가요. 수락하면 일정을 같이 고칠 수 있어요.\nhttps://rethere.example/i/3Wm9Tc',
            '카카오톡',
          ),
        ivCopy: () =>
          this.copy('https://rethere.example/i/3Wm9Tc', this.top).then((ok) =>
            this.say(ok ? '초대 링크를 복사했어요' : '복사하지 못했어요'),
          ),
      });
      O.ivNone = !O.ivL.length;
    }
    // 여행 기록. 일정에 담은 곳 가운데 리뷰를 쓴 곳만 모음
    if (S.r === 'log' && T0) {
      const t = T0,
        l = S.recs
          .filter((r) => t.p.includes(r.id) && (!t.s || (r.d >= t.s && r.d <= (t.e || t.s))))
          .sort((a, b) => a.d.localeCompare(b.d)),
        w = t.p.filter((i) => byId(i).s !== 'gone' && !l.some((r) => r.id === i)),
        past = t.e && t.e < TODAY;
      Object.assign(O, {
        lg: { ...t, d: t.d + ', ' + l.length + '곳' },
        lgHas: l.length > 0,
        lgNone: !l.length,
        lgWait: !!past && w.length > 0,
        lgWaitT: w.map((i) => byId(i).name).join(', ') + (w.length > 1 ? ' 리뷰가' : ' 리뷰가') + ' 아직 없어요',
        lgWrite: w.length ? this.go('review', w[0]) : () => {},
        lgL: l.map((r) => {
          const p = byId(r.id);
          return {
            ...this.rec(r),
            ym: r.d.slice(0, 4) + '년 ' + +r.d.slice(5, 7) + '월',
            hasThen: !!p.then,
            thenY: p.then ? p.then[0] : '',
            thenT: p.then ? p.then[1] : '',
          };
        }),
        lgCopy: () =>
          this.copy('https://rethere.example/r/5Hd8Lp', this.top).then((ok) =>
            this.say(ok ? '링크를 복사했어요. 누구나 볼 수 있어요' : '복사하지 못했어요'),
          ),
        lgTake: this.need(set({ dlg: 'take', tkD: '', tkx: false, tkp: l.map((r) => r.id) })),
      });
    }
    // 내 일정으로 담기: 장소, 순서, 며칠째인지만 가져옴
    if (S.dlg === 'take' && T0) {
      const t = T0,
        G = S.tkp
          ? [S.tkp]
          : this.planOf(t).map((d) => d.filter((x) => x.pid && byId(x.pid).s !== 'gone').map((x) => x.pid));
      Object.assign(O, {
        tkD: S.tkD,
        setTkD: (e) => this.setState({ tkD: e.target.value, tkx: false }),
        tkErr: S.tkx,
        tkB: S.tkx ? 'true' : 'false',
        tkSave: (e) => {
          e.preventDefault();
          if (!S.tkD) return this.setState({ tkx: true });
          let n = t.t;
          while (S.trips.some((x) => x.t === n)) n += ' 2';
          const end = new Date(S.tkD + 'T00:00:00Z');
          end.setUTCDate(end.getUTCDate() + G.length - 1);
          const eD = end.toISOString().slice(0, 10);
          this.setState({
            trips: [{ t: n, d: spanT(S.tkD, eD), s: S.tkD, e: eD, p: G.flat() }, ...S.trips],
            plan: {
              ...S.plan,
              [n]: G.map((d) =>
                d.map((i, k) => ({ id: Date.now() + k + Math.random(), pid: i, n: byId(i).name, tm: '', memo: '' })),
              ),
            },
            ...this.fresh,
            tt: 'plan',
            dlg: '',
            r: 'trip',
            id: n,
          });
          this.say('내 일정에 담았어요');
        },
      });
    }
    if (S.dlg === 'off')
      Object.assign(O, {
        ofT: S.pend ? S.pend.t : '',
        ofGo: () => {
          const f = S.pend && S.pend.f;
          this.setState(
            {
              dlg: '',
              pend: null,
              ...(f
                ? {}
                : {
                    trips: S.trips.map((y) => (y.t === S.id ? { ...y, p: ['saejae'] } : y)),
                    plan: {
                      ...S.plan,
                      [S.id]: [[{ id: 1, pid: 'saejae', n: '문경새재 오픈세트장', tm: '', memo: '' }]],
                    },
                  }),
            },
            () => f && f(),
          );
        },
      });
    // 나만의 목록
    Object.assign(O, {
      liC: [
        this.chip(!S.li, '전체', set({ li: '' }), S.saved.length),
        ...S.lists.map((l) =>
          this.chip(S.li === l.n, l.n, set({ li: l.n }), l.p.filter((i) => S.saved.includes(i)).length),
        ),
      ],
      liSel: !!S.li,
      liDel: () => {
        this.setState({ lists: S.lists.filter((l) => l.n !== S.li), li: '' });
        this.say('목록을 지웠어요. 저장한 곳은 그대로예요');
      },
      liNew: set({ dlg: 'list', lip: '', liN: '' }),
      liN: S.liN,
      setLiN: val('liN'),
      liL: S.lists.map((l) => ({
        t: l.n,
        n: l.p.length + '곳',
        on: S.lip && l.p.includes(S.lip) ? 'true' : 'false',
        tap: () =>
          S.lip &&
          this.setState({
            lists: S.lists.map((y) =>
              y === l ? { ...l, p: l.p.includes(S.lip) ? l.p.filter((i) => i !== S.lip) : [...l.p, S.lip] } : y,
            ),
          }),
      })),
      liAdd: (e) => {
        e.preventDefault();
        const n = S.liN.trim();
        if (!n || S.lists.some((l) => l.n === n)) return;
        this.setState({
          lists: [...S.lists, { n, p: S.lip ? [S.lip] : [] }],
          liN: '',
          ...(S.lip ? {} : { dlg: '', li: n }),
        });
        this.say('목록을 만들었어요');
      },
      trL: S.trash.map((x) => ({
        t: x.t.t,
        back: () => {
          this.setState({ trips: [x.t, ...S.trips], trash: S.trash.filter((y) => y !== x) });
          this.say('여행을 되살렸어요');
        },
      })),
    });
    // 초대, 알림, 친구
    if (S.r === 'invite')
      Object.assign(O, {
        ivYes: this.need(() => {
          const n = '강릉 겨울 바다';
          if (S.trips.some((x) => x.t === n)) return this.go('trip', n)();
          this.setState({
            trips: [{ t: n, d: '1월 16일 – 17일', s: '2027-01-16', e: '2027-01-17', p: ['jumunjin'] }, ...S.trips],
            plan: { ...S.plan, [n]: [[{ id: 91, pid: 'jumunjin', n: '주문진 방사제', tm: '15:00', memo: '' }], []] },
            mem: {
              ...S.mem,
              [n]: [
                { n: '지은', own: true },
                { n: S.nm, me: true },
              ],
            },
            ...this.fresh,
            tt: 'plan',
            r: 'trip',
            id: n,
          });
          this.say('일행이 됐어요. 함께 고칠 수 있어요');
        }),
        ivNo: () => {
          this.setState({ r: 'home', id: '' });
          this.say('초대는 알림에 남겨 둘게요');
        },
      });
    const NT = [
      [
        '오늘',
        [
          [
            'a',
            '지은 님이 영월 주말 여행을 고쳤어요',
            '1일 점심 시간이 바뀌었어요',
            '10분 전',
            this.trip('영월 주말 여행'),
          ],
          [
            'b',
            '지은 님이 강릉 겨울 바다에 초대했어요',
            '12월 31일까지 수락할 수 있어요',
            '2시간 전',
            this.go('invite'),
          ],
        ],
      ],
      [
        '지난 알림',
        [
          [
            'c',
            '도깨비가 방영 10주년이에요',
            '그 장소들은 지금 어떤 모습일까요?',
            '12월 2일',
            this.go('work', '도깨비'),
          ],
          [
            'd',
            '찾아 달라고 한 장소를 지도에 올렸어요',
            '도깨비, 배다리 헌책방골목',
            '11월 30일',
            this.go('place', 'baedari'),
          ],
          [
            'e',
            '별마로천문대는 어땠나요?',
            '다녀왔다면 지금 모습을 알려 주세요',
            '11월 9일',
            this.go('review', 'byeol'),
          ],
        ],
      ],
    ];
    Object.assign(O, {
      ntNew: S.nt.length > 0,
      bellL: S.nt.length ? '알림, 새 소식 ' + S.nt.length + '개' : '알림',
      ntAll: set({ nt: [] }),
      ntG: NT.map(([t, l]) => ({
        t,
        l: l.map(([k, a, b, d, f]) => ({
          t: a,
          s: b,
          d,
          on: S.nt.includes(k) ? 'true' : 'false',
          open: (e) => {
            this.setState({ nt: S.nt.filter((x) => x !== k) });
            f(e);
          },
        })),
      })),
    });
    if (S.r === 'me') {
      const n = S.fr.filter((f) => !f.ask && !f.w).length,
        a = S.fr.filter((f) => f.ask).length;
      O.frT = '친구 ' + n + '명' + (a ? ', 받은 요청 ' + a + '건' : '');
    }
    if (S.r === 'friends') {
      const L = S.fr.map((f) => ({
        n: f.n,
        i: f.n[0],
        ask: !!f.ask,
        w: !!f.w,
        s: f.ask ? '친구가 되고 싶어 해요' : f.w ? '수락을 기다리고 있어요' : '',
        nT: f.ask ? '거절' : f.w ? '취소' : '끊기',
        yes: () => {
          this.setState({ fr: S.fr.map((y) => (y === f ? { n: f.n } : y)) });
          this.say(f.n + ' 님과 친구가 됐어요');
        },
        no: () => this.setState({ fr: S.fr.filter((y) => y !== f) }),
      }));
      Object.assign(O, {
        frCopy: () =>
          this.copy('RT4K7M', this.top).then((ok) => this.say(ok ? '친구 코드를 복사했어요' : '복사하지 못했어요')),
        frG: [
          { t: '받은 요청', l: L.filter((f) => f.ask) },
          { t: '보낸 요청', l: L.filter((f) => f.w) },
          { t: '내 친구', l: L.filter((f) => !f.ask && !f.w) },
        ].filter((g) => g.l.length),
        frNone: !L.length,
        frC: S.frC,
        setFrC: (e) => this.setState({ frC: e.target.value.toUpperCase(), frx: false }),
        frErr: S.frx,
        frAdd: (e) => {
          e.preventDefault();
          if (S.frC.trim().length !== 6) return this.setState({ frx: true });
          this.setState({ frC: '' });
          this.say('친구 요청을 보냈어요');
        },
      });
    }
    // 운영: 장소 자료 고치기와 되돌리기
    if (S.r === 'admin') {
      const on = S.adt === 'edit',
        L = PLACES.filter((p) => nos(p.name).includes(nos(S.aeq))),
        p = byId(S.aeid),
        cur = S.aed[p.id] || { n: p.name, a: p.addr, s: ST[p.s], p: !!p.proofs },
        f = S.aef || cur,
        H = S.aeh.filter((h) => h.id === p.id),
        put = (o) => this.setState({ aef: { ...f, ...o } }),
        dif = [
          ['n', '장소 이름'],
          ['a', '주소'],
          ['s', '지금 상태'],
          ['p', '확인 아이콘'],
        ].filter(([k]) => f[k] !== cur[k]),
        sh = (v) => (v === true ? '붙임' : v === false ? '없음' : v);
      Object.assign(O, {
        ae_on: on,
        aeq: S.aeq,
        setAeq: val('aeq'),
        aeL: L.map((x) => ({
          t: x.name,
          s: x.do + ' ' + x.gu,
          d: ST[x.s],
          on: x === p,
          bg: x === p ? '#e8e1d5' : 'transparent',
          pick: set({ aeid: x.id, aef: null }),
        })),
        ae: {
          t: cur.n,
          ...f,
          p: f.p ? 'true' : 'false',
          setN: (e) => put({ n: e.target.value }),
          setA: (e) => put({ a: e.target.value }),
          tapP: () => put({ p: !f.p }),
        },
        aeS: ['방문 가능', '방문 불가', '확인 중', '없어진 촬영지'].map((t) =>
          this.chip(f.s === t, t, () => put({ s: t })),
        ),
        aeNo: !dif.length,
        aeSave: (e) => {
          e.preventDefault();
          if (!dif.length) return;
          this.setState({
            aed: { ...S.aed, [p.id]: f },
            aef: null,
            aeh: [
              ...dif.map(([k, t]) => ({
                id: p.id,
                k,
                d: '방금',
                t: t + ': ' + sh(cur[k]) + ' → ' + sh(f[k]),
                w: S.nm,
                o: cur[k],
              })),
              ...S.aeh,
            ],
          });
          this.say('저장했어요');
        },
        aeH: H.map((h) => ({
          ...h,
          can: h.k !== '',
          undo: () => {
            this.setState({
              aed: { ...S.aed, [p.id]: { ...cur, [h.k]: h.o } },
              aef: null,
              aeh: S.aeh.map((y) => (y === h ? { ...h, k: '', t: h.t + ', 되돌림' } : y)),
            });
            this.say('되돌렸어요');
          },
        })),
      });
      O.adT = [
        ...O.adT,
        {
          ...this.chip(on, '장소 자료', set({ adt: 'edit', aef: null }), PLACES.length),
          ln: on ? '#cf3425' : 'transparent',
          fg: on ? '#cf3425' : '#6d6860',
        },
      ];
      if (on) {
        O.adHas = false;
        O.adNone = false;
      }
    }
    return O;
  }
  crew(n) {
    return (this.state.mem[n] || [{ me: true, own: true }]).map((m) => (m.me ? { ...m, n: this.state.nm } : m));
  }
  // 날짜별 장소만 담은 그림을 만들어 내려받음
  saveImg(t, L) {
    try {
      const c = document.createElement('canvas'),
        W = 1080,
        H = 420 + L.length * 200;
      c.width = W;
      c.height = H;
      const g = c.getContext('2d'),
        b = g.createLinearGradient(0, 0, 0, H);
      b.addColorStop(0, '#e8e1d5');
      b.addColorStop(1, '#f5f0e8');
      g.fillStyle = b;
      g.fillRect(0, 0, W, H);
      const w = (s, x, y, f, k) => {
          g.font = f;
          g.fillStyle = k;
          g.fillText(s, x, y, W - 160);
        },
        P = "'Pretendard Variable', Pretendard, sans-serif";
      w(t.t, 80, 150, '700 68px ' + P, '#211e1c');
      w(t.d, 80, 210, '400 34px ' + P, '#6d6860');
      L.forEach((d, i) => {
        const y = 320 + i * 200;
        w(d.label + '  ' + d.date, 80, y, '700 36px ' + P, '#211e1c');
        w(d.p, 80, y + 58, '400 36px ' + P, '#211e1c');
      });
      w('Re:There', 80, H - 64, "500 40px 'Noto Serif KR', serif", '#211e1c');
      const a = document.createElement('a');
      a.download = t.t + '.png';
      a.href = c.toDataURL('image/png');
      a.click();
      this.setState({ dlg: '' });
      this.say('이미지를 저장했어요');
    } catch (e) {
      this.say('저장하지 못했어요. 화면을 갈무리해 주세요');
    }
  }
  trip(t) {
    return this.go('trip', t, { ...this.fresh, md: this.state.md, tt: 'plan' });
  }
  // 일정에 담긴 곳만 보여 줌. 담은 뒤에 없어진 곳은 알려 주려고 남겨 둠
  planOf(t) {
    const g = this.state.plan[t.t] || [],
      n = Math.max(1, g.length, tripDays(t, 1).length);
    return Array.from({ length: n }, (_, i) =>
      (g[i] || []).filter((x) => !x.pid || t.p.includes(x.pid) || byId(x.pid).s === 'gone'),
    );
  }
  // 복사가 막힌 브라우저에서는 글 상자를 골라 복사
  async copy(v, el) {
    try {
      await navigator.clipboard.writeText(v);
      return true;
    } catch (e) {
      try {
        (el || this.ma).focus();
        (el || this.ma).select();
        return document.execCommand('copy');
      } catch (x) {
        return false;
      }
    }
  }
  // 기기의 공유 창을 열고, 없으면 복사해서 붙여 넣게 함
  async send(v, app) {
    if (navigator.share) {
      try {
        await navigator.share({ text: v });
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }
    this.say(
      (await this.copy(v))
        ? '메시지를 복사했어요. ' + app + '에 붙여 넣어 주세요'
        : '복사하지 못했어요. 글을 직접 선택해 복사해 주세요',
    );
  }
  rec(r) {
    const p = byId(r.id);
    return {
      ...this.P(p),
      dd: +r.d.slice(8),
      wd: wday(r.d) + '요일',
      full: dot(r.d),
      rw: r.w.length ? r.w.join(', ') : '작품은 안 봤어요',
      vt: VOTE[r.v] + (r.o ? ': ' + r.o : ''),
      vok: r.v === 'ok',
      s: r.s,
      starT: '만족도 ' + r.s + '점' + (r.ed ? ', 수정됨' : ''),
      edit: this.go('review', r.id, {
        rd: r.d,
        rw: r.w,
        rseen: r.w.length > 0,
        rs: r.s,
        rv: r.v,
        rt: r.t || [],
        ro: r.o || '',
        rx: r.x || '',
        redit: r,
      }),
      x: r.x,
      hasX: !!r.x,
      again: this.go('review', r.id),
      del: () => {
        this.setState({ recs: this.state.recs.filter((x) => x !== r) });
        this.say('기록을 지웠어요');
      },
    };
  }
  render() {
    const v = this.renderVals(),
      { r, user } = this.state,
      Screen = r === 'home' && !user ? Landing : SCREENS[r] || SCREENS.err;
    return (
      <div className="rs" id="rt" ref={v.topRef}>
        <Header v={v} />
        <main>
          <Screen v={v} />
        </main>
        <Footer v={v} />
        <Dialogs v={v} />
      </div>
    );
  }
}
