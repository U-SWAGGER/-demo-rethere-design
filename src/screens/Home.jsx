import heroBooks from '../assets/hero-books.webp';
import heroSky from '../assets/hero-sky.webp';
import mapPin from '../assets/map-pin.webp';

// 로그인 후 홈
export default function Home({ v }) {
  return (
    <>
      <section className="hx">
        <div className="sky" aria-hidden="true" style={{ backgroundImage: `url(${heroSky})` }}></div>
        <div className="flr" aria-hidden="true"></div>
        <div className="art" style={{ backgroundImage: `url(${heroBooks})` }}>
          <a
            href="#rt"
            onClick={v.b1.open}
            aria-label={`${v.b1.t} 촬영지 보기`}
            style={{ left: '27.04%', top: '41.38%', width: '13.04%', height: '43.10%' }}
          ></a>
          <a
            href="#rt"
            onClick={v.b2.open}
            aria-label={`${v.b2.t} 촬영지 보기`}
            style={{ left: '40.43%', top: '32.76%', width: '17.83%', height: '51.72%' }}
          ></a>
          <a
            href="#rt"
            onClick={v.b3.open}
            aria-label={`${v.b3.t} 촬영지 보기`}
            style={{ left: '58.43%', top: '40.34%', width: '14.96%', height: '44.14%' }}
          ></a>
        </div>
        <div className="wrap">
          <h1>
            다시
            <br /> 그곳에
          </h1>
          <p className="ld_">
            다시 보고 싶은 드라마와 영화,
            <br />그 장소는 지금 어떤 모습일까요?
          </p>
          <div className="find">
            <form className="sbox" role="search" onSubmit={v.submitQ}>
              <span style={{ color: 'var(--red)' }}>
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 18.200a7.200 7.200 0 1 0 0-14.400 7.200 7.200 0 0 0 0 14.400M16.300 16.300 20.500 20.500" />
                </svg>
              </span>
              <input
                id="hq"
                type="text"
                aria-label="작품이나 장소 이름으로 찾기"
                placeholder="작품이나 장소 이름으로 찾기"
                autoComplete="off"
                value={v.q}
                onChange={v.setQ}
              />
              {v.hasQ && (
                <button type="button" className="ib" onClick={v.clearQ} aria-label="지우기">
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
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              )}
              <button type="submit" className="go" aria-label="찾기">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
            {v.sug && (
              <div className="sug">
                {v.sugs.map((s, idx) => (
                  <a key={idx} href="#rt" onClick={s.open}>
                    <strong style={{ fontWeight: '600' }}>{s.a}</strong>
                    <span className="cap">{s.b}</span>
                  </a>
                ))}
                {v.sugNone && (
                  <a href="#rt" onClick={v.go_request}>
                    등록된 곳이 없어요. 찾아 달라고 요청하기
                    <svg
                      width="18"
                      height="18"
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
                  </a>
                )}
              </div>
            )}
            <div className="chips" style={{ marginTop: '16px', alignItems: 'center' }}>
              {v.tryq.map((t, idx) => (
                <button key={idx} className="chip" onClick={t.pick}>
                  {t.t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="wrap sec" style={{ paddingTop: '36px' }}>
        <div className="head">
          <div>
            <h2 className="h2">다시 보고 싶은 작품</h2>
          </div>
          <span className="rule"></span>
          <a href="#rt" className="more" onClick={v.go_works}>
            더보기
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
          </a>
        </div>
        <div className="w4">
          {v.w4.map((w, idx) => (
            <article key={idx} className="ph" style={{ backgroundImage: w.bg, backgroundPosition: w.pos }}>
              <div>
                <span className="dotb">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21c-4.600-5.200-6.800-8.500-6.800-11.300a6.800 6.800 0 0 1 13.600 0C18.800 12.500 16.600 15.800 12 21M12 12a2.400 2.400 0 1 0 0-4.800 2.400 2.400 0 0 0 0 4.800" />
                  </svg>
                </span>
                <h3 style={{ fontWeight: '400', minWidth: '0' }}>
                  <a href="#rt" onClick={w.open}>
                    {w.t}
                  </a>
                  <span className="cap" style={{ display: 'block', color: '#fff' }}>
                    {w.y}
                  </span>
                </h3>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap sec">
        <div className="head">
          <div>
            <h2 className="h2">지금, 그 자리</h2>
          </div>
          <span className="rule"></span>
          <a href="#rt" className="more" onClick={v.go_map}>
            더보기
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
          </a>
        </div>
        <div className="now">
          <article className="box fea card">
            <div className="pt" style={{ backgroundImage: v.tn_.bg, backgroundPosition: '50% 78%' }}>
              <span className="loc">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 21c-4.600-5.200-6.800-8.500-6.800-11.300a6.800 6.800 0 0 1 13.600 0C18.800 12.500 16.600 15.800 12 21M12 12a2.400 2.400 0 1 0 0-4.800 2.400 2.400 0 0 0 0 4.800" />
                </svg>
                {v.tn_.area}
              </span>
            </div>
            <div
              style={{
                padding: '28px 26px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              <span
                className="pill"
                style={{ padding: '5px 16px', borderRadius: '18px', fontSize: '15px', fontWeight: '600' }}
              >
                20년 뒤에도
              </span>
              <h3 className="h2" style={{ margin: '14px 0 12px', fontSize: '23px' }}>
                그 자리에 있는 다방
              </h3>
              <p style={{ lineHeight: '1.65' }}>
                영화 ‘라디오 스타’에 나온 청록다방은 지금도 갈 수 있어요. {v.tn_.when}
              </p>
              <a
                className="nm"
                href="#rt"
                onClick={v.tn_.open}
                style={{
                  marginTop: '16px',
                  minHeight: '44px',
                  fontSize: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                자세히 보기
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </article>
          <div className="box">
            {v.now3.map((p, idx) => (
              <article key={idx} className="mini">
                <div className="im th" style={{ backgroundImage: p.bg, backgroundPosition: p.pos }}></div>
                <div style={{ flex: '1', minWidth: '0' }}>
                  <h3>
                    <a className="nm" href="#rt" onClick={p.open} style={{ fontSize: '17px', fontWeight: '500' }}>
                      {p.name}
                    </a>
                  </h3>
                  <p className="sub" style={{ fontSize: '15px' }}>
                    {p.area}
                  </p>
                </div>
                <span className="st">
                  <span className="pill">
                    {p.ok && (
                      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                        <circle cx="9" cy="9" r="8.500" fill="#323870" />
                        <path
                          d="M5.300 9.300 7.900 11.800 12.700 6.600"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="1.800"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                    {p.gone && (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        stroke="#5D6080"
                        strokeWidth="1.600"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <circle cx="9" cy="9" r="7.700" />
                        <path d="M6.300 6.300l5.400 5.400M11.700 6.300l-5.400 5.400" />
                      </svg>
                    )}
                    {p.wait && (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        stroke="#5D6080"
                        strokeWidth="1.600"
                        aria-hidden="true"
                      >
                        <circle cx="9" cy="9" r="7.700" strokeDasharray="2.600 2.200" />
                      </svg>
                    )}
                    {p.stT}
                  </span>
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap">
        <div className="rq">
          <div className="mapi" aria-hidden="true" style={{ backgroundImage: `url(${mapPin})` }}></div>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <h2 className="h2" style={{ fontSize: '23px' }}>
              찾는 작품이 없나요?
            </h2>
            <p>2023년 이후 작품도 요청하면 찾아서 등록해요.</p>
          </div>
          <a href="#rt" className="btn pri" onClick={v.go_request}>
            촬영지 찾기 요청
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12h15M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}
