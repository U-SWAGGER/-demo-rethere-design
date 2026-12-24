// 로그인 전 첫 화면(랜딩)
export default function Landing({ v }) {
  return (
    <div className="landing-home">
      <section className="lh-hero">
        <div className="lh-hero-top wrap">
          <span>RE:THERE <i>/</i> VISUAL ARCHIVE</span>
          <span>FIELD NOTES&nbsp; · &nbsp;01—21</span>
        </div>
        <div className="lh-hero-grid wrap">
          <div className="lh-copy">
            <p className="lh-index"><span className="lh-index-dot" /> 장면을 채집하는 여행</p>
            <h1>화면을 지나<br /><em>그 장소</em>까지.</h1>
            <p className="lh-lead">오래 기억하고 싶은 장면이 있나요?<br />화면 밖으로 나와, 지금의 좌표를 찾아갑니다.</p>
            <div className="lh-search-area">
              <form className="lh-search" role="search" onSubmit={v.submitQ}>
                <svg className="lh-search-icon" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" />
                </svg>
                <input
                  id="hq"
                  type="text"
                  aria-label="작품이나 장소 이름으로 찾기"
                  placeholder="작품이나 장소 이름을 입력해 보세요"
                  autoComplete="off"
                  value={v.q}
                  onChange={v.setQ}
                />
                {v.hasQ && <button type="button" className="lh-clear" onClick={v.clearQ} aria-label="검색어 지우기">×</button>}
                <button type="submit" className="lh-submit" aria-label="찾기">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
                </button>
              </form>
              {v.sug && (
                <div className="lh-suggestions">
                  {v.sugs.map((s, idx) => (
                    <a key={idx} href="#rt" onClick={s.open}><strong>{s.a}</strong><span>{s.b}</span></a>
                  ))}
                  {v.sugNone && <a href="#rt" onClick={v.go_request}><strong>아직 기록이 없어요</strong><span>촬영지 등록 요청하기 ↗</span></a>}
                </div>
              )}
              <div className="lh-quick-search">
                <span>지금 많이 찾는 장면</span>
                {v.tryq.map((t, idx) => <button key={idx} onClick={t.pick}>{t.t}<span aria-hidden="true">↗</span></button>)}
              </div>
            </div>
          </div>

          <div className="lh-collage" aria-label="장면과 촬영지 기록">
            <div className="lh-collage-caption lh-caption-top"><span>FIELD FILE / 018</span><span>{v.feat.do}&nbsp; · &nbsp;{v.feat.gu}</span></div>
            <a className="lh-main-frame" href="#rt" onClick={v.feat.open} style={{ backgroundImage: v.feat.bg }} aria-label={`${v.feat.name}, 촬영지 기록 보기`}>
              <span className="lh-frame-corner lh-corner-tl" /><span className="lh-frame-corner lh-corner-tr" />
              <span className="lh-frame-corner lh-corner-bl" /><span className="lh-frame-corner lh-corner-br" />
              <span className="lh-frame-edge">R/T &nbsp; · &nbsp; ORIGINAL FRAME</span>
              <span className="lh-main-caption"><small>LOCATION FILE&nbsp; 018</small><strong>{v.feat.name}</strong><span>{v.feat.area}&nbsp; / &nbsp;{v.feat.work}</span></span>
            </a>
            <svg className="lh-return-line" viewBox="0 0 430 300" fill="none" aria-hidden="true">
              <path d="M410 36C333 56 342 144 261 153C208 159 192 101 130 117C75 131 82 216 19 250" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" />
              <path d="m30 237-12 15 18 2" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
              <circle cx="261" cy="153" r="5" fill="currentColor" />
            </svg>
            <a className="lh-inset-frame" href="#rt" onClick={v.tn_.open} style={{ backgroundImage: v.tn_.bg }} aria-label={`${v.tn_.name}, 지금의 장소 보기`}>
              <span className="lh-inset-chip">THEN <b>↙</b> NOW</span>
              <span className="lh-inset-meta"><small>SCENE FOUND</small><strong>{v.tn_.name}</strong><span>{v.tn_.area}</span></span>
            </a>
            <div className="lh-collage-index"><b>01</b><span>기억에서 좌표로<br />장면을 따라 걷습니다</span></div>
          </div>
        </div>
        <div className="lh-scroll-mark wrap"><span>SCROLL TO EXPLORE</span><i aria-hidden="true">↓</i><span>아래에서 더 많은 기록을 만나보세요</span></div>
      </section>

      <section className="lh-works-section wrap">
        <div className="lh-section-head">
          <div><p className="lh-kicker">01 &nbsp; / &nbsp; SCREEN ARCHIVE</p><h2>한 장면이<br />여행의 시작이 되도록.</h2></div>
          <div className="lh-section-aside"><p>작품 속에 오래 머물렀던 순간을 골라보세요.<br />그 장면에서 가까운 촬영지를 찾아드려요.</p><a href="#rt" onClick={v.go_works}>작품 모두 보기 <span>↗</span></a></div>
        </div>
        <div className="lh-work-grid">
          {v.w4.map((w, idx) => (
            <a key={idx} className={`lh-work-card lh-work-${idx + 1}`} href="#rt" onClick={w.open} style={{ backgroundImage: w.bg, backgroundPosition: w.pos }} aria-label={`${w.t} ${w.y}년 작품 보기`}>
              <span className="lh-work-number">FRAME&nbsp; {String(idx + 1).padStart(2, '0')}</span>
              <span className="lh-work-open" aria-hidden="true">↗</span>
              <span className="lh-work-info"><small>{w.k} &nbsp;·&nbsp; {w.y}</small><strong>{w.t}</strong><span>{w.cnt}</span></span>
            </a>
          ))}
        </div>
      </section>

      <section className="lh-location-section">
        <div className="lh-location-inner wrap">
          <div className="lh-location-heading">
            <p className="lh-kicker">02 &nbsp; / &nbsp; THEN, NOW, HERE</p>
            <h2>장면이 남아 있는<br /><em>오늘의 좌표.</em></h2>
            <p>화면 속 풍경과 오늘의 현장을 나란히 놓고<br />다시 찾아갈 수 있도록 기록합니다.</p>
            <a className="lh-text-link" href="#rt" onClick={v.go_map}>지도에서 촬영지 찾기 <span>↗</span></a>
          </div>
          <div className="lh-location-feature">
            <a className="lh-location-image" href="#rt" onClick={v.tn_.open} style={{ backgroundImage: v.tn_.bg }} aria-label={`${v.tn_.name} 장소 정보 보기`}>
              <span className="lh-location-image-label">THEN <b>↙</b> NOW</span>
              <span className="lh-location-stamp">FIELD NOTE &nbsp; / &nbsp; 2026.12</span>
            </a>
            <div className="lh-location-data">
              <div><small>SCENE LOCATION</small><h3>{v.tn_.name}</h3><p>{v.tn_.area}&nbsp; · &nbsp;{v.tn_.work}</p></div>
              <a href="#rt" onClick={v.tn_.open} aria-label="청록다방 촬영지 상세 보기">↗</a>
            </div>
          </div>
          <div className="lh-location-note"><span className="lh-note-mark">↙</span><p>사진 속 장면을 따라, 실제 그 자리까지.<br /><strong>시간이 지나도 남아 있는 풍경을 발견해 보세요.</strong></p><span className="lh-note-coord">FIELD REPORT<br />SCENE → STREET</span></div>
        </div>
      </section>

      <section className="lh-places-section wrap">
        <div className="lh-section-head lh-places-head">
          <div><p className="lh-kicker">03 &nbsp; / &nbsp; FIELD INDEX</p><h2>가까운 장면부터<br />찾아볼까요?</h2></div>
          <a className="lh-map-link" href="#rt" onClick={v.regMap}><span>전국 촬영지 지도</span><b>↗</b></a>
        </div>
        <div className="lh-filter-row">
          <div className="lh-filters" aria-label="지역 선택">
            {v.regs.map((r, idx) => <button key={idx} className={r.on ? 'lh-filter is-active' : 'lh-filter'} onClick={r.pick} aria-pressed={r.on}><span>{r.label}</span><small>{r.n}</small></button>)}
          </div>
          <button className={v.ho ? 'lh-visited is-active' : 'lh-visited'} onClick={v.togHo} aria-pressed={v.ho}><span className="lh-check">✓</span> 방문 가능한 곳만</button>
        </div>
        {v.regNone ? (
          <div className="lh-no-results"><p>아직 이 지역에 기록된 장면이 없어요.</p><button onClick={v.regReset}>전체 지역 다시 보기</button></div>
        ) : (
          <div className="lh-place-grid">
            {v.regL.map((p, idx) => (
              <a key={idx} className="lh-place-card" href="#rt" onClick={p.open}>
                <span className="lh-place-image" style={{ backgroundImage: p.bg, backgroundPosition: p.pos }}><small>{String(idx + 1).padStart(2, '0')} / LOCATION</small><b>↗</b></span>
                <span className="lh-place-info"><strong>{p.name}</strong><span>{p.area}</span><small>{p.work}&nbsp; · &nbsp;{p.stT}</small></span>
              </a>
            ))}
          </div>
        )}
      </section>

      <section className="lh-request-wrap wrap">
        <div className="lh-request">
          <span className="lh-request-mark" aria-hidden="true">↙</span>
          <div><p className="lh-kicker">NEXT FIELD NOTE</p><h2>찾고 싶은 장면이<br className="lh-mobile-break" /> 아직 없다면.</h2><p>작품이나 촬영지를 알려주시면 다음 기록으로 채집할게요.</p></div>
          <a href="#rt" onClick={v.go_request}>촬영지 등록 요청 <span>↗</span></a>
          <small className="lh-request-index">RE:THERE&nbsp; / &nbsp;FIELD ARCHIVE</small>
        </div>
      </section>
    </div>
  );
}
