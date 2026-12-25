import MapBox from '../components/MapBox.jsx';
import { KOREA_PATH, KOREA_PATH_2 } from '../data/koreaPath.js';

// 작품 상세
export default function Work({ v }) {
  return (
    <div className="wk wrap">
      <nav className="crumb" aria-label="지금 위치">
        <a href="#rt" onClick={v.go_works}>
          작품
        </a>
        <span aria-hidden="true">&gt;</span>
        <span>{v.w.t}</span>
      </nav>
      <p className="pl-kick">SCENE → PLACE</p>
      <h1>{v.w.t}</h1>
      <p className="pl-lead">
        {v.w.k} · {v.w.y} → 촬영지 {v.wAll}
      </p>
      <p className="pl-stat">
        <strong data-s={v.wHas ? 'ok' : 'wait'}>지금 갈 수 있는 곳 {v.wOk}</strong>
        <span>확인 중 {v.wWait}</span>
        <span>갈 수 없는 곳 {v.wGone}</span>
      </p>

      <div className="pl-grid">
        <div className="pl-main">
          <figure className="pl-hero">
            <i />
            <i />
            <i />
            <i />
            <span className="pl-tag">SCENE / {v.w.y}</span>
            <div className="pl-photo" style={{ backgroundImage: v.w.photo, backgroundPosition: v.w.pos }}>
              {v.w.noimg && (
                <span className="wk-year" aria-hidden="true">
                  {v.w.y}
                </span>
              )}
            </div>
            <figcaption>{v.w.noimg ? '장면 사진 준비 중' : v.w.t + ' 촬영지 · 예시'}</figcaption>
          </figure>

          {v.wHas && (
            <section className="wk-list">
              <div className="pl-h">
                <h2>장면을 따라가 보세요</h2>
                <div className="wk-tabs">
                  {v.wst.map((c, idx) => (
                    <button key={idx} onClick={c.pick} aria-pressed={c.on}>
                      {c.label} {c.n}
                    </button>
                  ))}
                </div>
              </div>
              {v.wps.map((p, idx) => (
                <article key={idx} className="wk-scn" data-on={p.cur} onMouseEnter={p.over}>
                  <div
                    className="wk-th"
                    style={{ backgroundImage: p.photo, backgroundPosition: p.photoPos, filter: p.gray }}
                  />
                  <div>
                    <small>{p.hasEp ? p.lead : '회차 확인 중'}</small>
                    <h3>
                      <a href="#rt" onClick={p.open}>
                        {p.name}
                      </a>
                    </h3>
                    <p>{p.sc2}</p>
                    <p className="pl-stat">
                      <strong data-s={p.s}>{p.stT}</strong>
                      <span>{p.area}</span>
                      {p.when && <span>{p.when}</span>}
                      {p.proof && <span>공식 자료 확인</span>}
                    </p>
                  </div>
                  <button className="wk-sv" onClick={p.save} aria-pressed={p.saved} aria-label={p.svL}>
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill={p.svFill}
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 3.500h12v17L12 16l-6 4.500Z" />
                    </svg>
                  </button>
                </article>
              ))}
              {v.wFew && <p className="wk-few">{v.wFewT}</p>}
            </section>
          )}
          {v.wEmpty && (
            <section className="wk-none">
              <h2>장소 목록을 준비하고 있어요</h2>
              <p>촬영지 {v.wAll}을 하나씩 확인해 올리고 있어요. 먼저 보고 싶은 장면이 있으면 알려 주세요.</p>
            </section>
          )}
        </div>

        <aside className="pl-side">
          <h2>이 작품을 여행으로</h2>
          <dl>
            <dt>종류</dt>
            <dd>{v.w.k}</dd>
            <dt>공개 연도</dt>
            <dd>{v.w.y}</dd>
            <dt>촬영지</dt>
            <dd>{v.wAll}</dd>
          </dl>
          <div className="wk-go">
            {v.wHas ? (
              <button className="pl-red" onClick={v.wMap}>
                지도에서 모두 보기 →
              </button>
            ) : (
              <button className="pl-red" onClick={v.go_request}>
                먼저 찾아 달라고 하기 →
              </button>
            )}
          </div>
          {v.wHas && (
            <MapBox v={v} className="mp pl-map wk-map">
              <svg viewBox={v.m.vb} preserveAspectRatio="xMidYMid slice" role="img" aria-label="촬영지 위치 지도">
                <path d={KOREA_PATH} fill="#e3dfd6" />
                <path d={KOREA_PATH_2} fill="#faf7f1" stroke="#c9c2b7" strokeWidth={v.m.sw} strokeLinejoin="round" />
              </svg>
              {v.m.pins.map((n, idx) => (
                <button
                  key={idx}
                  className="pin"
                  onClick={n.pick}
                  aria-pressed={n.on}
                  aria-label={n.lab}
                  style={{ left: n.l, top: n.top, transform: n.tf, zIndex: n.z }}
                >
                  <span>{n.t}</span>
                </button>
              ))}
              <div className="zm">
                <button onClick={v.m.zin} aria-label="지도 크게">
                  +
                </button>
                <button onClick={v.m.zout} aria-label="지도 작게">
                  −
                </button>
              </div>
            </MapBox>
          )}
        </aside>
      </div>
    </div>
  );
}
