// 알림함
export default function Notifications({ v }) {
  return (
    <>
      <section className="wrap" style={{ paddingTop: '48px', maxWidth: '816px' }}>
        <div className="row" style={{ justifyContent: 'space-between', gap: '16px' }}>
          <h1 className="h1">알림</h1>
          {v.ntNew && (
            <button className="txt" onClick={v.ntAll}>
              모두 읽음
            </button>
          )}
        </div>
        {v.ntG.map((g, idx) => (
          <section key={idx} style={{ marginTop: '32px' }}>
            <h2 className="h2" style={{ fontSize: '23px', marginBottom: '10px' }}>
              {g.t}
            </h2>
            {g.l.map((x, idx) => (
              <a key={idx} href="#rt" className="ntr" onClick={x.open}>
                <span className="ntd" data-on={x.on}></span>
                <span style={{ flex: '1', minWidth: '0' }}>
                  <strong style={{ display: 'block', fontWeight: '600' }}>{x.t}</strong>
                  <span className="sub" style={{ fontSize: '15px' }}>
                    {x.s}
                  </span>
                </span>
                <span className="cap" style={{ flex: 'none' }}>
                  {x.d}
                </span>
              </a>
            ))}
          </section>
        ))}
      </section>
    </>
  );
}
