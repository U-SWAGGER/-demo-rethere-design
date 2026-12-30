import { Component } from 'react';
import FILM from '../../lib/film.js';
import RT from '../../lib/store.js';

export default class HomeWebLogic extends Component {
  film = (c) => {
    if (this._f) this._f();
    this._f = c
      ? FILM(
          c,
          () => this.state.on !== false,
          (i) => this.setState({ fi: i }),
        )
      : null;
  };
  state = { on: true };
  vals() {
    const on = this.state.on;
    return {
      on,
      off: !on,
      run: on ? 'running' : 'paused',
      lab: on ? '필름 멈추기' : '필름 움직이기',
      flip: () => this.setState({ on: !on }),
    };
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

  componentDidMount() {
    this._s = () => this.forceUpdate();
    try {
      window.addEventListener('storage', this._s);
    } catch (e) {}
  }
  componentWillUnmount() {
    try {
      window.removeEventListener('storage', this._s);
    } catch (e) {}
  }

  glint(k) {
    clearTimeout(this._g);
    this.setState({ sp: 0 });
    setTimeout(() => this.setState({ sp: k }), 0);
    this._g = setTimeout(() => this.setState({ sp: 0 }), 1100);
  }
  renderVals() {
    const R = RT.load();
    return {
      ...this.vals(R),
      film: this.film,
      fno: '0' + ((this.state.fi || 0) + 1),
      fnm: ['도깨비', '미스터 션샤인', '응답하라 1994'][this.state.fi || 0],
      fprev: () => this._f && this._f.step && this._f.step(-1),
      fnext: () => this._f && this._f.step && this._f.step(1),
      tg: (() => {
        const g = R.gms
            .filter((x) => x.day <= RT.TODAY)
            .sort((a, b) => (a.day < b.day ? 1 : a.day > b.day ? -1 : b.id - a.id))[0],
          d = R.gv[g.id] !== undefined;
        return {
          q: g.q,
          o: d ? '‘' + g.o[R.gv[g.id]][0] + '’ 골랐어요' : g.o.map((o) => o[0]).join(' vs '),
          b: d ? '결과 보기' : '골라 보기',
          go: () => RT.save({ ct: 'G' }),
        };
      })(),
      nav: this.nav(R),
      recs: [48, 40, 4].map((id, n) => {
        const p = RT.places().find((x) => x.id === id),
          v = RT.view(p),
          on = R.lists.some((l) => l.ps.includes(id));
        return {
          ...v,
          on,
          off: !on,
          vs: v.sl === '확인 중' ? '방문 여부 확인 중' : v.sl,
          no2: 'SCENE 00' + (n + 1),
          dt: v.st === 'o' ? '#b9cfa4' : v.st === 'w' ? '#e3c27c' : '#dd9a80',
          stO: !v.c,
          stV: v.c,
          hl: v.t + (on ? ' 저장 취소' : ' 저장'),
          sp: this.state.sp === id,
          pc: this.state.sp === id ? 'popped' : '',
          save: () => {
            if (RT.toggle(id)) this.glint(id);
            else this.forceUpdate();
          },
        };
      }),
      rec0: () => RT.save({ mw: 0, reg: '' }),
      q: this.state.q || '',
      setQ: (e) => {
        RT.save({ q: e.target.value });
        this.setState({ q: e.target.value });
      },
      srch: (e) => {
        e.preventDefault();
        e.currentTarget.querySelector('a').click();
      },
      go: {
        map: () => RT.save({ mw: 0, reg: '' }),
        w1: () => RT.save({ wid: 1 }),
        w100: () => RT.save({ wid: 100 }),
        w204: () => RT.save({ wid: 204 }),
        w163: () => RT.save({ wid: 163 }),
        w205: () => RT.save({ wid: 205 }),
        w131: () => RT.save({ wid: 131 }),
        w94: () => RT.save({ wid: 94 }),
        w33: () => RT.save({ wid: 33 }),
        p2: () => RT.save({ pid: 2 }),
        p5: () => RT.save({ pid: 5 }),
        p3: () => RT.save({ pid: 3 }),
      },
    };
  }
}
