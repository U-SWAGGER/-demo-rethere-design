// 작품 목록
export default function Works({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        <h1 className="h1">작품</h1>
        <div className="tools">
          <input
            className="fld"
            style={{ maxWidth: '280px', height: '44px' }}
            aria-label="작품 이름으로 거르기"
            placeholder="작품 이름"
            value={v.wq}
            onChange={v.setWq}
          />
          <div className="chips">
            {v.kinds.map((c, idx) => (
              <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                {c.label} <span style={{ fontSize: '14px', opacity: '.8' }}>{c.n}</span>
              </button>
            ))}
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', flexWrap: 'wrap', gap: '10px 16px' }}>
            <label
              htmlFor="we"
              className="cap"
              style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}
            >
              시기
              <select id="we" className="sel" value={v.we} onChange={v.setWe} style={{ color: '#282D5C' }}>
                <option value="">전체</option>
                <option value="2000">2000년대</option>
                <option value="2010">2010년대</option>
                <option value="2020">2020년대</option>
              </select>
            </label>
            <label
              htmlFor="wo"
              className="cap"
              style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }}
            >
              정렬
              <select id="wo" className="sel" value={v.wo} onChange={v.setWo} style={{ color: '#282D5C' }}>
                <option value="n">촬영지 많은 순</option>
                <option value="new">최근 작품부터</option>
                <option value="old">오래된 작품부터</option>
                <option value="ab">가나다순</option>
              </select>
            </label>
          </div>
        </div>
        <p className="sub" aria-live="polite" style={{ marginBottom: '20px' }}>
          작품 {v.wn}편
        </p>
        <div className="g5">
          {v.wL.map((w, idx) => (
            <article key={idx} className="wc">
              <div className="bk" style={{ background: w.kb, color: w.kf }}>
                <h3 style={{ lineHeight: '1.35' }}>
                  <a className="bt" href="#rt" onClick={w.open}>
                    {w.t}
                  </a>
                </h3>
                <span className="by">{w.y}</span>
                {w.hasimg && <div className="bi" style={{ backgroundImage: w.bg, backgroundPosition: w.pos }}></div>}
                {w.noimg && <span className="bf" aria-hidden="true"></span>}
              </div>
              <p className="wm">
                {w.k}, {w.cnt}
              </p>
            </article>
          ))}
        </div>
        {v.wNone && (
          <div className="empty">
            <p className="h3">조건에 맞는 작품이 없어요</p>
            <p className="sub">조건을 줄이거나, 작품을 찾아 달라고 요청할 수 있어요.</p>
            <button className="btn sec2" onClick={v.wReset}>
              조건 지우기
            </button>{' '}
            <a href="#rt" className="btn pri" onClick={v.go_request}>
              촬영지 찾기 요청
            </a>
          </div>
        )}
        {v.hasPg && (
          <nav className="pager" aria-label="쪽 이동">
            <button onClick={v.prevP} disabled={v.first} aria-label="앞쪽">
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
                <path d="M14.500 5.500 8 12l6.500 6.500" />
              </svg>
            </button>
            {v.pages.map((g, idx) => (
              <button key={idx} onClick={g.pick} aria-current={g.c} style={{ background: g.bg, color: g.fg }}>
                {g.n}
              </button>
            ))}
            <button onClick={v.nextP} disabled={v.last} aria-label="뒤쪽">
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
                <path d="M9.500 5.500 16 12l-6.500 6.500" />
              </svg>
            </button>
          </nav>
        )}
      </section>
    </>
  );
}
