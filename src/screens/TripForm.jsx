// 여행 만들기와 고치기
export default function TripForm({ v }) {
  return (
    <>
      <nav className="crumb wrap" aria-label="지금 위치">
        <a href="#rt" onClick={v.go_tripL}>
          여행 일정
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
        <span>{v.nwT}</span>
      </nav>
      <section className="wrap">
        <div className="split">
          <form className="form" onSubmit={v.nwSave} noValidate>
            <h1 className="h1">{v.nwH}</h1>
            <p className="sub" style={{ margin: '10px 0 28px' }}>
              이름과 가는 날만 정하면 돼요. 장소는 나중에 담아도 돼요.
            </p>
            <div style={{ display: 'grid', gap: '20px' }}>
              <div>
                <label className="lab" htmlFor="nwn">
                  여행 이름
                </label>
                <input
                  id="nwn"
                  className="fld"
                  maxLength="20"
                  autoComplete="off"
                  aria-invalid={v.nwBn}
                  value={v.nw.n}
                  onChange={v.nw.setN}
                  placeholder="예: 영월 주말 여행"
                />
              </div>
              <div className="xop">
                <div>
                  <label className="lab" htmlFor="nws">
                    가는 날
                  </label>
                  <input
                    id="nws"
                    type="date"
                    className="fld"
                    aria-invalid={v.nwBs}
                    value={v.nw.s}
                    onChange={v.nw.setS}
                  />
                </div>
                <div>
                  <label className="lab" htmlFor="nwe">
                    오는 날 <span className="cap">선택</span>
                  </label>
                  <input
                    id="nwe"
                    type="date"
                    className="fld"
                    aria-invalid={v.nwBe}
                    min={v.nw.s}
                    value={v.nw.e}
                    onChange={v.nw.setE}
                  />
                </div>
              </div>
              {v.nwErr && (
                <p role="alert" style={{ fontWeight: '600', color: '#9A3B2E' }}>
                  {v.nwErrT}
                </p>
              )}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button className="btn pri" type="submit" style={{ flex: '1' }}>
                  {v.nwB}
                </button>
                {v.nwIsEdit && (
                  <button className="btn sec2" type="button" onClick={v.openDel}>
                    여행 지우기
                  </button>
                )}
              </div>
            </div>
          </form>
          <aside>
            <h2 className="h3">저장한 곳에서 담기</h2>
            <p className="cap" style={{ margin: '2px 0 10px' }}>
              {v.nwC}
            </p>
            <div className="box pks">
              {v.nwL.map((p, idx) => (
                <button key={idx} className="pk" onClick={p.tap} aria-pressed={p.on}>
                  <span className="im plt" style={{ backgroundImage: p.bg, backgroundPosition: p.pos }}></span>
                  <span style={{ flex: '1', minWidth: '0' }}>
                    <strong style={{ display: 'block', fontWeight: '600' }}>{p.name}</strong>
                    <span className="cap">
                      {p.area}, {p.stT}
                    </span>
                  </span>
                  <span className="ck" data-on={p.on}>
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
                </button>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
