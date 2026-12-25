import MapBox from '../components/MapBox.jsx';
import { KOREA_PATH, KOREA_PATH_2 } from '../data/koreaPath.js';

// 내 기록: 다녀온 곳, 저장한 곳과 목록, 여행 일정
export default function Records({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <h1 className="h1">내 기록</h1>
          <button className="txt" onClick={v.logout}>
            로그아웃
          </button>
        </div>
        <div className="tabs">
          {v.tabs.map((c, idx) => (
            <button key={idx} onClick={c.pick} aria-pressed={c.on} style={{ borderColor: c.ln, color: c.fg }}>
              {c.label} {c.n}
            </button>
          ))}
        </div>
        {v.t_been && (
          <>
            {v.been1 && (
              <div className="split" style={{ paddingTop: '32px' }}>
                <div>
                  <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'flex-end' }}>
                    <label htmlFor="rf" className="cap" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      작품
                      <select id="rf" className="sel" style={{ color: '#211e1c' }} value={v.rf} onChange={v.setRf}>
                        <option value="">전체</option>
                        {v.rws.map((o, idx) => (
                          <option key={idx} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  {v.groups.map((g, idx) => (
                    <section key={idx} style={{ marginBottom: '36px' }}>
                      <h2 className="h2" style={{ fontSize: '23px', marginBottom: '12px' }}>
                        {g.m}
                      </h2>
                      {g.l.map((r, idx) => (
                        <article key={idx} className="rec">
                          <div className="rd_" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <span className="dd">{r.dd}</span>
                            <span className="cap">{r.wd}</span>
                          </div>
                          <div className="im r43" style={{ backgroundImage: r.bg, backgroundPosition: r.pos }}>
                            {r.noimg && (
                              <span className="noim" style={{ padding: '10px' }}>
                                사진 없음
                              </span>
                            )}
                          </div>
                          <div style={{ minWidth: '0' }}>
                            <h3>
                              <a className="nm" href="#rt" onClick={r.open} style={{ position: 'relative' }}>
                                {r.name}
                              </a>
                            </h3>
                            <p className="sub" style={{ fontSize: '15px' }}>
                              {r.rw}
                            </p>
                            <p style={{ marginTop: '6px', fontSize: '15px' }}>
                              <strong style={{ fontWeight: '600' }}>{r.vt}</strong>, {r.starT}
                            </p>
                            {r.hasX && <p style={{ marginTop: '6px' }}>{r.x}</p>}
                          </div>
                          <div className="ract" style={{ position: 'relative', zIndex: '2' }}>
                            <button className="txt" style={{ marginRight: '18px' }} onClick={r.edit}>
                              고치기
                            </button>
                            <button className="txt" onClick={r.del}>
                              지우기
                            </button>
                          </div>
                        </article>
                      ))}
                    </section>
                  ))}
                </div>
                <aside className="stick">
                  <MapBox v={v} className="mp" style={{ aspectRatio: '1 / 1' }}>
                    <svg viewBox={v.m.vb} preserveAspectRatio="xMidYMid slice" role="img" aria-label="촬영지 위치 지도">
                      <path d={KOREA_PATH} fill="#e3dfd6" />
                      <path
                        d={KOREA_PATH_2}
                        fill="#faf7f1"
                        stroke="#c9c2b7"
                        strokeWidth={v.m.sw}
                        strokeLinejoin="round"
                      />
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
                  </MapBox>
                  <p className="cap" style={{ marginTop: '10px' }}>
                    다녀온 곳을 지도에 모았어요.
                  </p>
                </aside>
              </div>
            )}
            {v.been0 && (
              <div className="empty" style={{ marginTop: '32px' }}>
                <p className="h3">아직 다녀온 곳이 없어요</p>
                <p className="sub">다녀온 장소에서 리뷰를 쓰면 날짜와 지금 모습이 여기에 남아요.</p>
                <a href="#rt" className="btn pri" onClick={v.go_map}>
                  가까운 촬영지 찾기
                </a>
              </div>
            )}
          </>
        )}
        {v.t_save && (
          <>
            <div className="chips" style={{ paddingTop: '28px', alignItems: 'center' }}>
              {v.liC.map((c, idx) => (
                <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                  {c.label} <span style={{ fontSize: '14px', opacity: '.8' }}>{c.n}</span>
                </button>
              ))}
              <button className="txt" style={{ marginLeft: '8px', fontSize: '15px' }} onClick={v.liNew}>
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
                  <path d="M12 5v14M5 12h14" />
                </svg>
                새 목록
              </button>
              {v.liSel && (
                <button className="txt" style={{ marginLeft: 'auto', fontSize: '15px' }} onClick={v.liDel}>
                  이 목록 지우기
                </button>
              )}
            </div>
            <div className="g4" style={{ paddingTop: '24px' }}>
              {v.sL.map((p, idx) => (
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
                              fill="#cf3425"
                            />
                            <path
                              d="M7.700 4.100H11L8.900 8.200H5.600ZM14.700 4.100H18L15.900 8.200H12.600Z"
                              fill="#f0d5ce"
                            />
                            <path
                              d="M2 9H22V20.200A2.800 2.800 0 0 1 19.200 23H4.800A2.800 2.800 0 0 1 2 20.200Z"
                              fill="#ad2a1d"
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
                            <circle cx="9" cy="9" r="8.500" fill="#309543" />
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
                            stroke="#6d6860"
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
                            stroke="#6d6860"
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
                    <button className="txt lsb" style={{ fontSize: '15px' }} onClick={p.toList} aria-label={p.tlL}>
                      목록에 넣기
                    </button>
                  </div>
                </article>
              ))}
            </div>
            {v.save0 && (
              <div className="empty" style={{ marginTop: '32px' }}>
                <p className="h3">저장한 곳이 없어요</p>
                <p className="sub">마음에 드는 장소에서 저장을 누르면 여기에 모여요.</p>
                <a href="#rt" className="btn pri" onClick={v.go_works}>
                  작품 둘러보기
                </a>
              </div>
            )}
          </>
        )}
        {v.t_trip && (
          <div style={{ paddingTop: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
              <a href="#rt" className="btn pri" onClick={v.go_tripnew}>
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
                  <path d="M12 5v14M5 12h14" />
                </svg>
                새 여행 만들기
              </a>
            </div>
            {v.trip0 && (
              <div className="empty">
                <p className="h3">아직 만든 여행이 없어요</p>
                <p className="sub">이름만 정하면 바로 시작할 수 있어요.</p>
              </div>
            )}
            {v.tL.map((t, idx) => (
              <article
                key={idx}
                style={{
                  padding: '24px 0',
                  borderTop: '1px solid #d9d2c6',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
                  gap: '16px 32px',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h2 className="h2" style={{ fontSize: '23px' }}>
                    {t.t}
                  </h2>
                  <p className="sub">
                    {t.d}, {t.n}
                  </p>
                  <p style={{ marginTop: '4px', fontSize: '15px' }}>{t.names}</p>
                </div>
                <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                  {t.ps.map((p, idx) => (
                    <div
                      key={idx}
                      className="im"
                      style={{
                        width: '96px',
                        height: '72px',
                        borderRadius: '10px',
                        backgroundImage: p.bg,
                        backgroundPosition: p.pos,
                      }}
                    ></div>
                  ))}
                </div>
                <div style={{ textAlign: 'right' }}>
                  <a href="#rt" className="btn sec2" onClick={t.open}>
                    여행 열기
                  </a>
                </div>
              </article>
            ))}
            {v.trL.map((t, idx) => (
              <div key={idx} className="und" style={{ marginTop: '16px', padding: '12px 20px' }}>
                <span>
                  <strong style={{ fontWeight: '600' }}>{t.t}</strong>
                  <span className="cap" style={{ display: 'block' }}>
                    지운 여행이에요. 30일 안에 되살릴 수 있어요.
                  </span>
                </span>
                <button className="txt" style={{ flex: 'none', fontSize: '15px' }} onClick={t.back}>
                  되살리기
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
