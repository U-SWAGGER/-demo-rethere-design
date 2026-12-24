// 고객센터
export default function Help({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <h1 className="h1">무엇을 도와드릴까요?</h1>
        <div className="split" style={{ paddingTop: '28px' }}>
          <div>
            <h2 className="h2" style={{ fontSize: '23px', marginBottom: '8px' }}>
              자주 묻는 질문
            </h2>
            {v.fqL.map((q, idx) => (
              <details key={idx} className="faq">
                <summary>
                  {q.q}
                  <span>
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
                      <path d="M6 9.500l6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <p>{q.a}</p>
              </details>
            ))}
            <button className="txt" style={{ marginTop: '14px' }} onClick={v.openRule}>
              확인 기준 보기
            </button>
          </div>
          <aside className="stick">
            <form className="box" style={{ padding: '24px' }} onSubmit={v.hpSend} noValidate>
              <h2 className="h3">답을 못 찾았나요?</h2>
              <div className="chips" role="group" aria-label="문의 종류" style={{ margin: '14px 0' }}>
                {v.hpC.map((c, idx) => (
                  <button key={idx} type="button" className="chip" onClick={c.pick} aria-pressed={c.on}>
                    {c.label}
                  </button>
                ))}
              </div>
              <label className="lab" htmlFor="hpe">
                답장 받을 이메일
              </label>
              <input
                id="hpe"
                type="email"
                className="fld"
                autoComplete="email"
                aria-invalid={v.hpBe}
                value={v.hp.e}
                onChange={v.setHpe}
                placeholder="name@example.com"
              />
              <label className="lab" htmlFor="hpt" style={{ marginTop: '16px' }}>
                내용
              </label>
              <textarea
                id="hpt"
                className="fld"
                style={{ height: '132px', padding: '12px 14px', resize: 'vertical', display: 'block' }}
                aria-invalid={v.hpBt}
                value={v.hp.t}
                onChange={v.setHpt}
              ></textarea>
              {v.hpErr && (
                <p role="alert" style={{ marginTop: '10px', fontSize: '15px', fontWeight: '600', color: '#9A3B2E' }}>
                  {v.hpErrT}
                </p>
              )}
              <button className="btn pri" type="submit" style={{ width: '100%', marginTop: '16px' }}>
                문의 보내기
              </button>
            </form>
          </aside>
        </div>
      </section>
    </>
  );
}
