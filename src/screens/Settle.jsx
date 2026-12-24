// 정산 상세
export default function Settle({ v }) {
  return (
    <>
      <nav className="crumb wrap" style={{ maxWidth: '816px' }} aria-label="지금 위치">
        <a href="#rt" onClick={v.backCost}>
          {v.tp.t}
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
        <span>정산</span>
      </nav>
      <section className="wrap" style={{ maxWidth: '816px' }}>
        <h1 className="h1">{v.tp.t} 정산</h1>
        <div className="stsum">
          <div>
            <p className="cap">총 지출</p>
            <p className="tot" style={{ margin: '0' }}>
              <b>{v.xT}</b>
              <span>원</span>
            </p>
          </div>
          <div>
            <p className="cap">한 사람당</p>
            <p className="tot" style={{ margin: '0' }}>
              <b>{v.stP}</b>
              <span>원</span>
            </p>
          </div>
          <div>
            <p className="cap">함께한 사람</p>
            <p className="tot" style={{ margin: '0' }}>
              <b>{v.stN}</b>
              <span>명</span>
            </p>
          </div>
        </div>
        {v.stMiss && (
          <div className="und" style={{ margin: '0 0 16px', padding: '14px 20px' }}>
            <span>{v.stMissT}</span>
          </div>
        )}
        {v.stOk && (
          <div style={{ display: 'grid', gap: '16px' }}>
            {v.stC.map((m, idx) => (
              <section key={idx} className="box" style={{ padding: '20px 24px' }}>
                <div className="row" style={{ gap: '12px' }}>
                  <span className="av" data-g={m.ghost}>
                    {m.i}
                  </span>
                  <h2 className="h3" style={{ flex: '1' }}>
                    {m.n}
                  </h2>
                  <strong style={{ fontWeight: '700' }}>{m.sum}</strong>
                </div>
                {m.zero && (
                  <p className="sub" style={{ marginTop: '8px' }}>
                    정산할 금액이 없습니다
                  </p>
                )}
                {m.l.map((x, idx) => (
                  <div key={idx} className="stw">
                    <span style={{ flex: '1', minWidth: '180px' }}>
                      <span style={{ display: 'block' }}>{x.t}</span>
                      <span className="cap">{x.s}</span>
                    </span>
                    <b>{x.at}원</b>
                    {x.mine && (
                      <span style={{ display: 'flex', gap: '8px' }}>
                        <button
                          className="btn sec2"
                          style={{ minHeight: '44px', padding: '0 16px', fontSize: '15px' }}
                          onClick={x.copy}
                        >
                          금액 복사
                        </button>
                        <button
                          className="btn sec2"
                          style={{ minHeight: '44px', padding: '0 16px', fontSize: '15px' }}
                          onClick={x.done}
                          aria-pressed={x.on}
                        >
                          {x.dT}
                        </button>
                      </span>
                    )}
                  </div>
                ))}
              </section>
            ))}
          </div>
        )}
        <button className="btn pri" style={{ width: '100%', marginTop: '24px' }} onClick={v.stSend}>
          카카오톡으로 정산 내역 공유
        </button>
        <p className="cap" style={{ marginTop: '10px' }}>
          일행만 이 화면을 볼 수 있어요. 보내기 전에 일행이 아닌 사람이 있는 방인지 확인하세요.
        </p>
      </section>
    </>
  );
}
