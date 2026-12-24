// 보기 링크로 받은 여행
export default function SharedTrip({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <div className="row" style={{ flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px 24px' }}>
          <div>
            <p className="sub">{v.nm} 님이 공유한 여행</p>
            <h1 className="h1" style={{ marginTop: '2px' }}>
              {v.tp.t}
            </h1>
            <p className="sub" style={{ marginTop: '6px' }}>
              {v.tp.d}, {v.tp.n}
            </p>
          </div>
          <button className="btn pri" onClick={v.takeTrip}>
            내 일정으로 담기
          </button>
        </div>
        <div className="split plg" style={{ paddingTop: '36px' }}>
          <div>
            {v.dayL.map((d, idx) => (
              <section key={idx} className="dy">
                <div className="dyh">
                  <h2 className="h2" style={{ fontSize: '23px' }}>
                    {d.label}
                  </h2>
                  <span className="sub" style={{ fontSize: '15px' }}>
                    {d.date}
                  </span>
                </div>
                <ol className="pl">
                  {d.rows.map((x, idx) => (
                    <li key={idx} data-s={x.st}>
                      <span className="tmm">{x.tmT}</span>
                      <div className="plb">
                        <div className="plr">
                          {x.isP && (
                            <div
                              className="im plt"
                              style={{ backgroundImage: x.bg, backgroundPosition: x.pos, filter: x.gray }}
                            ></div>
                          )}
                          <div style={{ flex: '1', minWidth: '0' }}>
                            {x.isP && (
                              <>
                                <a className="pln" href="#rt" onClick={x.open}>
                                  {x.n}
                                </a>
                                <span className="cap" style={{ display: 'block' }}>
                                  {x.rel}
                                </span>
                                <span className="st" style={{ display: 'flex', flexWrap: 'wrap', marginTop: '4px' }}>
                                  <span className="pill">
                                    {x.ok && (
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
                                    {x.gone && (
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
                                    {x.wait && (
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
                                    {x.stT}
                                  </span>
                                  <span className="cap" style={{ fontWeight: '500' }}>
                                    {x.when}
                                  </span>
                                </span>
                              </>
                            )}
                            {x.isT && <strong className="pln">{x.n}</strong>}
                          </div>
                        </div>
                        {x.hasGap && <p className="cap plgap">{x.gap}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
            <p className="cap" style={{ marginTop: '8px' }}>
              장소 상태는 지금 기준이에요. 여행을 만든 뒤에 바뀌었을 수 있어요.
            </p>
          </div>
          <aside className="stick">
            <div className="box" style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <h2 className="h3">가는 순서</h2>
                <div className="chips">
                  {v.mdC.map((c, idx) => (
                    <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rmap" role="img" aria-label={v.rm.lab}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <polyline
                    points={v.rm.pts}
                    fill="none"
                    stroke="#A9A3CC"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                {v.rm.pins.map((n, idx) => (
                  <span key={idx} className="rp" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                    <b>{n.k}</b>
                    {n.n}
                  </span>
                ))}
              </div>
              <p className="cap" style={{ marginTop: '10px' }}>
                {v.rm.note}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
