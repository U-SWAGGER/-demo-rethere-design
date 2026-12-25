import googleG from '../assets/google-g.png';

// 화면 위에 뜨는 창과 알림
export default function Dialogs({ v }) {
  return (
    <>
      {v.d_login && (
        <div className="dim">
          <div className="dlg" role="dialog" aria-modal="true" aria-label="로그인">
            <div
              style={{
                marginBottom: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                다녀온 곳을 남기려면
                <br />
                로그인해 주세요
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <p className="sub">찾고 보는 것은 로그인 없이 할 수 있어요. 리뷰, 일정, 저장에만 필요해요.</p>
            <div style={{ marginTop: '20px', display: 'grid', gap: '8px' }}>
              {/* 색, 심볼, 문구는 각 회사의 규칙이라 우리 색으로 바꾸지 않는다 */}
              <button className="lgb" data-w="kakao" onClick={() => v.doLogin('카카오')}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="#000" aria-hidden="true">
                  <path d="M9 .6C4.029.6 0 3.713 0 7.552c0 2.388 1.558 4.493 3.932 5.745l-.999 3.648c-.088.322.28.579.563.392l4.377-2.889c.37.036.745.057 1.127.057 4.97 0 9-3.114 9-6.953S13.97.6 9 .6" />
                </svg>
                카카오 로그인
              </button>
              <button className="lgb" data-w="naver" onClick={() => v.doLogin('네이버')}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="#fff" aria-hidden="true">
                  <path d="M10.85 8.56 4.92 0H0v16h5.15V7.44L11.08 16H16V0h-5.15Z" />
                </svg>
                네이버 로그인
              </button>
              <button className="lgb" data-w="google" onClick={() => v.doLogin('구글')}>
                <img src={googleG} width="18" height="18" alt="" style={{ objectFit: 'contain' }} />
                Google 계정으로 로그인
              </button>
            </div>
            <p className="cap" style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              처음 오셨나요?
              <a href="#rt" className="txt" style={{ fontSize: '15px' }} onClick={v.go_join}>
                가입하기
              </a>
            </p>
          </div>
        </div>
      )}
      {v.d_link && (
        <div className="dim">
          <div className="dlg" role="dialog" aria-modal="true" aria-label="이름과 가입한 사람 잇기">
            <div
              style={{
                marginBottom: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                {v.lkAsk ? `${v.lk}, ${v.lkP} 님이 같은 사람인가요?` : `‘${v.lk}’은 누구인가요?`}
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            {!v.lkAsk && (
              <form onSubmit={v.lkNext}>
                <p className="sub">이름만 적어 둔 사람이 초대를 수락했다면, 일행 가운데 누구인지 골라 주세요.</p>
                <div className="xl" role="radiogroup" aria-label="일행">
                  {v.lkL.map((m) => (
                    <label key={m.n} className="xr lkr">
                      <span className="av">{m.i}</span>
                      <div style={{ paddingLeft: '12px' }}>
                        <strong style={{ fontWeight: '600' }}>{m.n}</strong>
                      </div>
                      <input type="radio" name="lk" checked={m.on} onChange={m.pick} />
                    </label>
                  ))}
                </div>
                <button
                  className="btn pri"
                  type="submit"
                  style={{ width: '100%', marginTop: '20px' }}
                  disabled={!v.lkP}
                >
                  다음
                </button>
              </form>
            )}
            {v.lkAsk && (
              <>
                <p className="sub">이으면 적어 둔 지출과 정산이 {v.lkP} 님에게 옮겨 가요.</p>
                <dl className="lkd">
                  <dt>지출</dt>
                  <dd>{v.lkCost}</dd>
                  <dt>인원</dt>
                  <dd>
                    {v.lkPer}
                    {v.lkPerT && <span className="cap">{v.lkPerT}</span>}
                  </dd>
                </dl>
                <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
                  <button className="btn sec2" style={{ flex: '1' }} onClick={v.lkBack}>
                    다시 고르기
                  </button>
                  <button className="btn pri" style={{ flex: '1' }} onClick={v.lkDo}>
                    같은 사람이에요
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      {v.d_rule && (
        <div className="dim">
          <div className="dlg" role="dialog" aria-modal="true" aria-label="확인 기준">
            <div
              style={{
                marginBottom: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                이렇게 확인해요
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <div style={{ padding: '14px 0', borderTop: '1px solid #d9d2c6', display: 'flex', gap: '14px' }}>
              <span style={{ flex: 'none', width: '24px', paddingTop: '2px' }}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  role="img"
                  aria-label="공식 자료로 확인된 촬영지"
                >
                  <g transform="translate(0 -1.500)">
                    <path
                      d="M3.100 4.100H20.900A1.100 1.100 0 0 1 22 5.200V8.200H2V5.200A1.100 1.100 0 0 1 3.100 4.100Z"
                      fill="#cf3425"
                    />
                    <path d="M7.700 4.100H11L8.900 8.200H5.600ZM14.700 4.100H18L15.900 8.200H12.600Z" fill="#f0d5ce" />
                    <path
                      d="M2 9H22V20.200A2.800 2.800 0 0 1 19.200 23H4.800A2.800 2.800 0 0 1 2 20.200Z"
                      fill="#ad2a1d"
                    />
                    <path
                      d="M8.300 15.900 10.900 18.400 15.700 13.300"
                      stroke="#fff"
                      strokeWidth="2.200"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                </svg>
              </span>
              <div>
                <strong style={{ fontWeight: '700' }}>책 표시</strong>
                <p className="sub" style={{ fontSize: '15px' }}>
                  제작사나 지자체 발표로 확인된 촬영지예요. 작품이 여러 편이면 작품마다 따로 붙어요.
                </p>
              </div>
            </div>
            <div style={{ padding: '14px 0', borderTop: '1px solid #d9d2c6', display: 'flex', gap: '14px' }}>
              <span style={{ flex: 'none', width: '24px', paddingTop: '2px' }}>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <circle cx="9" cy="9" r="8.500" fill="#309543" />
                  <path
                    d="M5.300 9.300 7.900 11.800 12.700 6.600"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.800"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <strong style={{ fontWeight: '700' }}>방문 가능</strong>
                <p className="sub" style={{ fontSize: '15px' }}>
                  다녀온 사람의 응답으로 정하고 마지막 확인일을 함께 적어요.
                </p>
              </div>
            </div>
            <div style={{ padding: '14px 0', borderTop: '1px solid #d9d2c6', display: 'flex', gap: '14px' }}>
              <span style={{ flex: 'none', width: '24px', paddingTop: '2px' }}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="#6d6860"
                  strokeWidth="1.600"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="9" r="7.700" strokeDasharray="2.600 2.200" />
                </svg>
              </span>
              <div>
                <strong style={{ fontWeight: '700' }}>확인 중</strong>
                <p className="sub" style={{ fontSize: '15px' }}>
                  지금 모습을 알려 준 사람이 아직 없어요.
                </p>
              </div>
            </div>
            <div style={{ padding: '14px 0', borderTop: '1px solid #d9d2c6', display: 'flex', gap: '14px' }}>
              <span style={{ flex: 'none', width: '24px', paddingTop: '2px' }}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="#6d6860"
                  strokeWidth="1.600"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="9" r="7.700" />
                  <path d="M5.600 9h6.800" />
                </svg>
              </span>
              <div>
                <strong style={{ fontWeight: '700' }}>방문 불가</strong>
                <p className="sub" style={{ fontSize: '15px' }}>
                  통제 중이거나 사유지라 들어갈 수 없어요.
                </p>
              </div>
            </div>
            <div style={{ padding: '14px 0', borderTop: '1px solid #d9d2c6', display: 'flex', gap: '14px' }}>
              <span style={{ flex: 'none', width: '24px', paddingTop: '2px' }}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="#6d6860"
                  strokeWidth="1.600"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="9" r="7.700" />
                  <path d="M6.300 6.300l5.400 5.400M11.700 6.300l-5.400 5.400" />
                </svg>
              </span>
              <div>
                <strong style={{ fontWeight: '700' }}>없어진 촬영지</strong>
                <p className="sub" style={{ fontSize: '15px' }}>
                  철거되거나 문을 닫아 볼 수 없어요. 기록은 남기고 일정에는 담을 수 없어요.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      {v.d_trip && (
        <div className="dim">
          <div className="dlg" role="dialog" aria-modal="true" aria-label="일정에 담기">
            <div
              style={{
                marginBottom: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                일정에 담기
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            {v.r_place && (
              <>
                {v.trips.map((t, idx) => (
                  <div key={idx} className="lrow" style={{ minHeight: '68px' }}>
                    <span style={{ flex: '1', minWidth: '0' }}>
                      <strong style={{ display: 'block', fontWeight: '700' }}>{t.t}</strong>
                      <span className="cap">
                        {t.d}, {t.n}
                      </span>
                    </span>
                    <button
                      className="btn sec2"
                      style={{ minHeight: '44px', padding: '0 16px', fontSize: '15px' }}
                      onClick={t.tap}
                      aria-pressed={t.on}
                    >
                      {t.a}
                    </button>
                  </div>
                ))}
                <form onSubmit={v.addTrip} style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
                  <input
                    className="fld"
                    aria-label="새 일정 이름"
                    placeholder="새 일정 이름"
                    value={v.tn}
                    onChange={v.setTn}
                  />
                  <button className="btn pri" type="submit">
                    만들기
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
      {v.d_share && (
        <div className="dim">
          <div className="dlg" role="dialog" aria-modal="true" aria-label="여행 공유">
            <div
              style={{
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                여행 공유
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <strong style={{ display: 'block', fontWeight: '600' }}>보기 링크</strong>
            <p className="cap" style={{ margin: '2px 0 12px' }}>
              링크를 받은 사람은 누구나 일정을 볼 수 있고, 보낸 뒤에는 끌 수 없어요. 정산과 메모는 보이지 않아요.
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input className="fld" readOnly aria-label="보기 링크" value={v.shL} ref={v.shRef} />
              <button className="btn pri" onClick={v.shCopy}>
                복사
              </button>
            </div>
            <a href="#rt" className="txt" style={{ margin: '6px 0 10px', fontSize: '15px' }} onClick={v.shView}>
              받은 사람에게 보이는 화면
            </a>
            <div className="lrow" style={{ borderTop: '1px solid #d9d2c6' }}>
              <span style={{ flex: '1' }}>링크 대신 그림으로 보내기</span>
              <button
                className="btn sec2"
                style={{ minHeight: '44px', padding: '0 16px', fontSize: '15px' }}
                onClick={v.openImg}
              >
                이미지로 저장
              </button>
            </div>
            <div className="lrow" style={{ borderBottom: '0' }}>
              <span style={{ flex: '1' }}>함께 고칠 사람 부르기</span>
              <button
                className="btn sec2"
                style={{ minHeight: '44px', padding: '0 16px', fontSize: '15px' }}
                onClick={v.openInv}
              >
                일행 초대
              </button>
            </div>
          </div>
        </div>
      )}
      {v.d_inv && (
        <div className="dim">
          <div className="dlg" role="dialog" aria-modal="true" aria-label="일행 초대">
            <div
              style={{
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                일행 초대
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <p className="sub">수락하면 일정을 함께 고치고 정산과 메모를 같이 써요.</p>
            <h3 className="lab" style={{ margin: '18px 0 0' }}>
              친구
            </h3>
            {v.ivL.map((f, idx) => (
              <div key={idx} className="lrow">
                <span className="av">{f.i}</span>
                <strong style={{ flex: '1', fontWeight: '600' }}>{f.n}</strong>
                <button
                  className="btn sec2"
                  style={{ minHeight: '44px', padding: '0 16px', fontSize: '15px' }}
                  onClick={f.tap}
                  disabled={f.off}
                >
                  {f.b}
                </button>
              </div>
            ))}
            {v.ivNone && (
              <p className="cap" style={{ padding: '12px 0' }}>
                부를 수 있는 친구가 없어요.
              </p>
            )}
            <div style={{ marginTop: '20px', display: 'grid', gap: '8px' }}>
              <button className="btn pri" onClick={v.ivKakao}>
                카카오톡으로 초대
              </button>
              <button className="btn sec2" onClick={v.ivCopy}>
                초대 링크 복사
              </button>
            </div>
            <p className="cap" style={{ marginTop: '10px' }}>
              초대 링크는 7일 뒤에 끝나요. 누가 들어왔는지 알려 드려요.
            </p>
          </div>
        </div>
      )}
      {v.d_img && (
        <div className="dim">
          <div className="dlg" role="dialog" aria-modal="true" aria-label="이미지로 저장">
            <div
              style={{
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                이미지로 저장
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <div className="imc">
              <p className="imt">{v.tp.t}</p>
              <p className="cap">{v.tp.d}</p>
              {v.imL.map((d, idx) => (
                <div key={idx} style={{ marginTop: '16px' }}>
                  <strong style={{ fontWeight: '700' }}>{d.label}</strong>
                  <span className="cap" style={{ marginLeft: '8px' }}>
                    {d.date}
                  </span>
                  <p>{d.p}</p>
                </div>
              ))}
              <p className="logo" style={{ marginTop: '18px', fontSize: '18px', lineHeight: '1.4' }}>
                Re:There
              </p>
            </div>
            <button className="btn pri" style={{ width: '100%', marginTop: '16px' }} onClick={v.imSave}>
              저장하기
            </button>
            <p className="cap" style={{ marginTop: '10px' }}>
              날짜별 장소만 담아요. 정산과 메모는 넣지 않아요.
            </p>
          </div>
        </div>
      )}
      {v.d_take && (
        <div className="dim">
          <form
            className="dlg"
            role="dialog"
            aria-modal="true"
            aria-label="내 일정으로 담기"
            onSubmit={v.tkSave}
            noValidate
          >
            <div
              style={{
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                언제 떠나나요?
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <p className="sub">장소와 순서만 가져와요. 담은 일정을 고쳐도 원래 일정은 바뀌지 않아요.</p>
            <label className="lab" htmlFor="tkd" style={{ marginTop: '18px' }}>
              가는 날
            </label>
            <input id="tkd" type="date" className="fld" aria-invalid={v.tkB} value={v.tkD} onChange={v.setTkD} />
            {v.tkErr && (
              <p role="alert" style={{ marginTop: '10px', fontSize: '15px', fontWeight: '600', color: '#ad2a1d' }}>
                가는 날을 골라 주세요.
              </p>
            )}
            <button className="btn pri" type="submit" style={{ width: '100%', marginTop: '18px' }}>
              담기
            </button>
          </form>
        </div>
      )}
      {v.d_off && (
        <div className="dim">
          <div className="dlg" role="alertdialog" aria-modal="true" aria-label="휴무일 안내">
            <div
              style={{
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                그날은 쉬는 날이에요
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <p>{v.ofT}</p>
            <p className="cap" style={{ marginTop: '6px' }}>
              쉬는 날은 바뀔 수 있으니 가기 전에 한 번 더 확인해 주세요.
            </p>
            <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
              <button className="btn pri" style={{ flex: '1' }} onClick={v.closeDlg}>
                다른 날 고르기
              </button>
              <button className="btn sec2" style={{ flex: '1' }} onClick={v.ofGo}>
                그래도 넣기
              </button>
            </div>
          </div>
        </div>
      )}
      {v.d_list && (
        <div className="dim">
          <div className="dlg" role="dialog" aria-modal="true" aria-label="목록">
            <div
              style={{
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                목록
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            {v.liL.map((l, idx) => (
              <button
                key={idx}
                className="agr"
                style={{ width: '100%', borderTop: '1px solid #d9d2c6' }}
                role="checkbox"
                aria-checked={l.on}
                onClick={l.tap}
              >
                <span className="ck" data-on={l.on}>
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
                    <path d="M6 12.500l4 4 8-9" />
                  </svg>
                </span>
                <span style={{ flex: '1' }}>{l.t}</span>
                <span className="cap">{l.n}</span>
              </button>
            ))}
            <form style={{ marginTop: '14px', display: 'flex', gap: '8px' }} onSubmit={v.liAdd}>
              <input
                className="fld"
                aria-label="새 목록 이름"
                maxLength="20"
                autoComplete="off"
                value={v.liN}
                onChange={v.setLiN}
                placeholder="예: 주말 강릉 갈 곳"
              />
              <button className="btn pri" type="submit">
                만들기
              </button>
            </form>
          </div>
        </div>
      )}
      {v.d_report && (
        <div className="dim">
          <div className="dlg" role="dialog" aria-modal="true" aria-label="신고하기">
            <div
              style={{
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                무엇이 문제인가요?
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <div className="chips">
              {v.rpC.map((c, idx) => (
                <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                  {c.label}
                </button>
              ))}
            </div>
            <button
              className="btn pri"
              style={{ width: '100%', marginTop: '20px' }}
              onClick={v.rpSend}
              disabled={v.rpNo}
            >
              신고 보내기
            </button>
            <p className="cap" style={{ marginTop: '10px' }}>
              운영자가 살펴보고 문제가 있으면 숨겨요.
            </p>
          </div>
        </div>
      )}
      {v.d_fix && (
        <div className="dim">
          <div className="dlg" role="dialog" aria-modal="true" aria-label="정보 고치기 요청">
            <div
              style={{
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                무엇이 다른가요?
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <div className="chips">
              {v.fxC.map((c, idx) => (
                <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                  {c.label}
                </button>
              ))}
            </div>
            <label className="lab" htmlFor="fxt" style={{ marginTop: '18px' }}>
              자세히 알려 주세요 <span className="cap">선택</span>
            </label>
            <textarea
              id="fxt"
              className="fld"
              maxLength="200"
              style={{ height: '104px', padding: '12px 14px', resize: 'vertical', display: 'block' }}
              value={v.fxt}
              onChange={v.setFxt}
              placeholder="예: 입구가 뒤쪽으로 바뀌었어요"
            ></textarea>
            <button
              className="btn pri"
              style={{ width: '100%', marginTop: '16px' }}
              onClick={v.fxSend}
              disabled={v.fxNo}
            >
              알려 주기
            </button>
            <p className="cap" style={{ marginTop: '10px' }}>
              직접 다녀왔다면 리뷰로 남겨 주세요. 마지막 확인일이 바뀌어요.
            </p>
          </div>
        </div>
      )}
      {v.d_del && (
        <div className="dim">
          <div className="dlg" role="alertdialog" aria-modal="true" aria-label="여행 지우기">
            <div
              style={{
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                여행을 지울까요?
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <p className="sub">일행 모두에게서 정산과 메모가 사라져요. 30일 안에는 되살릴 수 있어요.</p>
            <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
              <button className="btn pri" style={{ flex: '1' }} onClick={v.doDel}>
                지우기
              </button>
              <button className="btn sec2" style={{ flex: '1' }} onClick={v.closeDlg}>
                그대로 두기
              </button>
            </div>
          </div>
        </div>
      )}
      {v.d_quit && (
        <div className="dim">
          <div className="dlg" role="alertdialog" aria-modal="true" aria-label="회원 탈퇴">
            <div
              style={{
                marginBottom: '14px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <h2 className="h2" style={{ fontSize: '23px' }}>
                정말 떠나시나요?
              </h2>
              <button
                className="ib"
                style={{ flex: 'none', margin: '-6px -8px 0 0' }}
                onClick={v.closeDlg}
                aria-label="닫기"
              >
                <svg
                  width="22"
                  height="22"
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
            </div>
            <p className="sub">
              리뷰와 기록, 저장한 곳, 혼자 쓰던 여행이 지워지고 되돌릴 수 없어요. 함께 쓴 정산에는 ‘탈퇴한 일행’으로
              남아요.
            </p>
            <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
              <button className="btn pri" style={{ flex: '1' }} onClick={v.closeDlg}>
                계속 쓰기
              </button>
              <button className="btn sec2" style={{ flex: '1' }} onClick={v.doQuit}>
                탈퇴하기
              </button>
            </div>
          </div>
        </div>
      )}
      {v.hasToast && (
        <div className="tw">
          <div className="toast" role="status">
            {v.toast}
          </div>
        </div>
      )}
    </>
  );
}
