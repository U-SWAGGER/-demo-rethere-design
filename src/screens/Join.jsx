// 가입
export default function Join({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <form className="form" style={{ maxWidth: '520px', margin: '0 auto' }} onSubmit={v.jnSave} noValidate>
          <h1 className="h1">
            반가워요,
            <br />
            어떻게 부를까요?
          </h1>
          <p className="sub" style={{ margin: '10px 0 28px' }}>
            {v.lw} 계정으로 로그인했어요. 이름은 리뷰와 공유한 여행에 보여요.
          </p>
          <div style={{ border: '0', paddingTop: '0' }}>
            <label className="lab" htmlFor="jnn" style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>이름</span>
              <span className="cap">{v.jnLen} / 12</span>
            </label>
            <input
              id="jnn"
              className="fld"
              maxLength="12"
              autoComplete="nickname"
              aria-invalid={v.jnBn}
              value={v.jn.n}
              onChange={v.jnSetN}
              placeholder="예: 유수"
            />
          </div>
          <fieldset>
            <legend>약관 동의</legend>
            <button type="button" className="agr agA" role="checkbox" aria-checked={v.jnAll} onClick={v.jnTapAll}>
              <span className="ck" data-on={v.jnAll}>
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
                  <path d="M6 12.500l4 4 8-9" />
                </svg>
              </span>
              <strong style={{ fontWeight: '700' }}>모두 동의해요</strong>
            </button>
            {v.jnL.map((a, idx) => (
              <div key={idx} className="agw">
                <button type="button" className="agr" role="checkbox" aria-checked={a.on} onClick={a.tap}>
                  <span className="ck" data-on={a.on}>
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
                      <path d="M6 12.500l4 4 8-9" />
                    </svg>
                  </span>
                  <span>{a.t}</span>
                </button>
                {a.doc && (
                  <a href="#rt" className="txt" style={{ fontSize: '15px' }} onClick={v.soon} aria-label={a.dl}>
                    보기
                  </a>
                )}
              </div>
            ))}
          </fieldset>
          {v.jnErr && (
            <p role="alert" style={{ marginBottom: '14px', fontWeight: '600', color: '#ad2a1d' }}>
              {v.jnErrT}
            </p>
          )}
          <button className="btn pri" type="submit" style={{ width: '100%' }}>
            시작하기
          </button>
        </form>
      </section>
    </>
  );
}
