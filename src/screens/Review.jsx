// 리뷰 쓰기와 고치기
export default function Review({ v }) {
  return (
    <>
      <nav className="crumb wrap" aria-label="지금 위치">
        <a href="#rt" onClick={v.p.open}>
          {v.p.name}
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
        <span>리뷰 쓰기</span>
      </nav>
      <section className="wrap">
        <div className="split">
          <div className="form">
            <h1 className="h1">
              {v.p.name},<br />
              어땠나요?
            </h1>
            <p className="sub" style={{ margin: '10px 0 28px' }}>
              날짜, 작품, 만족도, 지금 모습만 고르면 남길 수 있어요.
            </p>
            <fieldset>
              <legend>언제 다녀왔나요?</legend>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <div className="chips">
                  {v.days.map((c, idx) => (
                    <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                      {c.label} <span style={{ fontSize: '14px', opacity: '.8' }}>{c.n}</span>
                    </button>
                  ))}
                </div>
                <input
                  type="date"
                  className="fld"
                  style={{ width: '172px', height: '44px' }}
                  aria-label="다녀온 날짜"
                  max="2026-12-22"
                  value={v.rd}
                  onChange={v.setRd}
                />
              </div>
            </fieldset>
            <fieldset>
              <legend>어떤 작품을 보고 갔나요?</legend>
              <div className="chips">
                {v.rwk.map((c, idx) => (
                  <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                    {c.label} <span style={{ fontSize: '14px', opacity: '.8' }}>{c.n}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>얼마나 만족했나요?</legend>
              <div style={{ marginLeft: '-8px', display: 'flex', alignItems: 'center' }}>
                {v.stars.map((s, idx) => (
                  <button key={idx} className="star" onClick={s.pick} aria-pressed={s.on} aria-label={s.l}>
                    <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true" style={{ color: s.c }}>
                      <path
                        d="M12 3.200 14.700 8.900 20.900 9.700 16.400 14 17.500 20.200 12 17.200 6.500 20.200 7.600 14 3.100 9.700 9.300 8.900Z"
                        fill="currentColor"
                        stroke="#cf3425"
                        strokeWidth="1.400"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                ))}
                <strong style={{ marginLeft: '10px', fontSize: '18px' }}>{v.rsT}</strong>
              </div>
            </fieldset>
            <fieldset>
              <legend>지금은 어떤 모습인가요?</legend>
              <div className="chips">
                {v.vts.map((c, idx) => (
                  <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                    {c.label} <span style={{ fontSize: '14px', opacity: '.8' }}>{c.n}</span>
                  </button>
                ))}
              </div>
              {v.isEtc && (
                <div style={{ marginTop: '14px' }}>
                  <label className="lab" htmlFor="ro">
                    어떤 모습이었나요?
                  </label>
                  <input
                    id="ro"
                    className="fld"
                    maxLength="50"
                    autoComplete="off"
                    aria-invalid={v.roBad}
                    placeholder="예: 공사 중이라 가까이 갈 수 없었어요"
                    value={v.ro}
                    onChange={v.setRo}
                  />
                </div>
              )}
              <p className="sub" aria-live="polite" style={{ marginTop: '10px', fontSize: '15px' }}>
                {v.fx}
              </p>
            </fieldset>
            <fieldset>
              <legend>
                더 남기고 싶은 이야기{' '}
                <span className="cap" style={{ fontWeight: '500' }}>
                  비워 두어도 돼요
                </span>
              </legend>
              <div className="chips">
                {v.rtg.map((c, idx) => (
                  <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                    {c.label} <span style={{ fontSize: '14px', opacity: '.8' }}>{c.n}</span>
                  </button>
                ))}
              </div>
              <textarea
                className="fld"
                aria-label="글로 남기기"
                maxLength="500"
                style={{
                  height: '112px',
                  marginTop: '12px',
                  padding: '12px 14px',
                  resize: 'vertical',
                  display: 'block',
                }}
                onChange={v.setRx}
                placeholder="다음에 갈 사람에게 알려 주고 싶은 것"
                value={v.rx}
              />
              <p className="cap" style={{ marginTop: '4px', textAlign: 'right' }}>
                {v.rxLen} / 500
              </p>
              <div style={{ marginTop: '12px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {v.pics.map((i, idx) => (
                  <div
                    key={idx}
                    data-picture-slot=""
                    style={{
                      width: '104px',
                      height: '78px',
                      borderRadius: '10px',
                      background: '#e8e1d5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    className="cap"
                  >
                    내 사진
                  </div>
                ))}
                <button className="btn sec2" onClick={v.addPic}>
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
                  사진 추가
                </button>
              </div>
              <p className="cap" style={{ marginTop: '10px' }}>
                직접 찍은 사진만 올려 주세요. 작품 장면이나 다른 사람 얼굴이 나온 사진은 올릴 수 없어요.
              </p>
            </fieldset>
            <div>
              {v.warn && (
                <p role="alert" style={{ marginBottom: '12px', fontWeight: '600', color: '#ad2a1d' }}>
                  {v.miss}
                </p>
              )}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn pri" style={{ flex: '1' }} onClick={v.post}>
                  {v.postT}
                </button>
                <button className="btn sec2" onClick={v.cancel}>
                  그만두기
                </button>
              </div>
              <p className="cap" style={{ marginTop: '12px' }}>
                리뷰는 모두에게 공개돼요. 실제로 방문하지 않고 작성한 리뷰는 운영정책 위반으로 삭제될 수 있습니다.
              </p>
            </div>
          </div>
          <aside className="stick rvs">
            <div className="panel" style={{ padding: '16px' }}>
              <div
                className="im r43"
                style={{ borderRadius: '10px', backgroundImage: v.p.bg, backgroundPosition: v.p.pos }}
              >
                {v.p.noimg && <span className="noim">현장 사진을 기다리고 있어요</span>}
              </div>
              <h2 className="h3" style={{ marginTop: '14px' }}>
                {v.p.name}
              </h2>
              <p className="sub" style={{ fontSize: '15px' }}>
                {v.p.addr}
              </p>
              <span className="st">
                <span className="pill">
                  {v.p.ok && (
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
                  {v.p.gone && (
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
                  {v.p.wait && (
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
                  {v.p.stT}
                </span>
                <span className="cap" style={{ fontWeight: '500' }}>
                  {v.p.when}
                </span>
              </span>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
