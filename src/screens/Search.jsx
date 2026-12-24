// 찾기
export default function Search({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <h1 className="h1" style={{ marginBottom: '20px' }}>
          무엇을 찾고 있나요?
        </h1>
        <div style={{ maxWidth: '720px' }}>
          <form className="sbox" role="search" onSubmit={v.submitQ}>
            <span style={{ color: '#323870' }}>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M11 18.200a7.200 7.200 0 1 0 0-14.400 7.200 7.200 0 0 0 0 14.400M16.300 16.300 20.500 20.500" />
              </svg>
            </span>
            <input
              id="sq"
              type="text"
              aria-label="작품이나 장소 이름"
              placeholder="작품이나 장소 이름"
              autoComplete="off"
              value={v.q}
              onChange={v.setQ}
            />
            {v.hasQ && (
              <button type="button" className="ib" onClick={v.clearQ} aria-label="지우기">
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
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            )}
            <button type="submit" className="go" aria-label="찾기">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
        </div>
        {v.idle && (
          <>
            <div className="chips" style={{ marginTop: '14px' }}>
              {v.tryq.map((t, idx) => (
                <button key={idx} className="chip" onClick={t.pick}>
                  {t.t}
                </button>
              ))}
            </div>
            <section style={{ paddingTop: '56px' }}>
              <div className="head">
                <div>
                  <h2 className="h2">촬영지가 많은 작품</h2>
                </div>
                <span className="rule"></span>
                <a href="#rt" className="more" onClick={v.go_works}>
                  모두 보기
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
                </a>
              </div>
              <div className="g5 top5">
                {v.topW.map((w, idx) => (
                  <article key={idx} className="wc">
                    <div className="bk" style={{ background: w.kb, color: w.kf }}>
                      <h3 style={{ lineHeight: '1.35' }}>
                        <a className="bt" href="#rt" onClick={w.open}>
                          {w.t}
                        </a>
                      </h3>
                      <span className="by">{w.y}</span>
                      {w.hasimg && (
                        <div className="bi" style={{ backgroundImage: w.bg, backgroundPosition: w.pos }}></div>
                      )}
                      {w.noimg && <span className="bf" aria-hidden="true"></span>}
                    </div>
                    <p className="wm">
                      {w.k}, {w.cnt}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
        {v.loading && (
          <div aria-busy="true" aria-label="찾는 중" style={{ paddingTop: '40px' }}>
            <div className="g4">
              <div>
                <div className="sk r43" style={{ borderRadius: '16px' }}></div>
                <div className="sk" style={{ height: '20px', width: '60%', marginTop: '14px' }}></div>
                <div className="sk" style={{ height: '16px', width: '80%', marginTop: '8px' }}></div>
              </div>
              <div>
                <div className="sk r43" style={{ borderRadius: '16px' }}></div>
                <div className="sk" style={{ height: '20px', width: '60%', marginTop: '14px' }}></div>
                <div className="sk" style={{ height: '16px', width: '80%', marginTop: '8px' }}></div>
              </div>
              <div>
                <div className="sk r43" style={{ borderRadius: '16px' }}></div>
                <div className="sk" style={{ height: '20px', width: '60%', marginTop: '14px' }}></div>
                <div className="sk" style={{ height: '16px', width: '80%', marginTop: '8px' }}></div>
              </div>
              <div>
                <div className="sk r43" style={{ borderRadius: '16px' }}></div>
                <div className="sk" style={{ height: '20px', width: '60%', marginTop: '14px' }}></div>
                <div className="sk" style={{ height: '16px', width: '80%', marginTop: '8px' }}></div>
              </div>
            </div>
          </div>
        )}
        {v.res && (
          <>
            <div
              style={{
                margin: '24px 0 36px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div className="chips">
                {v.qtabs.map((c, idx) => (
                  <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                    {c.label} <span style={{ fontSize: '14px', opacity: '.8' }}>{c.n}</span>
                  </button>
                ))}
              </div>
              <a href="#rt" className="btn sec2" onClick={v.sMap} style={{ minHeight: '44px' }}>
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
            {v.showW && (
              <section style={{ marginBottom: '56px' }}>
                <h2 className="h2" style={{ fontSize: '23px', marginBottom: '18px' }}>
                  작품
                </h2>
                <div className="g5">
                  {v.sW.map((w, idx) => (
                    <article key={idx} className="wc">
                      <div className="bk" style={{ background: w.kb, color: w.kf }}>
                        <h3 style={{ lineHeight: '1.35' }}>
                          <a className="bt" href="#rt" onClick={w.open}>
                            {w.t}
                          </a>
                        </h3>
                        <span className="by">{w.y}</span>
                        {w.hasimg && (
                          <div className="bi" style={{ backgroundImage: w.bg, backgroundPosition: w.pos }}></div>
                        )}
                        {w.noimg && <span className="bf" aria-hidden="true"></span>}
                      </div>
                      <p className="wm">
                        {w.k}, {w.cnt}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            )}
            {v.showP && (
              <section>
                <h2 className="h2" style={{ fontSize: '23px', marginBottom: '18px' }}>
                  장소
                </h2>
                <div className="g4">
                  {v.sP.map((p, idx) => (
                    <article key={idx} className="card pc">
                      <div
                        className="im r43"
                        style={{ backgroundImage: p.bg, backgroundPosition: p.pos, filter: p.gray }}
                      >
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
            )}
          </>
        )}
        {v.nores && (
          <div
            style={{
              marginTop: '40px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(380px, 100%), 1fr))',
              gap: '40px 72px',
            }}
          >
            <div>
              <h2 className="h2">
                ‘{v.q}’ 촬영지는
                <br />
                아직 등록되지 않았어요
              </h2>
              <p className="sub" style={{ margin: '10px 0 20px' }}>
                기억나는 장면을 적어 주시면 찾아서 확인한 뒤 지도에 올릴게요.
              </p>
              <a href="#rt" className="btn pri" onClick={v.reqQ}>
                촬영지 찾기 요청
              </a>
            </div>
            <div>
              <h2 className="h3" style={{ marginBottom: '8px' }}>
                다른 사람도 기다리는 작품
              </h2>
              {v.asks.map((a, idx) => (
                <div key={idx} className="lrow" style={{ minHeight: '72px' }}>
                  <span style={{ flex: '1' }}>
                    <strong style={{ display: 'block', fontWeight: '700' }}>{a.t}</strong>
                    <span className="cap">{a.n}</span>
                  </span>
                  <button
                    className="btn sec2"
                    style={{ minHeight: '44px', fontSize: '15px', padding: '0 14px' }}
                    onClick={a.tap}
                    aria-pressed={a.on}
                  >
                    {a.a}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
