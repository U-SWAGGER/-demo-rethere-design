// 머리말. 운영 화면은 다른 머리말을 쓴다
export default function Header({ v }) {
  const map = (
    <a href="#rt" onClick={v.go_map} aria-current={v.c_map}>
      지도
    </a>
  );
  const works = (
    <a href="#rt" onClick={v.go_works} aria-current={v.c_works}>
      작품
    </a>
  );
  return (
    <>
      {v.r_admin && (
        <header className="hdr" data-on="true">
          <div className="wrap">
            <a href="#rt" className="logo" onClick={v.go_home}>
              Re:There
            </a>
            <strong style={{ fontWeight: '600' }}>운영</strong>
            <span className="sub" style={{ marginLeft: 'auto' }}>
              {v.nmT}
            </span>
          </div>
        </header>
      )}
      <header className="hdr" data-on={v.scr} data-ad={v.isAd}>
        <div className="wrap">
          <a href="#rt" className="logo" onClick={v.go_home} aria-label="Re:There 다시 그곳에. 첫 화면">
            Re:There
            <svg
              className="pl-back"
              width="30"
              height="30"
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.200"
              aria-hidden="true"
            >
              <path d="M12 5 4 13l8 8M5 13h14c6 0 9 4 9 11" />
            </svg>
            <span>장면 채집소</span>
          </a>
          <nav className="nav" aria-label="주 메뉴">
            {works}
            {map}
            <a href="#rt" onClick={v.go_records} aria-current={v.c_rec}>
              내 기록
            </a>
          </nav>
          <div className="hdr-r">
            {v.notHome && (
              <a href="#rt" className="hs" onClick={v.go_search} aria-label="작품이나 장소 찾기">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 18.200a7.200 7.200 0 1 0 0-14.400 7.200 7.200 0 0 0 0 14.400M16.300 16.300 20.500 20.500" />
                </svg>
                <span>작품·장소 검색</span>
              </a>
            )}
            {v.user && (
              <a
                href="#rt"
                className={v.r_place ? 'ib bel off' : 'ib bel'}
                onClick={v.go_noti}
                aria-label={v.bellL}
                style={{ color: '#211e1c' }}
              >
                <svg
                  width="21"
                  height="21"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 16.500V10.800a6 6 0 0 1 12 0v5.700l1.500 1.800h-15ZM10 20.800h4" />
                </svg>
                {v.ntNew && <i />}
              </a>
            )}
            {v.guest && (
              <button className="btn sec2 lgn" style={{ fontSize: '15px' }} onClick={v.openLogin}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.800"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6" />
                </svg>
                로그인
              </button>
            )}
            {v.user && (
              <a
                href="#rt"
                className="btn sec2 lgn"
                onClick={v.go_me}
                aria-current={v.c_me}
                style={{ fontSize: '15px' }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.800"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6" />
                </svg>
                {v.nmT}
                <svg
                  className="pl-chev"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="m5 9 7 7 7-7" />
                </svg>
              </a>
            )}
            <button className="ib burger" onClick={v.togMenu} aria-expanded={v.menu} aria-label={v.burgerL}>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
        {v.menu && (
          <nav className="mnav" aria-label="메뉴">
            <a href="#rt" onClick={v.go_map} aria-current={v.c_map}>
              지도
            </a>
            <a href="#rt" onClick={v.go_works} aria-current={v.c_works}>
              작품
            </a>
            <a href="#rt" onClick={v.go_records} aria-current={v.c_rec}>
              내 기록
            </a>
            <a href="#rt" onClick={v.go_search}>
              찾기
            </a>
            <a href="#rt" onClick={v.go_request}>
              촬영지 찾기 요청
            </a>
            {v.guest && (
              <button className="btn pri" style={{ width: '100%', marginTop: '18px' }} onClick={v.openLogin}>
                로그인
              </button>
            )}
            {v.user && (
              <>
                <a href="#rt" onClick={v.go_me} aria-current={v.c_me}>
                  내 정보
                </a>
                <a href="#rt" onClick={v.go_friends} aria-current={v.c_fr}>
                  친구
                </a>
                <button className="btn sec2" style={{ width: '100%', marginTop: '18px' }} onClick={v.logout}>
                  로그아웃
                </button>
              </>
            )}
          </nav>
        )}
      </header>
    </>
  );
}
