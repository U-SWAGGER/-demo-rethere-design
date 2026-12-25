// 친구: 받은 요청, 친구 목록, 코드로 요청
export default function Friends({ v }) {
  return (
    <section className="wrap" style={{ paddingTop: '48px' }}>
      <h1 className="h1">친구</h1>
      <div className="meg">
        <div>
          {v.frG.map((g) => (
            <section key={g.t} style={{ marginBottom: '32px' }}>
              <h2 className="h2" style={{ fontSize: '23px' }}>
                {g.t} {g.l.length}
              </h2>
              {g.l.map((f) => (
                <div key={f.n} className="mer">
                  <span className="av">{f.i}</span>
                  <span style={{ flex: '1' }}>
                    <strong style={{ fontWeight: '600' }}>{f.n}</strong>
                    {f.s && (
                      <span className="cap" style={{ display: 'block' }}>
                        {f.s}
                      </span>
                    )}
                  </span>
                  {f.ask && (
                    <button
                      className="btn sec2"
                      style={{ minHeight: '44px', padding: '0 16px', fontSize: '15px' }}
                      onClick={f.yes}
                      aria-label={f.n + ' 님 요청 수락'}
                    >
                      수락
                    </button>
                  )}
                  <button className="txt" style={{ fontSize: '15px' }} onClick={f.no} aria-label={f.n + ' 님 ' + f.nT}>
                    {f.nT}
                  </button>
                </div>
              ))}
            </section>
          ))}
          {v.frNone && <p className="sub">아직 친구가 없어요. 친구 코드로 요청해 보세요.</p>}
        </div>
        <section>
          <h2 className="h2" style={{ fontSize: '23px' }}>
            친구 추가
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
          <form style={{ paddingTop: '8px', display: 'flex', gap: '8px' }} onSubmit={v.frAdd}>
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
            <p role="alert" style={{ marginTop: '10px', fontSize: '15px', fontWeight: '600', color: '#ad2a1d' }}>
              코드 여섯 자리를 모두 적어 주세요.
            </p>
          )}
        </section>
      </div>
    </section>
  );
}
