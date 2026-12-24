// 꼬리말
export default function Footer({ v }) {
  return (
    <>
      {v.notMap && (
        <footer className="ftr">
          <div className="wrap">
            <div className="in">
              <span className="logo">Re:There</span>
              <span className="cap">© 2026 Re:There</span>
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
            </div>
            <p className="cap">촬영지 자료: 한국문화정보원 미디어콘텐츠 영상 촬영지 데이터(2022)</p>
          </div>
        </footer>
      )}
    </>
  );
}
