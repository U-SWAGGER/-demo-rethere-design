import { KOREA_PATH, KOREA_PATH_2 } from '../data/koreaPath.js';

// 작품 상세
export default function Work({ v }) {
  return (
    <>
      <nav className="crumb wrap" aria-label="지금 위치">
        <a href="#rt" onClick={v.go_works}>
          작품
        </a>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M9.500 5.500 16 12l-6.500 6.500" />
        </svg>
        <span>{v.w.t}</span>
      </nav>
      <section className="wrap wh">
        <div>
          <p className="sub">{v.w.meta}</p>
          <h1 className="wt">{v.w.t}</h1>
          <dl className="stat">
            <div>
              <dt>촬영지</dt>
              <dd>{v.wAll}</dd>
            </div>
            <div>
              <dt>지금 갈 수 있는 곳</dt>
              <dd>{v.wOk}</dd>
            </div>
            <div>
              <dt>확인 중</dt>
              <dd>{v.wWait}</dd>
            </div>
            <div>
              <dt>갈 수 없는 곳</dt>
              <dd>{v.wGone}</dd>
            </div>
          </dl>
        </div>
        <div className="wbk">
          <div className="bk" style={{ background: v.w.kb, color: v.w.kf }}>
            <span className="bt" aria-hidden="true" style={{ fontSize: '30px' }}>
              {v.w.t}
            </span>
            <span className="by">{v.w.y}</span>
            {v.w.hasimg && <div className="bi" style={{ backgroundImage: v.w.bg, backgroundPosition: v.w.pos }}></div>}
            {v.w.noimg && <span className="bf" aria-hidden="true"></span>}
          </div>
        </div>
      </section>
      {v.wHas && (
        <section className="wrap sec" style={{ paddingTop: '56px' }}>
          <div className="split">
            <div>
              <div className="head" style={{ alignItems: 'center', flexWrap: 'wrap', marginBottom: '20px' }}>
                <h2 className="h2">장면을 따라가 보세요</h2>
                <div className="chips">
                  {v.wst.map((c, idx) => (
                    <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                      {c.label} <span style={{ fontSize: '14px', opacity: '.8' }}>{c.n}</span>
                    </button>
                  ))}
                </div>
              </div>
              {v.wps.map((p, idx) => (
                <article key={idx} className="scn" style={{ background: p.curBg }} onMouseEnter={p.over}>
                  <div className="ld">
                    {p.hasEp && <>{p.lead}</>}
                    {p.noEp && (
                      <span
                        className="cap"
                        style={{
                          display: 'block',
                          fontFamily: "'Pretendard Variable', sans-serif",
                          fontWeight: '500',
                          lineHeight: '1.4',
                          whiteSpace: 'normal',
                        }}
                      >
                        회차
                        <br />
                        확인 중
                      </span>
                    )}
                  </div>
                  <div style={{ minWidth: '0' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <a className="nm" href="#rt" onClick={p.open}>
                        {p.name}
                      </a>
                      {p.proof && (
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          role="img"
                          aria-label="공식 자료로 확인된 촬영지"
                        >
                          <g transform="translate(0 -1.500)">
                            <path
                              d="M3.100 4.100H20.900A1.100 1.100 0 0 1 22 5.200V8.200H2V5.200A1.100 1.100 0 0 1 3.100 4.100Z"
                              fill="#323870"
                            />
                            <path
                              d="M7.700 4.100H11L8.900 8.200H5.600ZM14.700 4.100H18L15.900 8.200H12.600Z"
                              fill="#CFC8E2"
                            />
                            <path
                              d="M2 9H22V20.200A2.800 2.800 0 0 1 19.200 23H4.800A2.800 2.800 0 0 1 2 20.200Z"
                              fill="#6560A6"
                            />
                            <path
                              d="M8.300 15.900 10.900 18.400 15.700 13.300"
                              stroke="#fff"
                              strokeWidth="2.200"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </g>
                        </svg>
                      )}
                    </h3>
                    <p style={{ marginTop: '2px' }}>{p.sc2}</p>
                    <div style={{ marginTop: '6px', display: 'flex', flexWrap: 'wrap', gap: '0 14px' }}>
                      <span className="sub" style={{ fontSize: '15px' }}>
                        {p.area}
                      </span>
                      <span className="st">
                        <span className="pill">
                          {p.ok && (
                            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                              <circle cx="9" cy="9" r="8.500" fill="#323870" />
                              <path
                                d="M5.300 9.300 7.900 11.800 12.700 6.600"
                                fill="none"
                                stroke="#fff"
                                strokeWidth="1.800"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                          {p.gone && (
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 18 18"
                              fill="none"
                              stroke="#5D6080"
                              strokeWidth="1.600"
                              strokeLinecap="round"
                              aria-hidden="true"
                            >
                              <circle cx="9" cy="9" r="7.700" />
                              <path d="M6.300 6.300l5.400 5.400M11.700 6.300l-5.400 5.400" />
                            </svg>
                          )}
                          {p.wait && (
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 18 18"
                              fill="none"
                              stroke="#5D6080"
                              strokeWidth="1.600"
                              aria-hidden="true"
                            >
                              <circle cx="9" cy="9" r="7.700" strokeDasharray="2.600 2.200" />
                            </svg>
                          )}
                          {p.stT}
                        </span>
                        <span className="cap" style={{ fontWeight: '500' }}>
                          {p.when}
                        </span>
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {p.hasimg && (
                      <div
                        className="im th"
                        style={{ backgroundImage: p.bg, backgroundPosition: p.pos, filter: p.gray }}
                      ></div>
                    )}
                    <button className="sv" onClick={p.save} aria-pressed={p.saved} aria-label={p.svL}>
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill={p.svFill}
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6.500 4h11v16.500L12 16.200 6.500 20.500Z" />
                      </svg>
                    </button>
                  </div>
                </article>
              ))}
              {v.wFew && (
                <p className="sub" style={{ padding: '18px 0', borderTop: '1px solid #E2DAE4' }}>
                  {v.wFewT}
                </p>
              )}
            </div>
            <aside className="stick">
              <div className="mp" ref={v.boxRef} style={{ aspectRatio: '11 / 12' }}>
                <svg viewBox={v.m.vb} preserveAspectRatio="xMidYMid slice" role="img" aria-label="촬영지 위치 지도">
                  <path d={KOREA_PATH} fill="#DCDCE6" />
                  <path d={KOREA_PATH_2} fill="#FBF8F6" stroke="#CBC5D6" strokeWidth={v.m.sw} strokeLinejoin="round" />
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
                    <span style={{ background: n.bg, color: n.fg }}>{n.t}</span>
                  </button>
                ))}
                <div className="zm">
                  <button onClick={v.m.zin} aria-label="지도 크게">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  <button onClick={v.m.zout} aria-label="지도 작게">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                    </svg>
                  </button>
                </div>
              </div>
              <a href="#rt" className="btn sec2" onClick={v.wMap} style={{ width: '100%', marginTop: '12px' }}>
                큰 지도에서 보기
              </a>
            </aside>
          </div>
        </section>
      )}
      {v.wEmpty && (
        <section className="wrap" style={{ paddingTop: '56px' }}>
          <div className="empty">
            <p className="h3">장소 목록을 준비하고 있어요</p>
            <p className="sub">
              촬영지 {v.w.n}곳을 하나씩 확인해 올리고 있어요. 먼저 보고 싶은 장면이 있으면 알려 주세요.
            </p>
            <a href="#rt" className="btn pri" onClick={v.go_request}>
              먼저 찾아 달라고 하기
            </a>
          </div>
        </section>
      )}
    </>
  );
}
