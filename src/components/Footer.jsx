import Logo from './Logo.jsx';

// 꼬리말
export default function Footer({ v }) {
  if (!v.notMap) return null;
  return (
    <footer className="ftr pl-ftr">
      <div className="wrap">
        <div className="in">
          <span className="logo">
            <Logo />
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
