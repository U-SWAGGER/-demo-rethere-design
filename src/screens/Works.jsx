import WorkCard from '../components/WorkCard.jsx';

// 작품 목록
export default function Works({ v }) {
  return (
    <div className="wk wrap">
      <p className="pl-kick">SCENE → PLACE</p>
      <h1>작품</h1>
      <p className="pl-lead">기억에 남은 장면에서 실제 그 장소까지</p>
      <div className="wk-tools">
        <input type="text" aria-label="작품 이름으로 거르기" placeholder="작품 이름" value={v.wq} onChange={v.setWq} />
        <div className="wk-tabs">
          {v.kinds.map((c, idx) => (
            <button key={idx} onClick={c.pick} aria-pressed={c.on}>
              {c.label}
            </button>
          ))}
        </div>
        <label>
          시기
          <select value={v.we} onChange={v.setWe}>
            <option value="">전체</option>
            <option value="2000">2000년대</option>
            <option value="2010">2010년대</option>
            <option value="2020">2020년대</option>
          </select>
        </label>
        <label>
          정렬
          <select value={v.wo} onChange={v.setWo}>
            <option value="n">촬영지 많은 순</option>
            <option value="new">최근 작품부터</option>
            <option value="old">오래된 작품부터</option>
            <option value="ab">가나다순</option>
          </select>
        </label>
      </div>
      <p className="wk-n" aria-live="polite">
        작품 {v.wn}편
      </p>
      <div className="g5">
        {v.wL.map((w) => (
          <WorkCard key={w.t} w={w} />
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
            <button key={idx} onClick={g.pick} aria-current={g.c}>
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
    </div>
  );
}
