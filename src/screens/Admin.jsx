// 운영: 확인할 일, 장소 자료와 되돌리기
export default function Admin({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '40px' }}>
        <h1 className="h1">확인할 일</h1>
        <div className="tabs">
          {v.adT.map((c, idx) => (
            <button key={idx} onClick={c.pick} aria-pressed={c.on} style={{ borderColor: c.ln, color: c.fg }}>
              {c.label} {c.n}
            </button>
          ))}
        </div>
        {v.adHas && (
          <div className="adg">
            <div className="box pks" role="group" aria-label="목록">
              {v.adL.map((a, idx) => (
                <button key={idx} className="pk" onClick={a.pick} aria-pressed={a.on} style={{ background: a.bg }}>
                  <span style={{ flex: '1', minWidth: '0' }}>
                    <strong style={{ display: 'block', fontWeight: '600' }}>{a.t}</strong>
                    <span className="cap">{a.s}</span>
                  </span>
                  <span className="cap" style={{ flex: 'none' }}>
                    {a.d}
                  </span>
                </button>
              ))}
            </div>
            <div className="box adp">
              <h2 className="h2" style={{ fontSize: '23px' }}>
                {v.ad.t}
              </h2>
              <p className="sub">{v.ad.s}</p>
              <p className="adq">{v.ad.x}</p>
              {v.ad_req && (
                <form onSubmit={v.adReg} noValidate>
                  <div className="xop" style={{ gap: '16px 12px' }}>
                    <div>
                      <label className="lab" htmlFor="adn">
                        장소 이름
                      </label>
                      <input id="adn" className="fld" autoComplete="off" value={v.af.n} onChange={v.af.setN} />
                    </div>
                    <div>
                      <label className="lab" htmlFor="ada">
                        주소
                      </label>
                      <input id="ada" className="fld" autoComplete="off" value={v.af.a} onChange={v.af.setA} />
                    </div>
                    <div className="w">
                      <label className="lab" htmlFor="adl">
                        근거 링크
                      </label>
                      <input
                        id="adl"
                        className="fld"
                        autoComplete="off"
                        value={v.af.l}
                        onChange={v.af.setL}
                        placeholder="기사나 공공자료 주소"
                      />
                    </div>
                    <div className="w">
                      <span className="lab">유형</span>
                      <div className="chips">
                        {v.afK.map((c, idx) => (
                          <button key={idx} type="button" className="chip" onClick={c.pick} aria-pressed={c.on}>
                            {c.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  {v.afErr && (
                    <p role="alert" style={{ marginTop: '14px', fontWeight: '600', color: '#9A3B2E' }}>
                      {v.afErrT}
                    </p>
                  )}
                  <div className="ada">
                    <button className="btn pri" type="submit">
                      지도에 올리기
                    </button>
                    <button className="btn sec2" type="button" onClick={v.adNo}>
                      찾지 못함으로 닫기
                    </button>
                  </div>
                </form>
              )}
              {v.ad_chg && (
                <>
                  <dl className="dl" style={{ borderTop: '1px solid #E2DAE4' }}>
                    <dt>지금 상태</dt>
                    <dd>{v.ad.now}</dd>
                    <dt>들어온 응답</dt>
                    <dd>{v.ad.v}</dd>
                  </dl>
                  <span className="lab" style={{ marginTop: '20px' }}>
                    바꿀 상태
                  </span>
                  <div className="chips">
                    {v.acS.map((c, idx) => (
                      <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                        {c.label}
                      </button>
                    ))}
                  </div>
                  <div className="ada">
                    <button className="btn pri" onClick={v.acSave} disabled={v.acNo}>
                      상태 바꾸기
                    </button>
                    <button className="btn sec2" onClick={v.acKeep}>
                      그대로 두기
                    </button>
                    <a href="#rt" className="txt" onClick={v.ad.open}>
                      장소 보기
                    </a>
                  </div>
                </>
              )}
              {v.ad_rep && (
                <div className="ada" style={{ marginTop: '0' }}>
                  <button className="btn pri" onClick={v.arHide}>
                    리뷰 지우기
                  </button>
                  <button className="btn sec2" onClick={v.arKeep}>
                    그대로 두기
                  </button>
                  <a href="#rt" className="txt" onClick={v.ad.open}>
                    장소 보기
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
        {v.adNone && (
          <div className="empty" style={{ marginTop: '28px' }}>
            <p className="h3">모두 확인했어요</p>
            <p className="sub">새로 들어오면 여기에 모여요.</p>
          </div>
        )}
        {v.ae_on && (
          <div className="adg">
            <div className="box pks aes">
              <div style={{ padding: '12px' }}>
                <input
                  className="fld"
                  style={{ height: '44px' }}
                  aria-label="장소 찾기"
                  placeholder="장소 이름"
                  value={v.aeq}
                  onChange={v.setAeq}
                />
              </div>
              {v.aeL.map((a, idx) => (
                <button
                  key={idx}
                  className="pk"
                  onClick={a.pick}
                  aria-pressed={a.on}
                  style={{ minHeight: '64px', background: a.bg }}
                >
                  <span style={{ flex: '1', minWidth: '0' }}>
                    <strong style={{ display: 'block', fontWeight: '600' }}>{a.t}</strong>
                    <span className="cap">{a.s}</span>
                  </span>
                  <span className="cap" style={{ flex: 'none' }}>
                    {a.d}
                  </span>
                </button>
              ))}
            </div>
            <div className="box adp">
              <h2 className="h2" style={{ fontSize: '23px', marginBottom: '18px' }}>
                {v.ae.t}
              </h2>
              <form onSubmit={v.aeSave}>
                <div className="xop" style={{ gap: '16px 12px' }}>
                  <div>
                    <label className="lab" htmlFor="aen">
                      장소 이름
                    </label>
                    <input id="aen" className="fld" autoComplete="off" value={v.ae.n} onChange={v.ae.setN} />
                  </div>
                  <div>
                    <label className="lab" htmlFor="aea">
                      주소
                    </label>
                    <input id="aea" className="fld" autoComplete="off" value={v.ae.a} onChange={v.ae.setA} />
                  </div>
                  <div className="w">
                    <span className="lab">지금 상태</span>
                    <div className="chips">
                      {v.aeS.map((c, idx) => (
                        <button key={idx} type="button" className="chip" onClick={c.pick} aria-pressed={c.on}>
                          {c.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="w mer" style={{ padding: '4px 0' }}>
                    <span style={{ flex: '1' }}>
                      <strong style={{ display: 'block', fontWeight: '600' }}>확인 아이콘</strong>
                      <span className="cap">공식 자료로 확인한 촬영지에만 붙여요</span>
                    </span>
                    <button
                      type="button"
                      className="swt"
                      role="switch"
                      aria-checked={v.ae.p}
                      aria-label="확인 아이콘"
                      onClick={v.ae.tapP}
                    >
                      <i />
                    </button>
                  </div>
                </div>
                <div className="ada" style={{ marginTop: '16px' }}>
                  <button className="btn pri" type="submit" disabled={v.aeNo}>
                    저장
                  </button>
                </div>
              </form>
              <h3 className="h3" style={{ marginTop: '32px' }}>
                바뀐 기록
              </h3>
              {v.aeH.map((h, idx) => (
                <div key={idx} className="mer">
                  <span className="cap" style={{ width: '72px', flex: 'none' }}>
                    {h.d}
                  </span>
                  <span style={{ flex: '1', minWidth: '0' }}>
                    <strong style={{ display: 'block', fontWeight: '600' }}>{h.t}</strong>
                    <span className="cap">{h.w}</span>
                  </span>
                  {h.can && (
                    <button className="txt" style={{ fontSize: '15px' }} onClick={h.undo}>
                      되돌리기
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
