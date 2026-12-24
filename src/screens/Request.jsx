// 촬영지 찾기 요청
export default function Request({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '48px' }}>
        {v.form && (
          <div className="split">
            <div className="form">
              <h1 className="h1">
                어떤 장면의 장소를
                <br />
                찾아 드릴까요?
              </h1>
              <p className="sub" style={{ margin: '10px 0 28px' }}>
                2023년 이후 작품도 요청하면 찾아서 등록해요.
              </p>
              <div style={{ display: 'grid', gap: '20px' }}>
                <div>
                  <label className="lab" htmlFor="q1">
                    작품 이름
                  </label>
                  <input id="q1" className="fld" value={v.req.t} onChange={v.setRt} placeholder="예: 폭싹 속았수다" />
                </div>
                <div>
                  <label className="lab" htmlFor="q2">
                    회차 <span className="cap">몰라도 돼요</span>
                  </label>
                  <input id="q2" className="fld" value={v.req.e} onChange={v.setRe} placeholder="예: 3화" />
                </div>
                <div>
                  <label className="lab" htmlFor="q3" style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>기억나는 장면</span>
                    <span className="cap">{v.rlen} / 100</span>
                  </label>
                  <textarea
                    id="q3"
                    className="fld"
                    maxLength="100"
                    style={{ height: '120px', padding: '12px 14px', resize: 'vertical', display: 'block' }}
                    onChange={v.setRs}
                    placeholder="예: 유채꽃밭 옆 돌담길을 나란히 걷던 장면"
                    value={v.req.s}
                  />
                </div>
                <div>
                  <label className="lab" htmlFor="q4">
                    참고 링크 <span className="cap">없어도 돼요</span>
                  </label>
                  <input id="q4" className="fld" value={v.req.l} onChange={v.setRl} placeholder="https://" />
                </div>
                {v.bad && (
                  <p role="alert" style={{ fontWeight: '600', color: '#ad2a1d' }}>
                    작품 이름과 기억나는 장면을 적어 주세요.
                  </p>
                )}
                <button className="btn pri" onClick={v.send}>
                  요청 보내기
                </button>
                <p className="cap">
                  작품 장면을 캡처한 사진은 받지 않아요. 누군가 살고 있는 집을 묻는 요청은 등록하지 않아요.
                </p>
              </div>
            </div>
            <aside className="stick">
              <h2 className="h3">이렇게 찾아요</h2>
              <ol style={{ marginTop: '10px' }}>
                <li className="lrow" style={{ minHeight: '76px', alignItems: 'flex-start', padding: '14px 0' }}>
                  <span style={{ width: '24px', flex: 'none', fontWeight: '700', color: '#cf3425' }}>1</span>
                  <span>
                    <strong style={{ display: 'block', fontWeight: '700' }}>요청을 모아요</strong>
                    <span className="sub" style={{ fontSize: '15px' }}>
                      같은 장면을 찾는 요청은 하나로 합쳐요.
                    </span>
                  </span>
                </li>
                <li className="lrow" style={{ minHeight: '76px', alignItems: 'flex-start', padding: '14px 0' }}>
                  <span style={{ width: '24px', flex: 'none', fontWeight: '700', color: '#cf3425' }}>2</span>
                  <span>
                    <strong style={{ display: 'block', fontWeight: '700' }}>후보를 찾아요</strong>
                    <span className="sub" style={{ fontSize: '15px' }}>
                      기사와 공공자료에서 장소를 찾아요.
                    </span>
                  </span>
                </li>
                <li className="lrow" style={{ minHeight: '76px', alignItems: 'flex-start', padding: '14px 0' }}>
                  <span style={{ width: '24px', flex: 'none', fontWeight: '700', color: '#cf3425' }}>3</span>
                  <span>
                    <strong style={{ display: 'block', fontWeight: '700' }}>사람이 확인해요</strong>
                    <span className="sub" style={{ fontSize: '15px' }}>
                      근거가 있는지 운영자가 살펴봐요.
                    </span>
                  </span>
                </li>
                <li className="lrow" style={{ minHeight: '76px', alignItems: 'flex-start', padding: '14px 0' }}>
                  <span style={{ width: '24px', flex: 'none', fontWeight: '700', color: '#cf3425' }}>4</span>
                  <span>
                    <strong style={{ display: 'block', fontWeight: '700' }}>지도에 올려요</strong>
                    <span className="sub" style={{ fontSize: '15px' }}>
                      등록되면 요청한 분께 알려 드려요.
                    </span>
                  </span>
                </li>
              </ol>
            </aside>
          </div>
        )}
        {v.sent && (
          <div style={{ maxWidth: '560px', padding: '40px 0' }}>
            <h1 className="h1">요청을 받았어요</h1>
            <p style={{ margin: '12px 0 24px', fontSize: '18px' }}>‘{v.req.t}’의 장소를 찾으면 알려 드릴게요.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <a href="#rt" className="btn pri" onClick={v.go_works}>
                작품 둘러보기
              </a>
              <button className="btn sec2" onClick={v.again}>
                하나 더 요청하기
              </button>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
