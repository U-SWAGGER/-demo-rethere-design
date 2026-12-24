import mapPin from '../assets/map-pin.webp';

// 일행 초대 수락
export default function Invite({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '104px', paddingBottom: '40px', textAlign: 'center' }}>
        <div className="mapi_" aria-hidden="true" style={{ backgroundImage: `url(${mapPin})` }}></div>
        <p className="sub" style={{ fontSize: '18px' }}>
          지은 님이 함께 가자고 해요
        </p>
        <h1 className="h1" style={{ margin: '6px 0 10px' }}>
          강릉 겨울 바다
        </h1>
        <p className="sub" style={{ maxWidth: '420px', margin: '0 auto 28px' }}>
          수락하면 일정을 함께 고치고 정산과 메모를 같이 쓸 수 있어요.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
          <button className="btn pri" style={{ minWidth: '160px' }} onClick={v.ivYes}>
            수락하기
          </button>
          <button className="btn sec2" onClick={v.ivNo}>
            다음에 할게요
          </button>
        </div>
        <p className="cap" style={{ marginTop: '18px' }}>
          이 초대는 12월 31일까지 쓸 수 있어요.
        </p>
      </section>
    </>
  );
}
