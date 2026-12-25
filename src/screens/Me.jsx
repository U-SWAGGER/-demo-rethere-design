// 내 정보, 알림 설정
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
              <strong style={{ flex: '1', fontWeight: '600' }}>{v.lw} 계정</strong>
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
              <span style={{ flex: '1', minWidth: '0' }}>{v.frT}</span>
              <a href="#rt" className="txt" style={{ fontSize: '15px' }} onClick={v.go_friends}>
                친구 보기
              </a>
            </div>
          </section>
        </div>
        <button className="txt" style={{ marginTop: '28px', fontSize: '15px', color: '#6d6860' }} onClick={v.openQuit}>
          회원 탈퇴
        </button>
      </section>
    </>
  );
}
