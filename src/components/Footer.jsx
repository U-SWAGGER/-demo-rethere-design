// 꼬리말
export default function Footer({ v }) {
  if (!v.notMap) return null;
  return (
    <footer className="ftr pl-ftr">
      <div className="wrap">
        <div className="in">
          <span className="logo">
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
          </span>
          {!v.r_place && (
            <nav aria-label="안내">
              <a href="#rt" onClick={v.openRule}>
                확인 기준
              </a>
              <a href="#rt" onClick={v.soon}>
                이용약관
              </a>
              <a href="#rt" onClick={v.soon}>
                개인정보처리방침
              </a>
              <a href="#rt" onClick={v.go_help}>
                고객센터
              </a>
            </nav>
          )}
          <span className="cap">
            {v.r_place
              ? '디자인 시안 · 사진·지도·확인일·방문 기록은 예시입니다'
              : '촬영지 자료: 한국문화정보원 미디어콘텐츠 영상 촬영지 데이터(2022)'}
          </span>
        </div>
      </div>
    </footer>
  );
}
