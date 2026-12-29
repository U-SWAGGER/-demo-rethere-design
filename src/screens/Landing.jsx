import film from '../assets/film.webp';
import dusk from '../assets/dusk.webp';

// 필름 그림(film.webp, 1096x540) 안에서 칸마다의 자리
const FRAMES = [
  { pts: '120,315 395,232 420,367 150,445', x: 168, y: 372 },
  { pts: '402,230 682,183 708,315 425,358', x: 446, y: 300 },
  { pts: '688,181 968,112 988,245 712,312', x: 728, y: 262 },
];

const Arrow = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden="true"
  >
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

// 로그인 전 첫 화면(랜딩)
export default function Landing({ v }) {
  return (
    <div className="ld">
      <section className="ld-hero">
        <svg className="ld-film" viewBox="0 0 1096 540" role="group" aria-label="필름에 담긴 작품">
          <image href={film} width="1096" height="540" />
          {v.ldF.map((w, i) => (
            <a key={w.t} href="#rt" onClick={w.open} aria-label={`${w.t} 촬영지 보기`}>
              <polygon points={FRAMES[i].pts} />
              <text transform={`translate(${FRAMES[i].x} ${FRAMES[i].y}) rotate(-11)`}>{w.t}</text>
            </a>
          ))}
        </svg>
        <div className="wrap ld-copy">
          <p>장면을 따라 걷는 여행</p>
          <h1>
            RE:THERE
            <svg viewBox="0 0 230 40" fill="none" aria-hidden="true">
              <path d="M0 36C60 8 130 2 208 21" stroke="#b9a48f" />
              <path d="M212 8q2 12 16 14-14 2-16 14-2-12-16-14 14-2 16-14" fill="currentColor" />
            </svg>
          </h1>
          <p className="ld-lead">좋아하던 장면 속으로, 다시 떠나는 여행</p>
          <button className="ld-go" onClick={v.openLogin}>
            지금 시작하기 <Arrow />
          </button>
        </div>
      </section>

      <div className="wrap ld-bar">
        <div className="ld-find">
          <form role="search" onSubmit={v.submitQ}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              id="hq"
              type="text"
              aria-label="작품이나 장소 이름으로 찾기"
              placeholder="작품이나 장소 이름을 입력해 보세요"
              autoComplete="off"
              value={v.q}
              onChange={v.setQ}
            />
            {v.hasQ && (
              <button type="button" className="ib" onClick={v.clearQ} aria-label="검색어 지우기">
                ×
              </button>
            )}
            <button type="submit" className="ib" aria-label="찾기">
              <Arrow />
            </button>
          </form>
          {v.sug && (
            <div className="sug">
              {v.sugs.map((s, i) => (
                <a key={i} href="#rt" onClick={s.open}>
                  <strong style={{ fontWeight: '600' }}>{s.a}</strong>
                  <span className="cap">{s.b}</span>
                </a>
              ))}
              {v.sugNone && (
                <a href="#rt" onClick={v.go_request}>
                  등록된 곳이 없어요. 찾아 달라고 요청하기
                </a>
              )}
            </div>
          )}
        </div>
        <div className="ld-top">
          <h2>많이 찾는 작품</h2>
          {v.ldW.map((w) => (
            <a
              key={w.t}
              href="#rt"
              onClick={w.open}
              title={w.t}
              aria-label={`${w.t} 촬영지 보기`}
              style={{ backgroundImage: w.photo, backgroundPosition: w.pos }}
            />
          ))}
          <a className="ld-more" href="#rt" onClick={v.go_works} aria-label="작품 모두 보기">
            <Arrow />
          </a>
        </div>
      </div>

      <div className="wrap ld-main">
        <section>
          <div className="ld-head">
            <h2>인기 촬영지</h2>
            <i />
            <a href="#rt" onClick={v.go_map}>
              전체 보기 <Arrow />
            </a>
          </div>
          <div className="ld-cards">
            {v.ldP.map((p) => (
              <article key={p.id}>
                <div style={{ backgroundImage: p.photo, backgroundPosition: p.photoPos }} />
                <span className="ld-tag">{p.work}</span>
                <button className="sv" onClick={p.save} aria-pressed={p.saved} aria-label={p.svL}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill={p.svFill}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                  >
                    <path d="M6.500 4h11v16l-5.500-4-5.500 4Z" />
                  </svg>
                </button>
                <h3>
                  <a href="#rt" onClick={p.open}>
                    {p.name}
                  </a>
                </h3>
                <p>
                  {p.area} · {p.stT}
                </p>
              </article>
            ))}
          </div>
        </section>
        <section className="ld-note">
          <div>
            <h2>
              RE:THERE
              <br />
              Travel Journal
            </h2>
            <p>
              다녀온 장면을 날짜와 한 줄로
              <br />
              남겨 두는 여행 기록장
            </p>
            <a href="#rt" onClick={v.go_records}>
              기록 시작하기 <Arrow />
            </a>
          </div>
          <a className="ld-pola" href="#rt" onClick={v.ldJ.open}>
            <span style={{ backgroundImage: v.ldJ.bg, backgroundPosition: v.ldJ.pos }} />
            {v.ldJ.name}
          </a>
        </section>
      </div>

      <section className="ld-dusk" style={{ backgroundImage: `url(${dusk})` }}>
        <div className="wrap">
          <h2>찾는 장면이 아직 없다면</h2>
          <a href="#rt" onClick={v.go_request}>
            촬영지 찾기 요청 <Arrow />
          </a>
        </div>
      </section>
    </div>
  );
}
