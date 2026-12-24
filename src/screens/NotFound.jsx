import mapPin from '../assets/map-pin.webp';

// 없는 화면
export default function NotFound({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '96px', paddingBottom: '40px', textAlign: 'center' }}>
        <div className="mapi_" aria-hidden="true" style={{ backgroundImage: `url(${mapPin})` }}></div>
        <h1 className="h1">찾는 화면이 없어요</h1>
        <p className="sub" style={{ margin: '10px 0 28px' }}>
          주소가 바뀌었거나 지워진 화면이에요.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
          <a href="#rt" className="btn pri" onClick={v.go_home}>
            첫 화면으로
          </a>
          <a href="#rt" className="btn sec2" onClick={v.go_map}>
            지도에서 찾기
          </a>
        </div>
      </section>
    </>
  );
}
