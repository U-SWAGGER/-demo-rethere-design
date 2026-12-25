// 지도 자리. 이용자가 동의하기 전에는 children(지도)을 그리지 않는다
// v.mc: '' 처음, 'no' 동의하지 않음, 'fail' 불러오지 못함, 'ok' 지도
export default function MapBox({ v, className, children, ...rest }) {
  if (v.mc === 'ok')
    return (
      <div className={className} ref={v.boxRef} {...rest}>
        {children}
      </div>
    );
  return (
    <div className={className + ' mpw'} {...rest}>
      <div className="mpg" data-k={v.mc} role={v.mc === 'fail' ? 'alert' : undefined}>
        {v.mc === '' && (
          <>
            <strong>네이버 지도로 위치를 보여 드려요</strong>
            <p>
              지도를 열면 IP 주소, 브라우저 정보, 지도에서 본 위치 같은 이용 정보가 네이버에 전달돼요. 동의하지 않아도
              장소 정보는 모두 볼 수 있어요.
            </p>
            <div>
              <button className="btn pri" onClick={v.mcYes}>
                동의하고 지도 보기
              </button>
              <button className="btn sec2" onClick={v.mcNo}>
                지도 없이 보기
              </button>
            </div>
          </>
        )}
        {v.mc === 'no' && (
          <>
            <strong>지도 없이 보고 있어요</strong>
            <p>지도를 열면 이용 정보가 네이버에 전달돼요.</p>
            <div>
              <button className="btn sec2" onClick={v.mcYes}>
                동의하고 지도 보기
              </button>
            </div>
          </>
        )}
        {v.mc === 'fail' && (
          <>
            <strong>지도를 불러오지 못했어요</strong>
            <p>인터넷 연결을 확인하고 다시 시도해 주세요. 장소 정보는 그대로 볼 수 있어요.</p>
            <div>
              <button className="btn sec2" onClick={v.mcYes}>
                다시 불러오기
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
