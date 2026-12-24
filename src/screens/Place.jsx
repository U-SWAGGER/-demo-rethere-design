import { KOREA_PATH, KOREA_PATH_2 } from '../data/koreaPath.js';

// 장소 상세
export default function Place({ v }) {
  return (
    <>
      <nav className="crumb wrap" aria-label="지금 위치">
        <a href="#rt" onClick={v.up}>
          {v.upT}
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
        <span>{v.p.name}</span>
      </nav>
      <section className="wrap">
        <p className="sub">
          {v.p.addr}, {v.p.kind}
        </p>
        <h1 className="h1" style={{ marginTop: '2px' }}>
          {v.p.name}
        </h1>
        <div className="pg">
          <div className="im phero" style={{ backgroundImage: v.p.bg, backgroundPosition: v.p.pos, filter: v.p.gray }}>
            {v.p.noimg && (
              <span className="noim" style={{ padding: '24px' }}>
                현장 사진을 기다리고 있어요. 다녀오셨다면 첫 사진을 남겨 주세요.
              </span>
            )}
          </div>
          <div className="pbody">
            <p style={{ marginTop: '24px', fontSize: '19px', lineHeight: '1.7' }}>{v.p.sc}</p>
            {v.p.gone && <p style={{ fontSize: '19px', lineHeight: '1.7' }}>{v.p.why}</p>}
            {v.then && (
              <section className="blk">
                <h2 className="h2">그때와 지금</h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
                    gap: '12px',
                  }}
                >
                  <div
                    className="then-card"
                    style={{
                      minHeight: '280px',
                      padding: '24px',
                      borderRadius: '16px',
                      background: '#323870',
                      color: '#fff',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '24px',
                    }}
                  >
                    <span className="time-label">ARCHIVE FRAME&nbsp; / &nbsp;그때</span>
                    <div className="big" style={{ fontSize: '44px' }}>
                      {v.thenY}
                    </div>
                    <p
                      style={{
                        fontFamily: "'Noto Serif KR', serif",
                        fontWeight: '600',
                        fontSize: '19px',
                        lineHeight: '1.75',
                        letterSpacing: '-.03em',
                      }}
                    >
                      {v.thenT}
                    </p>
                  </div>
                  <div className="now-card" style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="time-label now-label">FIELD NOTE&nbsp; / &nbsp;지금</span>
                    <div
                      className="im"
                      style={{ flex: '1', minHeight: '220px', backgroundImage: v.p.bg, backgroundPosition: '50% 76%' }}
                    ></div>
                    <div
                      style={{
                        paddingTop: '10px',
                        display: 'flex',
                        alignItems: 'baseline',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span className="big" style={{ fontSize: '28px', color: '#323870' }}>
                        2026
                      </span>
                      <span className="sub">{v.p.when}</span>
                    </div>
                  </div>
                </div>
              </section>
            )}
            <section className="blk">
              <h2 className="h2">이곳에서 찍은 작품 {v.pwn}편</h2>
              <div className="tl">
                {v.pw.map((w, idx) => (
                  <a key={idx} href="#rt" className="lrow" onClick={w.open}>
                    <span className="yr">{w.y}</span>
                    <span style={{ flex: '1', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span className="lt" style={{ fontWeight: '700', fontSize: '17px' }}>
                        {w.t}
                      </span>
                      {w.proof && (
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
                    </span>
                    <span className="sub" style={{ fontSize: '15px' }}>
                      {w.k}
                    </span>
                    <svg
                      width="18"
                      height="18"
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
                  </a>
                ))}
              </div>
            </section>
            {v.talk && (
              <section className="blk">
                <div className="head" style={{ marginBottom: '8px' }}>
                  <h2 className="h2" style={{ fontSize: '23px' }}>
                    다녀온 사람들
                  </h2>
                  {v.can && (
                    <a href="#rt" className="btn sec2" onClick={v.write}>
                      리뷰 쓰기
                    </a>
                  )}
                </div>
                {v.hasVotes && (
                  <div style={{ padding: '10px 0 18px', borderTop: '1px solid #E2DAE4' }}>
                    {v.votes.map((v, idx) => (
                      <div
                        key={idx}
                        style={{
                          minHeight: '40px',
                          display: 'grid',
                          gridTemplateColumns: '92px minmax(0,1fr) 40px',
                          gap: '14px',
                          alignItems: 'center',
                        }}
                      >
                        <span>{v.t}</span>
                        <span className="bar">
                          <i style={{ width: v.w }} />
                        </span>
                        <strong style={{ textAlign: 'right' }}>{v.c}명</strong>
                      </div>
                    ))}
                  </div>
                )}
                {v.hasMine && (
                  <>
                    {v.mine.map((r, idx) => (
                      <div key={idx} style={{ padding: '18px 0', borderTop: '1px solid #E2DAE4' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 14px', alignItems: 'baseline' }}>
                          <strong style={{ fontWeight: '700' }}>{v.nm}</strong>
                          <span className="sub" style={{ fontSize: '15px' }}>
                            {r.full}에 다녀옴
                          </span>
                          <span style={{ fontSize: '15px', fontWeight: '600' }}>{r.vt}</span>
                          <span className="sub" style={{ fontSize: '15px' }}>
                            {r.starT}
                          </span>
                        </div>
                        {r.hasX && <p style={{ marginTop: '4px' }}>{r.x}</p>}
                      </div>
                    ))}
                  </>
                )}
                {v.rvL.map((r, idx) => (
                  <div key={idx} style={{ padding: '18px 0', borderTop: '1px solid #E2DAE4' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 14px', alignItems: 'baseline' }}>
                      <strong style={{ fontWeight: '700' }}>{r.u}</strong>
                      <span className="sub" style={{ fontSize: '15px' }}>
                        {r.d}에 다녀옴
                      </span>
                      <span style={{ fontSize: '15px', fontWeight: '600' }}>{r.v}</span>
                      <span className="sub" style={{ fontSize: '15px' }}>
                        만족도 {r.s}점
                      </span>
                      <button
                        className="txt"
                        style={{ marginLeft: 'auto', fontSize: '14px', fontWeight: '500', color: '#5D6080' }}
                        onClick={v.openReport}
                        aria-label={r.rL}
                      >
                        신고
                      </button>
                    </div>
                    <p>{r.x}</p>
                    <p className="cap" style={{ marginTop: '4px' }}>
                      {r.t}
                    </p>
                  </div>
                ))}
                {v.noRev && (
                  <div className="empty" style={{ padding: '36px 24px' }}>
                    <p className="h3">아직 다녀온 이야기가 없어요</p>
                    <p className="sub">지금 모습을 알려 주시면 마지막 확인일이 바뀌어요.</p>
                  </div>
                )}
              </section>
            )}
            <section className="blk">
              <div className="head" style={{ marginBottom: '8px' }}>
                <h2 className="h2" style={{ fontSize: '23px' }}>
                  어떻게 확인했나요?
                </h2>
                <a href="#rt" className="txt" onClick={v.openRule}>
                  확인 기준
                </a>
              </div>
              {v.hasSrc && (
                <div style={{ borderTop: '1px solid #282D5C' }}>
                  {v.src.map((s, idx) => (
                    <div key={idx} className="lrow">
                      <span style={{ width: '76px', flex: 'none', fontWeight: '600' }}>{s.a}</span>
                      <span style={{ flex: '1', minWidth: '0' }}>{s.b}</span>
                      <span className="sub" style={{ fontSize: '15px', whiteSpace: 'nowrap' }}>
                        {s.c}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {v.noSrc && (
                <p className="sub" style={{ padding: '16px 0', borderTop: '1px solid #E2DAE4' }}>
                  출처를 찾고 있어요. 알고 있는 자료가 있다면 알려 주세요.
                </p>
              )}
            </section>
          </div>
          <aside className="pside stick">
            <div className="panel">
              <div className="sthead" style={{ background: v.pBg, color: v.pFg }}>
                <div style={{ fontSize: '20px', fontWeight: '700', letterSpacing: '-.02em' }}>{v.pTitle}</div>
                <div style={{ fontSize: '15px' }}>{v.pSub}</div>
              </div>
              <div style={{ padding: '4px 24px 24px' }}>
                <dl className="dl">
                  <dt>주소</dt>
                  <dd>{v.p.addr}</dd>
                  {v.p.hasDay && (
                    <>
                      <dt>마지막 확인</dt>
                      <dd>{v.p.day}</dd>
                    </>
                  )}
                  {v.p.hasOff && (
                    <>
                      <dt>쉬는 날</dt>
                      <dd>{v.p.off}</dd>
                    </>
                  )}
                  <dt>유형</dt>
                  <dd>{v.p.kind}</dd>
                </dl>
                {v.can && (
                  <>
                    <button
                      className="btn pri"
                      style={{ width: '100%', marginTop: '12px' }}
                      onClick={v.togNav}
                      aria-expanded={v.nav}
                    >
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
                        <path d="M20 4 3.800 10.800l7 2.400 2.400 7Z" />
                      </svg>
                      길찾기
                    </button>
                    {v.nav && (
                      <div
                        style={{
                          marginTop: '8px',
                          display: 'grid',
                          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                          gap: '6px',
                        }}
                      >
                        <a
                          className="btn sec2"
                          style={{ padding: '0', fontSize: '15px' }}
                          target="_blank"
                          rel="noopener"
                          href={v.kk}
                        >
                          카카오맵
                        </a>
                        <a
                          className="btn sec2"
                          style={{ padding: '0', fontSize: '15px' }}
                          target="_blank"
                          rel="noopener"
                          href={v.nv}
                        >
                          네이버
                        </a>
                        <a
                          className="btn sec2"
                          style={{ padding: '0', fontSize: '15px' }}
                          target="_blank"
                          rel="noopener"
                          href={v.gg}
                        >
                          구글
                        </a>
                      </div>
                    )}
                    <div style={{ marginTop: '8px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <button className="btn sec2" style={{ padding: '0' }} onClick={v.p.save} aria-pressed={v.p.saved}>
                        <svg
                          width="19"
                          height="19"
                          viewBox="0 0 24 24"
                          fill={v.p.svFill}
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M6.500 4h11v16.500L12 16.200 6.500 20.500Z" />
                        </svg>
                        {v.p.saved && <>저장됨</>}
                        {v.p.notSaved && <>저장</>}
                      </button>
                      <button className="btn sec2" style={{ padding: '0' }} onClick={v.trip}>
                        <svg
                          width="19"
                          height="19"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M4.500 6.500h15v13h-15ZM4.500 10.500h15M8.500 4v4M15.500 4v4" />
                        </svg>
                        일정에 담기
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="mp" ref={v.boxRef} style={{ height: '220px', marginTop: '16px' }}>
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
            {v.hasPark && (
              <div style={{ marginTop: '20px' }}>
                <h2 className="h3">가까운 주차장</h2>
                {v.park.map((k, idx) => (
                  <div key={idx} className="lrow" style={{ minHeight: '48px', justifyContent: 'space-between' }}>
                    <span>{k.t}</span>
                    <span className="sub" style={{ fontSize: '15px' }}>
                      {k.m}
                    </span>
                  </div>
                ))}
              </div>
            )}
            <a href="#rt" className="txt" onClick={v.soonFix} style={{ marginTop: '10px' }}>
              정보가 달라요
            </a>
          </aside>
        </div>
      </section>
      <section className="wrap sec">
        <div className="head">
          <div>
            <h2 className="h2">{v.nearT}</h2>
          </div>
          <span className="rule"></span>
          <a href="#rt" className="btn sec2" onClick={v.p.onMap}>
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21c-4.600-5.200-6.800-8.500-6.800-11.300a6.800 6.800 0 0 1 13.600 0C18.800 12.500 16.600 15.800 12 21M12 12a2.400 2.400 0 1 0 0-4.800 2.400 2.400 0 0 0 0 4.800" />
            </svg>
            지도에서 보기
          </a>
        </div>
        <div className="g3 near">
          {v.near.map((p, idx) => (
            <article key={idx} className="card pc">
              <div className="im r43" style={{ backgroundImage: p.bg, backgroundPosition: p.pos, filter: p.gray }}>
                {p.noimg && <span className="noim">현장 사진을 기다리고 있어요</span>}
              </div>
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
              <div className="bd">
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
                <p className="sub" style={{ marginBottom: '8px', fontSize: '15px' }}>
                  {p.area}, {p.work}
                </p>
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
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
