// 여행 상세: 일정, 정산과 메시지, 일행과 메모
export default function Trip({ v }) {
  return (
    <>
      <nav className="crumb wrap" aria-label="지금 위치">
        <a href="#rt" onClick={v.go_tripL}>
          여행 일정
        </a>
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
          <path d="M9.500 5.500 16 12l-6.500 6.500" />
        </svg>
        <span>{v.tp.t}</span>
      </nav>
      <section className="wrap">
        <div className="row" style={{ flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px 24px' }}>
          <div>
            <h1 className="h1">{v.tp.t}</h1>
            <p className="sub" style={{ marginTop: '6px' }}>
              {v.tp.d}, {v.tp.n}
            </p>
            {v.tpWho && (
              <p className="cap" style={{ marginTop: '4px' }}>
                {v.tpWhoT}
              </p>
            )}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button className="btn sec2" onClick={v.tpEdit}>
              여행 고치기
            </button>
            <button className="btn sec2" onClick={v.openShare}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 15V3.800M7.800 7.800 12 3.600l4.200 4.200M6.500 11.500h-1v8.500h13v-8.500h-1" />
              </svg>
              여행 공유
            </button>
          </div>
        </div>
        <div className="tabs">
          {v.tpTabs.map((c, idx) => (
            <button key={idx} onClick={c.pick} aria-pressed={c.on} style={{ borderColor: c.ln, color: c.fg }}>
              {c.label}
            </button>
          ))}
        </div>
        {v.tt_plan && (
          <div className="split plg">
            <div>
              {v.tpGone && (
                <div className="und" style={{ margin: '0 0 24px', padding: '12px 20px' }} role="status">
                  <span style={{ minWidth: '0' }}>
                    <strong style={{ fontWeight: '700' }}>{v.tpGoneT}</strong>
                    <span style={{ display: 'block' }}>일정에서 빼고 가까운 곳을 넣어 보세요.</span>
                  </span>
                  <button className="txt" style={{ flex: 'none', fontSize: '15px' }} onClick={v.tpGoneDrop}>
                    일정에서 빼기
                  </button>
                </div>
              )}
              {v.dayL.map((d, idx) => (
                <section key={idx} className="dy">
                  <div className="dyh">
                    <h2 className="h2" style={{ fontSize: '23px' }}>
                      {d.label}
                    </h2>
                    <span className="sub" style={{ fontSize: '15px' }}>
                      {d.date}
                    </span>
                  </div>
                  <ol className="pl">
                    {d.rows.map((x, idx) => (
                      <li key={idx} data-s={x.st}>
                        <span className="tmm">{x.tmT}</span>
                        <div className="plb">
                          {x.view && (
                            <div className="plr">
                              {x.isP && (
                                <div
                                  className="im plt"
                                  style={{ backgroundImage: x.bg, backgroundPosition: x.pos, filter: x.gray }}
                                ></div>
                              )}
                              <div style={{ flex: '1', minWidth: '0' }}>
                                {x.isP && (
                                  <>
                                    <a className="pln" href="#rt" onClick={x.open}>
                                      {x.n}
                                    </a>
                                    <span className="st" style={{ display: 'flex', flexWrap: 'wrap' }}>
                                      <span className="pill">
                                        {x.ok && (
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
                                        )}
                                        {x.gone && (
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
                                        )}
                                        {x.wait && (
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
                                        )}
                                        {x.stT}
                                      </span>
                                      <span className="cap" style={{ fontWeight: '500' }}>
                                        {x.when}
                                      </span>
                                    </span>
                                  </>
                                )}
                                {x.isT && <strong className="pln">{x.n}</strong>}
                                {x.hasMemo && <p style={{ marginTop: '4px', fontSize: '15px' }}>{x.memo}</p>}
                              </div>
                              <button className="ib" onClick={x.edit} aria-label={x.eL}>
                                <svg
                                  width="20"
                                  height="20"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.8"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M4.500 19.500l.9-4L16 4.900a1.900 1.900 0 0 1 2.700 0l.4.4a1.900 1.900 0 0 1 0 2.700L8.500 18.600ZM14 7l3 3" />
                                </svg>
                              </button>
                            </div>
                          )}
                          {x.ed && (
                            <form className="xed" style={{ paddingTop: '0' }} onSubmit={v.peSave}>
                              <strong className="pln">{x.n}</strong>
                              <div className="xop">
                                <div>
                                  <label className="lab" htmlFor="pet">
                                    시간 <span className="cap">선택</span>
                                  </label>
                                  <input id="pet" type="time" className="fld" value={v.pe.tm} onChange={v.pe.setT} />
                                </div>
                                <div>
                                  <label className="lab" htmlFor="ped">
                                    날짜
                                  </label>
                                  <select
                                    id="ped"
                                    className="sel"
                                    style={{ width: '100%', height: '48px' }}
                                    value={v.pe.day}
                                    onChange={v.pe.setD}
                                  >
                                    {v.dayO.map((o, idx) => (
                                      <option key={idx} value={o.v}>
                                        {o.t}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div className="w">
                                  <label className="lab" htmlFor="pem">
                                    메모 <span className="cap">선택</span>
                                  </label>
                                  <input
                                    id="pem"
                                    className="fld"
                                    maxLength="60"
                                    autoComplete="off"
                                    value={v.pe.memo}
                                    onChange={v.pe.setM}
                                    placeholder="예: 표 먼저 끊기"
                                  />
                                </div>
                              </div>
                              <div style={{ display: 'flex', gap: '8px' }}>
                                <button className="btn sec2" type="submit">
                                  저장
                                </button>
                                <button className="txt" type="button" style={{ padding: '0 14px' }} onClick={v.peOff}>
                                  취소
                                </button>
                                <button className="txt" type="button" style={{ marginLeft: 'auto' }} onClick={x.drop}>
                                  일정에서 빼기
                                </button>
                              </div>
                            </form>
                          )}
                          {x.hasGap && <p className="cap plgap">{x.gap}</p>}
                        </div>
                      </li>
                    ))}
                  </ol>
                  {d.none && (
                    <p className="sub" style={{ padding: '18px 0' }}>
                      아직 비어 있어요.
                    </p>
                  )}
                  {d.shut && (
                    <button className="btn sec2" style={{ marginTop: '14px' }} onClick={d.add}>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      {d.addT}
                    </button>
                  )}
                  {d.adding && (
                    <form className="box paf" onSubmit={v.paSave}>
                      <div className="paf1">
                        <div>
                          <label className="lab" htmlFor="pan">
                            할 일이나 장소
                          </label>
                          <input
                            id="pan"
                            className="fld"
                            maxLength="30"
                            autoComplete="off"
                            value={v.pa.n}
                            onChange={v.pa.setN}
                            placeholder="예: 점심"
                          />
                        </div>
                        <div>
                          <label className="lab" htmlFor="pat">
                            시간 <span className="cap">선택</span>
                          </label>
                          <input id="pat" type="time" className="fld" value={v.pa.tm} onChange={v.pa.setT} />
                        </div>
                      </div>
                      {v.paPick && (
                        <div>
                          <span className="lab">저장한 곳에서 고르기</span>
                          <div className="chips">
                            {v.paL.map((c, idx) => (
                              <button key={idx} type="button" className="chip" onClick={c.pick}>
                                {c.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                      {v.paErr && (
                        <p role="alert" style={{ fontSize: '15px', fontWeight: '600', color: '#ad2a1d' }}>
                          할 일이나 장소를 적어 주세요.
                        </p>
                      )}
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button className="btn sec2" type="submit">
                          추가
                        </button>
                        <button className="txt" type="button" style={{ padding: '0 14px' }} onClick={v.paOff}>
                          닫기
                        </button>
                      </div>
                    </form>
                  )}
                </section>
              ))}
              {v.hasRest && (
                <section className="dy">
                  <div className="dyh">
                    <h2 className="h2" style={{ fontSize: '23px' }}>
                      날짜를 안 정한 곳
                    </h2>
                  </div>
                  {v.rest.map((x, idx) => (
                    <div key={idx} className="lrow">
                      <span className="lt" style={{ flex: '1', fontWeight: '600' }}>
                        {x.n}
                      </span>
                      {x.to.map((o, idx) => (
                        <button key={idx} className="chip" onClick={o.pick}>
                          {o.label}
                        </button>
                      ))}
                    </div>
                  ))}
                </section>
              )}
            </div>
            <aside className="stick">
              <div className="box" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                  <h2 className="h3">가는 순서</h2>
                  <div className="chips">
                    {v.mdC.map((c, idx) => (
                      <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rmap" role="img" aria-label={v.rm.lab}>
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                    <polyline
                      points={v.rm.pts}
                      fill="none"
                      stroke="#cf3425"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  {v.rm.pins.map((n, idx) => (
                    <span key={idx} className="rp" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
                      <b>{n.k}</b>
                      {n.n}
                    </span>
                  ))}
                </div>
                <p className="cap" style={{ marginTop: '10px' }}>
                  {v.rm.note}
                </p>
              </div>
            </aside>
          </div>
        )}
        {v.tt_mem && (
          <div className="tpg">
            <section className="box tpb">
              <div className="head" style={{ marginBottom: '8px' }}>
                <h2 className="h2" style={{ fontSize: '23px', flex: '1' }}>
                  함께 가는 사람
                </h2>
                <button className="btn sec2" onClick={v.openInv}>
                  일행 초대
                </button>
              </div>
              <ul className="xl" style={{ marginTop: '0' }}>
                {v.mmL.map((m, idx) => (
                  <li key={idx} className="xr">
                    <span className="av" data-g={m.ghost}>
                      {m.i}
                    </span>
                    <div style={{ paddingLeft: '12px' }}>
                      <strong style={{ fontWeight: '600' }}>{m.n}</strong>
                      <span className="cap" style={{ display: 'block' }}>
                        {m.r}
                      </span>
                    </div>
                    {m.canF && (
                      <button className="txt" style={{ fontSize: '15px' }} onClick={m.addF}>
                        친구 추가
                      </button>
                    )}
                    {m.canL && (
                      <button
                        className="txt"
                        style={{ fontSize: '15px' }}
                        onClick={m.link}
                        aria-label={m.n + ', 가입한 사람과 잇기'}
                      >
                        가입한 사람과 잇기
                      </button>
                    )}
                    {m.canX && (
                      <button className="ib" onClick={m.out} aria-label={m.oL}>
                        <svg
                          width="20"
                          height="20"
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
                    )}
                  </li>
                ))}
              </ul>
              {v.mmG && (
                <p className="cap" style={{ marginTop: '10px' }}>
                  이름만 적은 사람이 가입해서 들어오면, 여행을 만든 사람이 두 이름을 이어 줄 수 있어요.
                </p>
              )}
              <form onSubmit={v.mmAdd} style={{ marginTop: '16px' }}>
                <label className="lab" htmlFor="mmn">
                  가입하지 않은 사람
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    id="mmn"
                    className="fld"
                    maxLength="12"
                    autoComplete="off"
                    value={v.mmN}
                    onChange={v.setMmN}
                    placeholder="이름만 적기"
                  />
                  <button className="btn sec2" type="submit">
                    더하기
                  </button>
                </div>
                <p className="cap" style={{ marginTop: '8px' }}>
                  정산할 때 인원으로 함께 세요. 이 사람은 여행을 볼 수 없어요.
                </p>
              </form>
            </section>
            <section className="box tpb">
              <h2 className="h2" style={{ fontSize: '23px' }}>
                함께 쓰는 메모
              </h2>
              <ul className="xl">
                {v.noL.map((o, idx) => (
                  <li key={idx} className="xr" style={{ minHeight: '60px' }}>
                    <button className="agr" role="checkbox" aria-checked={o.on} onClick={o.tap}>
                      <span className="ck" data-on={o.on}>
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
                      <span>
                        <span style={{ textDecoration: o.deco, color: o.fg }}>{o.t}</span>
                        <span className="cap" style={{ display: 'block' }}>
                          {o.by}
                        </span>
                      </span>
                    </button>
                    <button className="ib" onClick={o.del} aria-label={o.dL}>
                      <svg
                        width="20"
                        height="20"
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
                  </li>
                ))}
              </ul>
              <form onSubmit={v.noAdd} style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
                <input
                  className="fld"
                  aria-label="새 메모"
                  maxLength="60"
                  autoComplete="off"
                  value={v.noN}
                  onChange={v.setNoN}
                  placeholder="예: 우산 챙기기"
                />
                <button className="btn sec2" type="submit">
                  더하기
                </button>
              </form>
              <p className="cap" style={{ marginTop: '8px' }}>
                일행 모두가 보고 고칠 수 있어요.
              </p>
            </section>
          </div>
        )}
        {v.tt_cost && (
          <div className="tpg">
            <section className="box tpb" aria-labelledby="xh">
              <h2 className="h2" id="xh">
                여행 정산
              </h2>
              <div aria-live="polite">
                <p className="tot">
                  <b>{v.xT}</b>
                  <span>원</span>
                </p>
                <p className="cap">{v.xN}</p>
              </div>
              <form onSubmit={v.xAdd} noValidate>
                <div className="xin">
                  <div>
                    <label className="lab" htmlFor="xn">
                      지출 항목
                    </label>
                    <input
                      id="xn"
                      aria-invalid={v.xf.bn}
                      ref={v.xRef}
                      className="fld"
                      maxLength="30"
                      autoComplete="off"
                      value={v.xf.n}
                      onChange={v.xf.setN}
                      placeholder="예: 점심"
                    />
                  </div>
                  <div>
                    <label className="lab" htmlFor="xa">
                      금액
                    </label>
                    <span className="won">
                      <input
                        id="xa"
                        aria-invalid={v.xf.ba}
                        className="fld"
                        inputMode="numeric"
                        autoComplete="off"
                        value={v.xf.a}
                        onChange={v.xf.setA}
                        placeholder="0"
                      />
                      <i aria-hidden="true">원</i>
                    </span>
                  </div>
                  <button className="btn sec2" type="submit">
                    추가
                  </button>
                </div>
                {v.xErr && (
                  <p role="alert" style={{ marginTop: '10px', fontSize: '15px', fontWeight: '600', color: '#ad2a1d' }}>
                    {v.xErrT}
                  </p>
                )}
                <button
                  type="button"
                  className="txt"
                  style={{ marginTop: '6px', fontSize: '15px' }}
                  onClick={v.xMore}
                  aria-expanded={v.xo}
                >
                  결제자, 날짜, 메모도 적기
                  <span style={{ display: 'flex', transform: v.xoR }}>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 9.500l6 6 6-6" />
                    </svg>
                  </span>
                </button>
                {v.xo && (
                  <div style={{ padding: '6px 0 12px' }}>
                    <div className="xop">
                      <div>
                        <label className="lab" htmlFor="xo_w">
                          결제자 <span className="cap">선택</span>
                        </label>
                        <input
                          id="xo_w"
                          className="fld"
                          maxLength="20"
                          autoComplete="off"
                          list="xwho"
                          value={v.xf.who}
                          onChange={v.xf.setW}
                          placeholder="예: 지은"
                        />
                      </div>
                      <div>
                        <label className="lab" htmlFor="xo_d">
                          날짜 <span className="cap">선택</span>
                        </label>
                        <input id="xo_d" type="date" className="fld" value={v.xf.d} onChange={v.xf.setD} />
                      </div>
                      <div className="w">
                        <label className="lab" htmlFor="xo_m">
                          메모 <span className="cap">선택</span>
                        </label>
                        <input
                          id="xo_m"
                          className="fld"
                          maxLength="60"
                          autoComplete="off"
                          value={v.xf.m}
                          onChange={v.xf.setM}
                          placeholder="예: 조식 포함"
                        />
                      </div>
                    </div>
                  </div>
                )}
                <datalist id="xwho">
                  {v.xWho.map((w, idx) => (
                    <option key={idx} value={w}></option>
                  ))}
                </datalist>
              </form>
              {v.xHas && (
                <ul className="xl">
                  {v.xL.map((x, idx) => (
                    <li key={idx}>
                      {x.view && (
                        <div className="xr">
                          <div>
                            <strong style={{ fontWeight: '600' }}>{x.n}</strong>
                            {x.hasS && (
                              <span className="cap" style={{ display: 'block' }}>
                                {x.s}
                              </span>
                            )}
                          </div>
                          <b>{x.at}원</b>
                          <button className="ib" onClick={x.edit} aria-label={x.eL}>
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M4.500 19.500l.9-4L16 4.900a1.900 1.900 0 0 1 2.700 0l.4.4a1.900 1.900 0 0 1 0 2.700L8.500 18.600ZM14 7l3 3" />
                            </svg>
                          </button>
                          <button className="ib" onClick={x.del} aria-label={x.dL}>
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M5 7h14M9.500 7V4.800h5V7M7 7l.8 12.200h8.400L17 7M10.300 10.500v5.500M13.700 10.500v5.500" />
                            </svg>
                          </button>
                        </div>
                      )}
                      {x.ed && (
                        <form className="xed" onSubmit={v.xSave} noValidate>
                          <div className="xop">
                            <div>
                              <label className="lab" htmlFor="xen">
                                지출 항목
                              </label>
                              <input
                                id="xen"
                                aria-invalid={v.xe.bn}
                                className="fld"
                                maxLength="30"
                                autoComplete="off"
                                value={v.xe.n}
                                onChange={v.xe.setN}
                              />
                            </div>
                            <div>
                              <label className="lab" htmlFor="xea">
                                금액
                              </label>
                              <span className="won">
                                <input
                                  id="xea"
                                  aria-invalid={v.xe.ba}
                                  className="fld"
                                  inputMode="numeric"
                                  autoComplete="off"
                                  value={v.xe.a}
                                  onChange={v.xe.setA}
                                />
                                <i aria-hidden="true">원</i>
                              </span>
                            </div>
                          </div>
                          <div className="xop">
                            <div>
                              <label className="lab" htmlFor="xe_w">
                                결제자 <span className="cap">선택</span>
                              </label>
                              <input
                                id="xe_w"
                                className="fld"
                                maxLength="20"
                                autoComplete="off"
                                list="xwho"
                                value={v.xe.who}
                                onChange={v.xe.setW}
                                placeholder="예: 지은"
                              />
                            </div>
                            <div>
                              <label className="lab" htmlFor="xe_d">
                                날짜 <span className="cap">선택</span>
                              </label>
                              <input id="xe_d" type="date" className="fld" value={v.xe.d} onChange={v.xe.setD} />
                            </div>
                            <div className="w">
                              <label className="lab" htmlFor="xe_m">
                                메모 <span className="cap">선택</span>
                              </label>
                              <input
                                id="xe_m"
                                className="fld"
                                maxLength="60"
                                autoComplete="off"
                                value={v.xe.m}
                                onChange={v.xe.setM}
                                placeholder="예: 조식 포함"
                              />
                            </div>
                          </div>
                          {v.xeErr && (
                            <p role="alert" style={{ fontSize: '15px', fontWeight: '600', color: '#ad2a1d' }}>
                              {v.xeErrT}
                            </p>
                          )}
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button className="btn sec2" type="submit">
                              저장
                            </button>
                            <button className="txt" type="button" style={{ padding: '0 14px' }} onClick={v.xOff}>
                              취소
                            </button>
                          </div>
                        </form>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {v.xNone && (
                <div className="empty" style={{ marginTop: '12px', padding: '32px 20px' }}>
                  <p style={{ fontWeight: '600' }}>아직 적은 지출이 없어요</p>
                  <p className="sub" style={{ fontSize: '15px' }}>
                    무엇에 얼마를 썼는지만 적으면 돼요.
                  </p>
                </div>
              )}
              {v.xCut && (
                <div className="und" role="status">
                  <span style={{ minWidth: '0', overflowWrap: 'anywhere' }}>{v.xCutT}</span>
                  <button className="txt" style={{ flex: 'none', fontSize: '15px' }} onClick={v.xUndo}>
                    되돌리기
                  </button>
                </div>
              )}
              <div className="stb">
                {v.stOk && (
                  <>
                    <h3 className="h3">누가 누구에게</h3>
                    <ul className="xl" style={{ marginTop: '8px' }}>
                      {v.stL.map((x, idx) => (
                        <li key={idx} className="stl">
                          <span>{x.f}</span>
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M4 12h15M13 6l6 6-6 6" />
                          </svg>
                          <span style={{ flex: '1' }}>{x.to}</span>
                          <b>{x.at}원</b>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {v.stMiss && (
                  <p className="sub" style={{ fontSize: '15px' }}>
                    {v.stMissT}
                  </p>
                )}
                {v.xHas && (
                  <a href="#rt" className="txt" style={{ fontSize: '15px' }} onClick={v.go_settle}>
                    정산 상세 보기
                  </a>
                )}
              </div>
            </section>
            <section className="box tpb" aria-labelledby="mh">
              <h2 className="h2" id="mh">
                메시지 작성
              </h2>
              <div className="chips" role="group" aria-label="어떤 메시지인가요" style={{ marginTop: '16px' }}>
                {v.mTs.map((c, idx) => (
                  <button key={idx} className="chip" onClick={c.pick} aria-pressed={c.on}>
                    {c.label}
                  </button>
                ))}
              </div>
              <div
                className="row"
                style={{ minHeight: '44px', marginTop: '14px', justifyContent: 'space-between', gap: '12px' }}
              >
                <label htmlFor="mt" style={{ fontWeight: '600' }}>
                  보낼 메시지{' '}
                  <span className="cap" style={{ fontWeight: '400' }}>
                    {v.mLen}
                  </span>
                </label>
                {v.mEd && (
                  <button className="txt" style={{ fontSize: '15px' }} onClick={v.mReset}>
                    기본 문구로 되돌리기
                  </button>
                )}
              </div>
              <textarea
                id="mt"
                ref={v.mRef}
                className="fld mta"
                value={v.mV}
                onChange={v.setM}
                placeholder={v.mPh}
              ></textarea>
              <div aria-live="polite">
                {v.mNote && (
                  <p className="cap" style={{ marginTop: '10px' }}>
                    {v.mNoteT}
                  </p>
                )}
              </div>
              <div className="mac">
                <button className="btn pri" onClick={v.mKakao} disabled={v.mNoK}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20.500 3.500 10.500 13.500M20.500 3.500 14 20.500l-3.500-7-7-3.500Z" />
                  </svg>
                  카카오톡으로 보내기
                </button>
                <button className="btn sec2" onClick={v.mCopy} disabled={v.mNo}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 9h10.500v10.500H9ZM15 9V4.500H4.500V15H9" />
                  </svg>
                  복사하기
                </button>
                <button className="btn sec2" onClick={v.mShare} disabled={v.mNo}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 15V3.800M7.800 7.800 12 3.600l4.200 4.200M6.500 11.500h-1v8.500h13v-8.500h-1" />
                  </svg>
                  다른 앱
                </button>
              </div>
              {v.mWarn && (
                <p className="cap" style={{ marginTop: '12px' }}>
                  {v.mWarnT}
                </p>
              )}
            </section>
          </div>
        )}
      </section>
    </>
  );
}
