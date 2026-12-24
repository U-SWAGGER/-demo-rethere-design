// 내 정보, 알림 설정, 친구
export default function Me({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <h1 className="h1">내 정보</h1>
        <div className="meg">
          <section>
            <h2 className="h2" style={{ fontSize: '23px' }}>
              프로필
            </h2>
            <div className="mer">
              <span className="sub">이름</span>
              {v.meView && (
                <>
                  <strong style={{ flex: '1', fontWeight: '600' }}>{v.nm}</strong>
                  <button className="txt" style={{ fontSize: '15px' }} onClick={v.meEdit}>
                    고치기
                  </button>
                </>
              )}
              {v.meEd && (
                <form style={{ flex: '1', minWidth: '0', display: 'flex', gap: '8px' }} onSubmit={v.meSave}>
                  <input className="fld" aria-label="이름" maxLength="12" value={v.meN} onChange={v.setMeN} />
                  <button className="btn sec2" type="submit">
                    저장
                  </button>
                </form>
              )}
            </div>
            <div className="mer">
              <span className="sub">로그인</span>
              <strong style={{ flex: '1', fontWeight: '600' }}>카카오 계정</strong>
              <button className="txt" style={{ fontSize: '15px' }} onClick={v.logout}>
                로그아웃
              </button>
            </div>
          </section>
          <section>
            <h2 className="h2" style={{ fontSize: '23px' }}>
              알림
            </h2>
            {v.alL.map((a, idx) => (
              <div key={idx} className="mer" style={{ minHeight: '76px' }}>
                <span style={{ flex: '1', minWidth: '0' }}>
                  <strong style={{ display: 'block', fontWeight: '600' }}>{a.t}</strong>
                  <span className="cap">{a.d}</span>
                </span>
                <button className="swt" role="switch" aria-checked={a.on} aria-label={a.t} onClick={a.tap}>
                  <i />
                </button>
              </div>
            ))}
          </section>
          <section className="mew">
            <div className="head" style={{ marginBottom: '14px' }}>
              <h2 className="h2" style={{ fontSize: '23px', flex: '1' }}>
                찾아 달라고 한 장소
              </h2>
              <a href="#rt" className="btn sec2" onClick={v.go_request}>
                새로 요청하기
              </a>
            </div>
            {v.rqL.map((q, idx) => (
              <div key={idx} className="mer rqr">
                <span style={{ flex: '1', minWidth: '0' }}>
                  <strong style={{ display: 'block', fontWeight: '600' }}>{q.t}</strong>
                  <span className="sub" style={{ fontSize: '15px' }}>
                    {q.s}
                  </span>
                </span>
                <span className="stp">
                  {q.st.map((i, idx) => (
                    <span key={idx} data-on={i.on}>
                      {i.t}
                    </span>
                  ))}
                </span>
                <span style={{ minWidth: '88px', textAlign: 'right' }}>
                  {q.done && (
                    <a href="#rt" className="txt" style={{ fontSize: '15px' }} onClick={q.open} aria-label={q.ol}>
                      장소 보기
                    </a>
                  )}
                  {q.wait && <span className="cap">{q.d}</span>}
                </span>
              </div>
            ))}
          </section>
          <section className="mew">
            <h2 className="h2" style={{ fontSize: '23px' }}>
              친구
            </h2>
            <div className="mer">
              <span style={{ flex: '1', minWidth: '0' }}>
                <strong style={{ display: 'block', fontWeight: '600' }}>내 친구 코드</strong>
                <span className="cap">친구에게 알려 주면 나를 찾을 수 있어요</span>
              </span>
              <strong style={{ fontWeight: '700', letterSpacing: '.06em' }}>RT4K7M</strong>
              <button className="txt" style={{ fontSize: '15px' }} onClick={v.frCopy}>
                복사
              </button>
            </div>
            {v.frL.map((f, idx) => (
              <div key={idx} className="mer">
                <span className="av">{f.i}</span>
                <span style={{ flex: '1' }}>
                  <strong style={{ fontWeight: '600' }}>{f.n}</strong>
                  <span className="cap" style={{ display: 'block' }}>
                    {f.s}
                  </span>
                </span>
                {f.ask && (
                  <button
                    className="btn sec2"
                    style={{ minHeight: '44px', padding: '0 16px', fontSize: '15px' }}
                    onClick={f.yes}
                  >
                    수락
                  </button>
                )}
                <button className="txt" style={{ fontSize: '15px' }} onClick={f.no}>
                  {f.nT}
                </button>
              </div>
            ))}
            <form style={{ paddingTop: '8px', display: 'flex', gap: '8px', maxWidth: '420px' }} onSubmit={v.frAdd}>
              <input
                className="fld"
                aria-label="친구 코드"
                maxLength="6"
                autoComplete="off"
                value={v.frC}
                onChange={v.setFrC}
                placeholder="친구 코드 여섯 자리"
              />
              <button className="btn sec2" type="submit">
                요청
              </button>
            </form>
            {v.frErr && (
              <p role="alert" style={{ marginTop: '10px', fontSize: '15px', fontWeight: '600', color: '#9A3B2E' }}>
                코드 여섯 자리를 모두 적어 주세요.
              </p>
            )}
          </section>
        </div>
        <button className="txt" style={{ marginTop: '28px', fontSize: '15px', color: '#5D6080' }} onClick={v.openQuit}>
          회원 탈퇴
        </button>
      </section>
    </>
  );
}
