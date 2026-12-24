// 여행 기록
export default function TripLog({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <div className="row" style={{ flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px 24px' }}>
          <div>
            <p className="sub">{v.nm} 님의 여행 기록</p>
            <h1 className="h1" style={{ marginTop: '2px' }}>
              {v.lg.t}
            </h1>
            <p className="sub" style={{ marginTop: '6px' }}>
              {v.lg.d}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button className="btn sec2" onClick={v.lgCopy}>
              링크 복사
            </button>
            <button className="btn sec2" onClick={v.lgTake}>
              내 일정으로 담기
            </button>
          </div>
        </div>
        {v.lgHas && (
          <div className="lgs">
            {v.lgL.map((r, idx) => (
              <article key={idx} className="lge">
                <div className="im" style={{ backgroundImage: r.bg, backgroundPosition: r.pos }}></div>
                <div>
                  <p className="lgd">
                    <b>{r.dd}</b>
                    <span>
                      {r.ym}
                      <br />
                      {r.wd}
                    </span>
                  </p>
                  <h2>
                    <a className="lgm" href="#rt" onClick={r.open}>
                      {r.name}
                    </a>
                  </h2>
                  <p className="sub">
                    {r.area}, {r.rw}
                  </p>
                  {r.hasX && <p style={{ marginTop: '14px', fontSize: '18px', lineHeight: '1.7' }}>{r.x}</p>}
                  <p style={{ marginTop: '14px', fontSize: '15px' }}>
                    <strong style={{ fontWeight: '600' }}>{r.vt}</strong>, {r.starT}
                  </p>
                  {r.hasThen && (
                    <p className="lgt">
                      <strong style={{ display: 'block', fontWeight: '600' }}>그때, {r.thenY}</strong>
                      {r.thenT}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
        {v.lgWait && (
          <>
            <div className="und" style={{ marginTop: '48px', padding: '12px 20px' }}>
              <span>{v.lgWaitT}</span>
              <button className="txt" style={{ flex: 'none', fontSize: '15px' }} onClick={v.lgWrite}>
                리뷰 쓰기
              </button>
            </div>
            <p className="cap" style={{ marginTop: '8px' }}>
              이 안내는 나에게만 보여요. 기록에는 리뷰를 쓴 곳만 나와요.
            </p>
          </>
        )}
        {v.lgNone && (
          <div className="empty" style={{ marginTop: '32px' }}>
            <p className="h3">아직 모인 기록이 없어요</p>
            <p className="sub">이 여행에 담은 곳의 리뷰를 쓰면 여기에 자동으로 모여요.</p>
          </div>
        )}
      </section>
    </>
  );
}
