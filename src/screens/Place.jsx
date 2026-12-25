import MapBox from '../components/MapBox.jsx';
import { KOREA_PATH, KOREA_PATH_2 } from '../data/koreaPath.js';

// 장소 상세
export default function Place({ v }) {
  return (
    <div className="plc wrap">
      <nav className="crumb" aria-label="지금 위치">
        <a href="#rt" onClick={v.up}>
          {v.upT}
        </a>
        <span aria-hidden="true">&gt;</span>
        <span>{v.p.name}</span>
      </nav>

      <header className="pl-top">
        <div>
          <p className="pl-kick">SCENE → PLACE</p>
          <h1>{v.p.name}</h1>
          <p className="pl-lead">
            {v.leadT} → {v.p.area}의 오늘
          </p>
          <p className="pl-stat">
            <strong data-s={v.p.s}>{v.p.stT}</strong>
            {v.p.hasDay && <span>마지막 확인 {v.p.day}</span>}
            <button onClick={v.jump('pl-src')}>근거 보기 →</button>
          </p>
        </div>
        <div className="pl-act">
          <button onClick={v.share}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <circle cx="6" cy="12" r="2.6" />
              <circle cx="17.500" cy="5.500" r="2.6" />
              <circle cx="17.500" cy="18.500" r="2.6" />
              <path d="m8.300 10.700 6.900-3.900M8.300 13.300l6.900 3.900" />
            </svg>
            공유
          </button>
          {v.can && (
            <button className="pl-line" onClick={v.p.save} aria-pressed={v.p.saved}>
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill={v.p.svFill}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 3.500h12v17L12 16l-6 4.500Z" />
              </svg>
              {v.p.saved ? '저장됨' : '저장'}
            </button>
          )}
        </div>
      </header>

      <div className="pl-grid">
        <div className="pl-main">
          <figure className="pl-hero">
            <i />
            <i />
            <i />
            <i />
            <span className="pl-tag">PLACE / NOW</span>
            <div
              className="pl-photo"
              role={v.hero.bg === 'none' ? undefined : 'img'}
              aria-label={v.hero.bg === 'none' ? undefined : v.hero.cap}
              style={{
                backgroundImage: v.hero.bg,
                backgroundPosition: v.hero.pos,
                filter: v.p.gray,
                '--cut': v.cut + '%',
              }}
            >
              {v.p.noimg && (
                <span className="noim">현장 사진을 기다리고 있어요. 다녀오셨다면 첫 사진을 남겨 주세요.</span>
              )}
              {v.hero.cmp && (
                <>
                  <span className="pl-then" aria-hidden="true">
                    <b>장면</b>
                  </span>
                  <span className="pl-bar" aria-hidden="true">
                    <b>현장</b>
                    <svg width="34" height="36" viewBox="0 0 34 36">
                      <path
                        d="M3 3 30 14.500 19.500 18.500 28 28.500 22.500 33 14.500 22.500 8.500 30Z"
                        fill="#fff"
                        stroke="#d93a2a"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="0.1"
                    value={v.cut}
                    onChange={v.setCut}
                    aria-label="장면과 현장 비교"
                  />
                </>
              )}
            </div>
            <figcaption>{v.hero.cap}</figcaption>
          </figure>
          {v.shots.length > 0 && (
            <div className="pl-shots">
              {v.shots.map((s, idx) => (
                <button
                  key={idx}
                  onClick={s.pick}
                  aria-pressed={s.on}
                  aria-label={s.lab}
                  style={{ backgroundImage: s.bg }}
                />
              ))}
            </div>
          )}
          <p className="pl-cap">{v.memo}</p>
          {v.p.gone && <p className="pl-cap">{v.p.why}</p>}

          <nav className="pl-tabs" aria-label="이 페이지 안에서 이동">
            {v.tabs.map((t) => (
              <button key={t.id} onClick={v.jump(t.id)}>
                {t.t}
              </button>
            ))}
          </nav>

          {v.then && (
            <section id="pl-then">
              <h2>같은 장소, 다른 시간</h2>
              <div className="pl-time">
                <span>
                  <b>{v.thenY}</b> / 그때
                </span>
                <i />
                <span>
                  <b>2026</b> / 지금
                </span>
              </div>
              <div className="pl-two">
                <div>
                  <div className="pl-year" aria-hidden="true">
                    {v.thenY}
                  </div>
                  <h3>{v.w1.t}</h3>
                  <p>{v.thenT}</p>
                  <small>장면 설명 · 과거 사진 준비 중</small>
                </div>
                <figure>
                  <div role="img" aria-label={v.p.name + ' 현재 모습'} style={{ backgroundImage: v.nowBg }}>
                    <span>2026</span>
                  </div>
                  <figcaption>현재 모습 · 사진 예시</figcaption>
                </figure>
              </div>
            </section>
          )}

          <section id="pl-works" className="pl-sec">
            <h2>이곳에서 찍은 작품</h2>
            {v.pw.map((w, idx) => (
              <a key={idx} href="#rt" className="pl-work" onClick={w.open}>
                <b>{w.y}</b>
                <span>{w.t}</span>
                <small>{w.k}</small>
                {w.proof && <small>공식 자료 확인</small>}
                <small className="pl-go">작품 보기 →</small>
              </a>
            ))}
          </section>

          {v.talk && (
            <section id="pl-talk" className="pl-sec">
              <div className="pl-h">
                <h2>다녀온 사람들</h2>
                <button onClick={v.write}>방문 기록 남기기</button>
              </div>
              <div className="pl-rv">
                {v.rvL.map((r, idx) => (
                  <article key={idx}>
                    <p>
                      <b>{r.u}</b> · {r.d}
                      {!r.my && (
                        <button onClick={v.openReport} aria-label={r.rL}>
                          신고
                        </button>
                      )}
                    </p>
                    {r.x && <p>{r.x}</p>}
                  </article>
                ))}
                {v.noRev && (
                  <article>
                    <p>
                      <b>아직 다녀온 이야기가 없어요</b>
                    </p>
                    <p>지금 모습을 알려 주시면 마지막 확인일이 바뀌어요.</p>
                  </article>
                )}
              </div>
              {v.hasVotes && (
                <div className="pl-votes">
                  <span>
                    {v.votes.map((o, idx) => (
                      <span key={idx}>
                        {o.t} <b>{o.c}</b>
                      </span>
                    ))}
                  </span>
                  <small>방문 기록은 예시입니다</small>
                </div>
              )}
            </section>
          )}

          <section className="pl-sec pl-next">
            <h2>다음 장소로</h2>
            <div className="pl-h">
              <span>가까운 장소 함께 보기</span>
              <button onClick={v.p.onMap}>지도에서 보기</button>
            </div>
            <div className="pl-cards">
              {v.near.map((p, idx) => (
                <a key={idx} href="#rt" onClick={p.open}>
                  <span className="pl-th" style={{ backgroundImage: p.photo, backgroundPosition: p.photoPos }} />
                  <span>
                    <b>{p.name}</b>
                    <small>{p.when}</small>
                    <em>장소 보기</em>
                  </span>
                </a>
              ))}
            </div>
          </section>
        </div>

        <aside className="pl-side">
          <h2>이 장면을 여행으로</h2>
          <dl>
            <dt>주소</dt>
            <dd>{v.p.addr}</dd>
            <dt>장소 유형</dt>
            <dd>{v.p.kind}</dd>
            {v.can && (
              <>
                <dt>운영 시간</dt>
                <dd>방문 전 확인</dd>
              </>
            )}
            {v.p.hasOff && (
              <>
                <dt>쉬는 날</dt>
                <dd>{v.p.off}</dd>
              </>
            )}
          </dl>
          {v.p.ok && <p className="pl-note">방문 가능은 영업 중이라는 뜻이 아니에요.</p>}
          {v.can && (
            <div className="pl-btns">
              <button className="pl-red" onClick={v.trip}>
                여행에 담기 →
              </button>
              <button className="pl-line" onClick={v.togNav} aria-expanded={v.nav}>
                길찾기
              </button>
              {v.nav && (
                <div className="pl-nav">
                  {[
                    ['카카오맵', v.kk],
                    ['네이버', v.nv],
                    ['구글', v.gg],
                  ].map(([t, h]) => (
                    <a key={t} className="pl-line" target="_blank" rel="noopener" href={h}>
                      {t}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
          <button className="pl-fix" onClick={v.soonFix}>
            정보가 달라요 · 수정 요청
          </button>
          <MapBox v={v} className="mp pl-map">
            {v.mapBg ? (
              <>
                <div
                  className="pl-mapi"
                  role="img"
                  aria-label={v.p.name + ' 위치 지도 예시'}
                  style={{ backgroundImage: v.mapBg, transform: `scale(${Math.max(1, v.z)})` }}
                />
                <svg className="pl-pin" width="42" height="62" viewBox="0 0 42 62" aria-hidden="true">
                  <ellipse cx="21" cy="55" rx="15" ry="6" fill="#8d8a80" opacity=".45" />
                  <path d="M21 55C17 43 2 34 2 20.500a19 19 0 0 1 38 0C40 34 25 43 21 55Z" fill="#d5301f" />
                  <path
                    d="m17.500 13.500-6 5.500 6 5.500M12 19h10.500c4 0 6.500 2.500 6.500 7"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3"
                  />
                </svg>
              </>
            ) : (
              <>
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
              </>
            )}
            <div className="zm">
              <button onClick={v.m.zin} aria-label="지도 크게">
                +
              </button>
              <button onClick={v.m.zout} aria-label="지도 작게">
                −
              </button>
            </div>
          </MapBox>
          <button className="pl-more" onClick={v.p.onMap}>
            지도 크게 보기 →
          </button>
          {v.hasPark && (
            <section>
              <h2>가까운 주차장</h2>
              {v.park.map((k, idx) => (
                <p key={idx}>
                  {k.t} <i>/</i> {k.m}
                </p>
              ))}
            </section>
          )}
          <section id="pl-src">
            <h2>어떻게 확인했나요?</h2>
            {v.src.map((s, idx) => (
              <p key={idx} title={s.b}>
                촬영지 근거 <i>/</i> {s.a} · {s.c}
              </p>
            ))}
            {v.hasVotes && v.p.hasDay && (
              <p>
                방문 상태 근거 <i>/</i> 방문자 제보 · {v.p.day}
              </p>
            )}
            {v.noSrc && <p>출처를 찾고 있어요. 알고 있는 자료가 있다면 알려 주세요.</p>}
            <button className="pl-more" onClick={v.openRule}>
              확인 기준 보기 →
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}
