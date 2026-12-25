import MapBox from '../components/MapBox.jsx';
import { KOREA_PATH, KOREA_PATH_2 } from '../data/koreaPath.js';

// 지도
export default function MapView({ v }) {
  return (
    <>
      <h1 style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)' }}>
        촬영지 지도
      </h1>
      <div className="mapg">
        <div className="mlist" data-v={v.mv}>
          <div style={{ padding: '20px 20px 14px', borderBottom: '1px solid #d9d2c6' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 104px', gap: '8px' }}>
              <input
                className="fld"
                style={{ height: '44px' }}
                aria-label="지도에서 거르기"
                placeholder="장소, 작품, 지역"
                value={v.mq}
                onChange={v.setMq}
              />
              <select className="sel" aria-label="지역" value={v.mr} onChange={v.setMr}>
                <option value="">전국</option>
                <option value="서울">서울</option>
                <option value="인천">인천</option>
                <option value="경기">경기</option>
                <option value="강원">강원</option>
                <option value="경북">경북</option>
                <option value="전북">전북</option>
                <option value="제주">제주</option>
              </select>
            </div>
            <div style={{ marginTop: '10px' }}>
              <div className="chips mst">
                {v.mst.map((c, idx) => (
                  <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                    {c.label} <span style={{ fontSize: '14px', opacity: '.8' }}>{c.n}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="mvt">
            <button className="chip" style={{ justifyContent: 'center' }} onClick={v.vL} aria-pressed={v.isL}>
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
                <path d="M8.500 7H20M8.500 12H20M8.500 17H20M4 7h.1M4 12h.1M4 17h.1" />
              </svg>
              목록
            </button>
            <button className="chip" style={{ justifyContent: 'center' }} onClick={v.vM} aria-pressed={v.isM}>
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
                <path d="M12 21c-4.600-5.200-6.800-8.500-6.800-11.300a6.800 6.800 0 0 1 13.600 0C18.800 12.500 16.600 15.800 12 21M12 12a2.400 2.400 0 1 0 0-4.800 2.400 2.400 0 0 0 0 4.800" />
              </svg>
              지도
            </button>
          </div>
          <div className="msc" style={{ flex: '1', minHeight: '0', overflowY: 'auto' }}>
            {v.mL.map((p, idx) => (
              <button key={idx} className="mrow" onClick={p.pick} aria-pressed={p.cur} style={{ background: p.curBg }}>
                <span style={{ flex: '1', minWidth: '0' }}>
                  <strong style={{ display: 'block', fontSize: '17px', fontWeight: '700', lineHeight: '1.45' }}>
                    {p.name}
                  </strong>
                  <span className="sub" style={{ display: 'block', fontSize: '15px' }}>
                    {p.area}, {p.work}
                  </span>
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
                </span>
                {p.hasimg && (
                  <span
                    className="im th"
                    style={{ backgroundImage: p.bg, backgroundPosition: p.pos, filter: p.gray }}
                  ></span>
                )}
              </button>
            ))}
            {v.mNone && (
              <div style={{ padding: '48px 24px', textAlign: 'center' }}>
                <p className="h3">조건에 맞는 곳이 없어요</p>
                <button className="btn sec2" style={{ marginTop: '14px' }} onClick={v.mReset}>
                  조건 지우기
                </button>
              </div>
            )}
          </div>
        </div>
        <MapBox v={v} className="mp mm" data-v={v.mv} style={{ height: '100%', borderRadius: '0' }}>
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
          {v.hasSel && (
            <div className="msel">
              <div style={{ display: 'flex', gap: '14px' }}>
                {v.sel.hasimg && (
                  <div
                    className="im"
                    style={{
                      flex: 'none',
                      width: '116px',
                      height: '87px',
                      borderRadius: '10px',
                      backgroundImage: v.sel.bg,
                      backgroundPosition: v.sel.pos,
                      filter: v.sel.gray,
                    }}
                  ></div>
                )}
                <div style={{ flex: '1', minWidth: '0' }}>
                  <strong className="h3" style={{ display: 'block' }}>
                    {v.sel.name}
                  </strong>
                  <span className="sub" style={{ display: 'block', fontSize: '15px' }}>
                    {v.sel.addr}
                  </span>
                  <span className="st">
                    <span className="pill">
                      {v.sel.ok && (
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
                      {v.sel.gone && (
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
                      {v.sel.wait && (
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
                      {v.sel.stT}
                    </span>
                    <span className="cap" style={{ fontWeight: '500' }}>
                      {v.sel.when}
                    </span>
                  </span>
                </div>
                <button
                  className="ib"
                  style={{ flex: 'none', margin: '-8px -8px 0 0' }}
                  onClick={v.unsel}
                  aria-label="닫기"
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
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
              <div style={{ marginTop: '14px', display: 'flex', gap: '8px' }}>
                <a href="#rt" className="btn pri" onClick={v.sel.open} style={{ flex: '1' }}>
                  장소 보기
                </a>
                <button className="btn sec2" onClick={v.sel.save} aria-pressed={v.sel.saved} aria-label={v.sel.svL}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={v.sel.svFill}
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
            </div>
          )}
        </MapBox>
      </div>
    </>
  );
}
