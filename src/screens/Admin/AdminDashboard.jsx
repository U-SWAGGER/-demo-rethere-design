import { Fragment } from 'react';
import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import { css, list } from '../../lib/view.js';
import AdminDashboardLogic from './AdminDashboard.logic.js';

export default class AdminDashboard extends AdminDashboardLogic {
  render() {
    const v = this.renderVals();
    return (
      <div
        style={css`
          min-height: 100vh;
          box-sizing: border-box;
          background: #fff;
          color: #17191c;
          font-family: Pretendard, sans-serif;
          letter-spacing: -0.01em;
          display: flex;
          flex-direction: column;
        `}
      >
        <AdminHeader me={v.sb?.me} />
        <main
          style={css`
            flex: 1;
            display: flex;
            flex-wrap: wrap;
          `}
        >
          <AdminSidebar counts={v.sb} active="admin" />
          <div
            style={css`
              flex: 999 1 600px;
              min-width: 0;
              box-sizing: border-box;
              padding: 28px 32px 40px;
              display: flex;
              flex-direction: column;
              gap: 20px;
            `}
          >
            <div
              style={css`
                display: flex;
                align-items: center;
                gap: 8px;
                justify-content: space-between;
                flex-wrap: wrap;
              `}
            >
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
                  min-width: 0;
                `}
              >
                <h1
                  style={css`
                    font-size: 30px;
                    font-weight: 700;
                    color: #17191c;
                    margin: 0;
                    letter-spacing: -0.03em;
                  `}
                >
                  대시보드
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                  `}
                >
                  12월 29일 오후 2시 기준, 1분마다 새로 고침. 활동 수치는 예시예요.
                </span>
              </div>
              <div
                role="group"
                aria-label="비교 기간"
                style={css`
                  display: flex;
                  gap: 4px;
                  padding: 4px;
                  border-radius: 12px;
                  background: #f5f6f7;
                `}
              >
                {list(v.spans).map((b, i) => (
                  <Fragment key={i}>
                    <button
                      aria-pressed={b.on}
                      onClick={b.pick}
                      style={css`
                        min-height: 44px;
                        padding: 0 16px;
                        border: 0;
                        border-radius: 9px;
                        background: ${b.bg};
                        color: #17191c;
                        font:
                          600 15px Pretendard,
                          sans-serif;
                      `}
                    >
                      {b.t}
                    </button>
                  </Fragment>
                ))}
              </div>
            </div>
            <nav
              aria-label="대시보드 종류"
              style={css`
                display: flex;
                gap: 24px;
                border-bottom: 1px solid #e6e8eb;
              `}
            >
              <a
                href="#/admin"
                aria-current="page"
                style={css`
                  min-height: 46px;
                  display: inline-flex;
                  align-items: center;
                  font-size: 16px;
                  font-weight: 700;
                  color: #17191c;
                  border-bottom: 2px solid #17191c;
                  margin-bottom: -1px;
                `}
              >
                활동
              </a>
              <a
                href="#/admin/status"
                style={css`
                  min-height: 46px;
                  display: inline-flex;
                  align-items: center;
                  font-size: 16px;
                  font-weight: 500;
                  color: #5f6670;
                  border-bottom: 2px solid transparent;
                  margin-bottom: -1px;
                `}
              >
                서비스 상태
              </a>
            </nav>
            <section
              aria-label="처리할 일"
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 14px;
              `}
            >
              <a
                href="#/admin/checks"
                style={css`
                  flex: 1 1 200px;
                  min-width: 0;
                  box-sizing: border-box;
                  padding: 18px 16px 18px 20px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                    min-width: 0;
                    flex: 1;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      align-items: baseline;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      달라진 곳
                    </span>
                    <span
                      style={css`
                        font-size: 22px;
                        font-weight: 700;
                        color: #17191c;
                      `}
                    >
                      {v.sb?.a?.n}
                    </span>
                  </div>
                  <span
                    style={css`
                      font-size: 14px;
                      font-weight: 400;
                      color: #5f6670;
                    `}
                  >
                    {v.sb?.a?.o}
                  </span>
                  <span
                    style={css`
                      align-self: flex-start;
                      padding: 4px 9px;
                      border-radius: 6px;
                      background: ${v.sb?.a?.g};
                      color: ${v.sb?.a?.c};
                      font-size: 13px;
                      font-weight: 600;
                    `}
                  >
                    {v.sb?.a?.l}
                  </span>
                </div>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8a9099"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
              <a
                href="#/admin/requests"
                style={css`
                  flex: 1 1 200px;
                  min-width: 0;
                  box-sizing: border-box;
                  padding: 18px 16px 18px 20px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                    min-width: 0;
                    flex: 1;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      align-items: baseline;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      찾기 요청
                    </span>
                    <span
                      style={css`
                        font-size: 22px;
                        font-weight: 700;
                        color: #17191c;
                      `}
                    >
                      {v.sb?.b?.n}
                    </span>
                  </div>
                  <span
                    style={css`
                      font-size: 14px;
                      font-weight: 400;
                      color: #5f6670;
                    `}
                  >
                    {v.sb?.b?.o}
                  </span>
                  <span
                    style={css`
                      align-self: flex-start;
                      padding: 4px 9px;
                      border-radius: 6px;
                      background: ${v.sb?.b?.g};
                      color: ${v.sb?.b?.c};
                      font-size: 13px;
                      font-weight: 600;
                    `}
                  >
                    {v.sb?.b?.l}
                  </span>
                </div>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8a9099"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
              <a
                href="#/admin/reports"
                style={css`
                  flex: 1 1 200px;
                  min-width: 0;
                  box-sizing: border-box;
                  padding: 18px 16px 18px 20px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                    min-width: 0;
                    flex: 1;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      align-items: baseline;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      리뷰 신고
                    </span>
                    <span
                      style={css`
                        font-size: 22px;
                        font-weight: 700;
                        color: #17191c;
                      `}
                    >
                      {v.sb?.c?.n}
                    </span>
                  </div>
                  <span
                    style={css`
                      font-size: 14px;
                      font-weight: 400;
                      color: #5f6670;
                    `}
                  >
                    {v.sb?.c?.o}
                  </span>
                  <span
                    style={css`
                      align-self: flex-start;
                      padding: 4px 9px;
                      border-radius: 6px;
                      background: ${v.sb?.c?.g};
                      color: ${v.sb?.c?.c};
                      font-size: 13px;
                      font-weight: 600;
                    `}
                  >
                    {v.sb?.c?.l}
                  </span>
                </div>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8a9099"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
              <a
                href="#/admin/fixes"
                style={css`
                  flex: 1 1 200px;
                  min-width: 0;
                  box-sizing: border-box;
                  padding: 18px 16px 18px 20px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  display: flex;
                  align-items: center;
                  gap: 10px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                    min-width: 0;
                    flex: 1;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      align-items: baseline;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      고치기 요청
                    </span>
                    <span
                      style={css`
                        font-size: 22px;
                        font-weight: 700;
                        color: #17191c;
                      `}
                    >
                      {v.sb?.d?.n}
                    </span>
                  </div>
                  <span
                    style={css`
                      font-size: 14px;
                      font-weight: 400;
                      color: #5f6670;
                    `}
                  >
                    {v.sb?.d?.o}
                  </span>
                  <span
                    style={css`
                      align-self: flex-start;
                      padding: 4px 9px;
                      border-radius: 6px;
                      background: ${v.sb?.d?.g};
                      color: ${v.sb?.d?.c};
                      font-size: 13px;
                      font-weight: 600;
                    `}
                  >
                    {v.sb?.d?.l}
                  </span>
                </div>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8a9099"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </section>
            <div
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 20px;
              `}
            >
              <section
                style={css`
                  box-sizing: border-box;
                  flex: 3 1 440px;
                  min-width: 0;
                  padding: 22px 24px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  background: #fff;
                  display: flex;
                  flex-direction: column;
                  gap: 18px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 3px;
                    min-width: 0;
                  `}
                >
                  <h2
                    style={css`
                      font-size: 20px;
                      font-weight: 700;
                      color: #17191c;
                      margin: 0;
                      letter-spacing: -0.02em;
                    `}
                  >
                    {'촬영지 '}
                    {v.sb?.pn}
                    {'곳 중 '}
                    {v.sb?.w}곳이 아직 확인 중이에요
                  </h2>
                  <span
                    style={css`
                      font-size: 15px;
                      font-weight: 400;
                      color: #5f6670;
                      line-height: 1.5;
                    `}
                  >
                    출입할 수 있는지 확정해야 방문자에게 방문 가능으로 보여요.
                  </span>
                </div>
                <div
                  role="img"
                  aria-label={v.sb?.al}
                  style={css`
                    display: flex;
                    gap: 2px;
                    height: 24px;
                    border-radius: 4px;
                    overflow: hidden;
                  `}
                >
                  <i
                    title="확인 중"
                    style={css`
                      flex: ${v.sb?.w} 1 0;
                      background: #c08a12;
                    `}
                  />
                  <i
                    title="방문 가능"
                    style={css`
                      flex: ${v.sb?.ok} 1 0;
                      background: #1b7049;
                    `}
                  />
                  <i
                    title="방문 불가"
                    style={css`
                      flex: ${v.sb?.no} 1 0;
                      background: #b03a1c;
                    `}
                  />
                  <i
                    title="없어진 촬영지"
                    style={css`
                      flex: ${v.sb?.gone} 1 0;
                      background: #8a93a0;
                    `}
                  />
                </div>
                <div
                  style={css`
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(118px, 1fr));
                    gap: 12px;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 3px;
                      min-width: 0;
                    `}
                  >
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 7px;
                      `}
                    >
                      <i
                        style={css`
                          width: 10px;
                          height: 10px;
                          border-radius: 3px;
                          background: #c08a12;
                          flex: none;
                        `}
                      />
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #3c424a;
                        `}
                      >
                        확인 중
                      </span>
                    </div>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        align-items: baseline;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 21px;
                          font-weight: 700;
                          color: #17191c;
                        `}
                      >
                        {v.sb?.w}곳
                      </span>
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #5f6670;
                        `}
                      >
                        {v.sb?.wp}%
                      </span>
                    </div>
                  </div>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 3px;
                      min-width: 0;
                    `}
                  >
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 7px;
                      `}
                    >
                      <i
                        style={css`
                          width: 10px;
                          height: 10px;
                          border-radius: 3px;
                          background: #1b7049;
                          flex: none;
                        `}
                      />
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #3c424a;
                        `}
                      >
                        방문 가능
                      </span>
                    </div>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        align-items: baseline;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 21px;
                          font-weight: 700;
                          color: #17191c;
                        `}
                      >
                        {v.sb?.ok}곳
                      </span>
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #5f6670;
                        `}
                      >
                        {v.sb?.okp}%
                      </span>
                    </div>
                  </div>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 3px;
                      min-width: 0;
                    `}
                  >
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 7px;
                      `}
                    >
                      <i
                        style={css`
                          width: 10px;
                          height: 10px;
                          border-radius: 3px;
                          background: #b03a1c;
                          flex: none;
                        `}
                      />
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #3c424a;
                        `}
                      >
                        방문 불가
                      </span>
                    </div>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        align-items: baseline;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 21px;
                          font-weight: 700;
                          color: #17191c;
                        `}
                      >
                        {v.sb?.no}곳
                      </span>
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #5f6670;
                        `}
                      >
                        {v.sb?.nop}%
                      </span>
                    </div>
                  </div>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 3px;
                      min-width: 0;
                    `}
                  >
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 7px;
                      `}
                    >
                      <i
                        style={css`
                          width: 10px;
                          height: 10px;
                          border-radius: 3px;
                          background: #8a93a0;
                          flex: none;
                        `}
                      />
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #3c424a;
                        `}
                      >
                        없어진 촬영지
                      </span>
                    </div>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 6px;
                        align-items: baseline;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 21px;
                          font-weight: 700;
                          color: #17191c;
                        `}
                      >
                        {v.sb?.gone}곳
                      </span>
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #5f6670;
                        `}
                      >
                        {v.sb?.gonep}%
                      </span>
                    </div>
                  </div>
                </div>
              </section>
              <section
                style={css`
                  box-sizing: border-box;
                  flex: 2 1 280px;
                  min-width: 0;
                  padding: 22px 24px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  background: #fff;
                  display: flex;
                  flex-direction: column;
                  gap: 18px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 3px;
                    min-width: 0;
                  `}
                >
                  <h2
                    style={css`
                      font-size: 20px;
                      font-weight: 700;
                      color: #17191c;
                      margin: 0;
                      letter-spacing: -0.02em;
                    `}
                  >
                    자료를 얼마나 채웠나요
                  </h2>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                    min-width: 0;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      justify-content: space-between;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      공식 자료로 확인
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      26 / 55곳
                    </span>
                  </div>
                  <div
                    role="img"
                    aria-label="공식 자료로 확인 55곳 중 26곳"
                    style={css`
                      height: 8px;
                      border-radius: 4px;
                      background: #e6e8eb;
                    `}
                  >
                    <i
                      style={css`
                        display: block;
                        width: 47.3%;
                        height: 8px;
                        border-radius: 4px;
                        background: #17191c;
                      `}
                    />
                  </div>
                  <span
                    style={css`
                      font-size: 14px;
                      font-weight: 400;
                      color: #5f6670;
                    `}
                  >
                    지자체 발표 같은 근거가 있는 곳
                  </span>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                    min-width: 0;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      justify-content: space-between;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      쉬는 날 확인
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      13 / 55곳
                    </span>
                  </div>
                  <div
                    role="img"
                    aria-label="쉬는 날 확인 55곳 중 13곳"
                    style={css`
                      height: 8px;
                      border-radius: 4px;
                      background: #e6e8eb;
                    `}
                  >
                    <i
                      style={css`
                        display: block;
                        width: 23.6%;
                        height: 8px;
                        border-radius: 4px;
                        background: #17191c;
                      `}
                    />
                  </div>
                  <span
                    style={css`
                      font-size: 14px;
                      font-weight: 400;
                      color: #5f6670;
                    `}
                  >
                    휴무일을 직접 확인한 곳
                  </span>
                </div>
              </section>
            </div>
            <div
              role="group"
              aria-label="볼 지표"
              style={css`
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
                gap: 14px;
              `}
            >
              {list(v.stats).map((s, i) => (
                <Fragment key={i}>
                  <button
                    aria-pressed={s.on}
                    onClick={s.pick}
                    style={css`
                      padding: 18px 20px;
                      border: 1px solid ${s.bd};
                      box-shadow: ${s.sh};
                      border-radius: 14px;
                      background: #fff;
                      color: #17191c;
                      text-align: left;
                      font-family: Pretendard, sans-serif;
                      display: flex;
                      align-items: flex-end;
                      justify-content: space-between;
                      gap: 14px;
                    `}
                  >
                    <span
                      style={css`
                        display: flex;
                        flex-direction: column;
                        gap: 3px;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                        `}
                      >
                        {s.t}
                      </span>
                      <span
                        style={css`
                          font-size: 30px;
                          font-weight: 700;
                          letter-spacing: -0.03em;
                          line-height: 1.15;
                        `}
                      >
                        {s.v}
                      </span>
                      <span
                        style={css`
                          font-size: 14px;
                          color: #1b7049;
                          font-weight: 600;
                        `}
                      >
                        {s.g}
                      </span>
                    </span>
                    <svg
                      width="96"
                      height="44"
                      viewBox="0 0 96 44"
                      aria-hidden="true"
                      fill="none"
                      stroke="#17191c"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={s.p} />
                    </svg>
                  </button>
                </Fragment>
              ))}
            </div>
            <div
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 20px;
              `}
            >
              <section
                style={css`
                  box-sizing: border-box;
                  flex: 3 1 440px;
                  min-width: 0;
                  padding: 22px 24px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  background: #fff;
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 12px;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 3px;
                      min-width: 0;
                    `}
                  >
                    <h2
                      style={css`
                        margin: 0;
                        font-size: 20px;
                        font-weight: 700;
                        letter-spacing: -0.02em;
                      `}
                    >
                      {v.head}
                    </h2>
                    <span
                      style={css`
                        font-size: 15px;
                        color: #5f6670;
                      `}
                    >
                      {v.sub}
                    </span>
                  </div>
                </div>
                <div
                  role="img"
                  aria-label={v.alt}
                  style={css`
                    display: grid;
                    grid-template-columns: repeat(${v.n}, minmax(0, 1fr));
                    gap: ${v.gap};
                    align-items: end;
                    border-bottom: 1px solid #c4c8ce;
                    height: 210px;
                  `}
                >
                  {list(v.bars).map((b, i) => (
                    <Fragment key={i}>
                      <div
                        title={b.tip}
                        style={css`
                          height: 210px;
                          display: flex;
                          flex-direction: column;
                          justify-content: flex-end;
                          align-items: center;
                          gap: 6px;
                        `}
                      >
                        <span
                          style={css`
                            font-size: 14px;
                            font-weight: 600;
                          `}
                        >
                          {b.v}
                        </span>
                        <i
                          style={css`
                            display: block;
                            width: 100%;
                            max-width: 40px;
                            height: ${b.h};
                            border-radius: 4px 4px 0 0;
                            background: ${b.c};
                          `}
                        />
                      </div>
                    </Fragment>
                  ))}
                </div>
                <div
                  aria-hidden="true"
                  style={css`
                    display: grid;
                    grid-template-columns: repeat(${v.n}, minmax(0, 1fr));
                    gap: ${v.gap};
                    text-align: center;
                    font-size: 13px;
                    color: #5f6670;
                  `}
                >
                  {list(v.bars).map((b, i) => (
                    <Fragment key={i}>
                      <span
                        style={css`
                          display: flex;
                          flex-direction: column;
                          align-items: center;
                          gap: 5px;
                          white-space: nowrap;
                        `}
                      >
                        {b.d}
                        <i
                          style={css`
                            width: 9px;
                            height: 9px;
                            border-radius: 50%;
                            background: ${b.mk};
                          `}
                        />
                      </span>
                    </Fragment>
                  ))}
                </div>
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                  `}
                >
                  <i
                    style={css`
                      width: 9px;
                      height: 9px;
                      border-radius: 50%;
                      background: #b03a1c;
                      flex: none;
                    `}
                  />
                  <span
                    style={css`
                      font-size: 14px;
                      font-weight: 400;
                      color: #3c424a;
                    `}
                  >
                    12월 15일 소식 보냄: 겨울에 가기 좋은 촬영지
                  </span>
                </div>
              </section>
              <section
                style={css`
                  box-sizing: border-box;
                  flex: 2 1 280px;
                  min-width: 0;
                  padding: 22px 24px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  background: #fff;
                  display: flex;
                  flex-direction: column;
                  gap: 20px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 3px;
                    min-width: 0;
                  `}
                >
                  <h2
                    style={css`
                      font-size: 20px;
                      font-weight: 700;
                      color: #17191c;
                      margin: 0;
                      letter-spacing: -0.02em;
                    `}
                  >
                    저장이 방문으로 이어지나요
                  </h2>
                  <span
                    style={css`
                      font-size: 15px;
                      font-weight: 400;
                      color: #5f6670;
                      line-height: 1.5;
                    `}
                  >
                    지금까지 쌓인 전체 건수
                  </span>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                    min-width: 0;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      justify-content: space-between;
                      align-items: baseline;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      저장
                    </span>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        align-items: baseline;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #5f6670;
                        `}
                      />
                      <span
                        style={css`
                          font-size: 18px;
                          font-weight: 700;
                          color: #17191c;
                        `}
                      >
                        386건
                      </span>
                    </div>
                  </div>
                  <i
                    title="저장 386건"
                    style={css`
                      display: block;
                      width: 100%;
                      height: 22px;
                      border-radius: 0 4px 4px 0;
                      background: #17191c;
                    `}
                  />
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                    min-width: 0;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      justify-content: space-between;
                      align-items: baseline;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      일정에 담기
                    </span>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        align-items: baseline;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #5f6670;
                        `}
                      >
                        저장한 것의 37%
                      </span>
                      <span
                        style={css`
                          font-size: 18px;
                          font-weight: 700;
                          color: #17191c;
                        `}
                      >
                        142건
                      </span>
                    </div>
                  </div>
                  <i
                    title="일정에 담기 142건"
                    style={css`
                      display: block;
                      width: 36.8%;
                      height: 22px;
                      border-radius: 0 4px 4px 0;
                      background: #17191c;
                    `}
                  />
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                    min-width: 0;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                      justify-content: space-between;
                      align-items: baseline;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      방문 리뷰
                    </span>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        align-items: baseline;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #5f6670;
                        `}
                      >
                        일정에 담은 것의 45%
                      </span>
                      <span
                        style={css`
                          font-size: 18px;
                          font-weight: 700;
                          color: #17191c;
                        `}
                      >
                        64건
                      </span>
                    </div>
                  </div>
                  <i
                    title="방문 리뷰 64건"
                    style={css`
                      display: block;
                      width: 16.6%;
                      height: 22px;
                      border-radius: 0 4px 4px 0;
                      background: #17191c;
                    `}
                  />
                </div>
              </section>
            </div>
            <div
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 20px;
              `}
            >
              <section
                style={css`
                  box-sizing: border-box;
                  flex: 3 1 440px;
                  min-width: 0;
                  padding: 22px 24px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  background: #fff;
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 3px;
                    min-width: 0;
                  `}
                >
                  <h2
                    style={css`
                      font-size: 20px;
                      font-weight: 700;
                      color: #17191c;
                      margin: 0;
                      letter-spacing: -0.02em;
                    `}
                  >
                    먼저 확인하면 좋은 곳
                  </h2>
                  <span
                    style={css`
                      font-size: 15px;
                      font-weight: 400;
                      color: #5f6670;
                      line-height: 1.5;
                    `}
                  >
                    확인 중인 곳 가운데 저장이 많은 순서예요.
                  </span>
                </div>
                <div
                  style={css`
                    overflow-x: auto;
                  `}
                >
                  <table
                    style={css`
                      width: 100%;
                      min-width: 500px;
                      border-collapse: collapse;
                    `}
                  >
                    <thead>
                      <tr>
                        <th
                          scope="col"
                          style={css`
                            text-align: left;
                            padding: 0 14px 10px 0;
                            font-size: 14px;
                            font-weight: 500;
                            color: #5f6670;
                            border-bottom: 1px solid #c4c8ce;
                            white-space: nowrap;
                          `}
                        >
                          장소
                        </th>
                        <th
                          scope="col"
                          style={css`
                            text-align: right;
                            padding: 0 14px 10px 0;
                            font-size: 14px;
                            font-weight: 500;
                            color: #5f6670;
                            border-bottom: 1px solid #c4c8ce;
                            white-space: nowrap;
                          `}
                        >
                          저장
                        </th>
                        <th
                          scope="col"
                          style={css`
                            text-align: right;
                            padding: 0 28px 10px 0;
                            font-size: 14px;
                            font-weight: 500;
                            color: #5f6670;
                            border-bottom: 1px solid #c4c8ce;
                            white-space: nowrap;
                          `}
                        >
                          일정
                        </th>
                        <th
                          scope="col"
                          style={css`
                            text-align: left;
                            padding: 0 14px 10px 0;
                            font-size: 14px;
                            font-weight: 500;
                            color: #5f6670;
                            border-bottom: 1px solid #c4c8ce;
                            white-space: nowrap;
                          `}
                        >
                          마지막 방문 리뷰
                        </th>
                        <th
                          scope="col"
                          style={css`
                            text-align: left;
                            padding: 0 14px 10px 0;
                            font-size: 14px;
                            font-weight: 500;
                            color: #5f6670;
                            border-bottom: 1px solid #c4c8ce;
                            white-space: nowrap;
                          `}
                        />
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th
                          scope="row"
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: left;
                            font-weight: 400;
                          `}
                        >
                          <div
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 2px;
                              min-width: 0;
                            `}
                          >
                            <a
                              href="#/place"
                              style={css`
                                font-size: 16px;
                                font-weight: 700;
                              `}
                            >
                              영진해변
                            </a>
                            <span
                              style={css`
                                font-size: 14px;
                                font-weight: 400;
                                color: #5f6670;
                              `}
                            >
                              도깨비 외 1편
                            </span>
                          </div>
                        </th>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            font-weight: 600;
                          `}
                        >
                          58
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            font-weight: 600;
                            padding-right: 28px;
                          `}
                        >
                          31
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            color: #17191c;
                            white-space: nowrap;
                          `}
                        >
                          12월 20일
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            padding-right: 0;
                          `}
                        >
                          <a
                            onClick={v.go?.p2}
                            href="#/admin/places"
                            style={css`
                              min-height: 44px;
                              box-sizing: border-box;
                              padding: 0 22px;
                              border-radius: 10px;
                              background: #fff;
                              color: #17191c;
                              font-size: 15px;
                              font-weight: 600;
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              gap: 8px;
                              border: 1px solid #c4c8ce;
                              padding: 0 14px;
                              white-space: nowrap;
                            `}
                          >
                            확인하기
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: left;
                            font-weight: 400;
                          `}
                        >
                          <div
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 2px;
                              min-width: 0;
                            `}
                          >
                            <a
                              href="#/place"
                              style={css`
                                font-size: 16px;
                                font-weight: 700;
                              `}
                            >
                              감고당길
                            </a>
                            <span
                              style={css`
                                font-size: 14px;
                                font-weight: 400;
                                color: #5f6670;
                              `}
                            >
                              도깨비 외 32편
                            </span>
                          </div>
                        </th>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            font-weight: 600;
                          `}
                        >
                          47
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            font-weight: 600;
                            padding-right: 28px;
                          `}
                        >
                          22
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            color: #b03a1c;
                            white-space: nowrap;
                          `}
                        >
                          없음
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            padding-right: 0;
                          `}
                        >
                          <a
                            onClick={v.go?.p28}
                            href="#/admin/places"
                            style={css`
                              min-height: 44px;
                              box-sizing: border-box;
                              padding: 0 22px;
                              border-radius: 10px;
                              background: #fff;
                              color: #17191c;
                              font-size: 15px;
                              font-weight: 600;
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              gap: 8px;
                              border: 1px solid #c4c8ce;
                              padding: 0 14px;
                              white-space: nowrap;
                            `}
                          >
                            확인하기
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: left;
                            font-weight: 400;
                          `}
                        >
                          <div
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 2px;
                              min-width: 0;
                            `}
                          >
                            <a
                              href="#/place"
                              style={css`
                                font-size: 16px;
                                font-weight: 700;
                              `}
                            >
                              덕수궁 돌담길
                            </a>
                            <span
                              style={css`
                                font-size: 14px;
                                font-weight: 400;
                                color: #5f6670;
                              `}
                            >
                              도깨비 외 31편
                            </span>
                          </div>
                        </th>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            font-weight: 600;
                          `}
                        >
                          41
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            font-weight: 600;
                            padding-right: 28px;
                          `}
                        >
                          19
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            color: #b03a1c;
                            white-space: nowrap;
                          `}
                        >
                          없음
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            padding-right: 0;
                          `}
                        >
                          <a
                            onClick={v.go?.p35}
                            href="#/admin/places"
                            style={css`
                              min-height: 44px;
                              box-sizing: border-box;
                              padding: 0 22px;
                              border-radius: 10px;
                              background: #fff;
                              color: #17191c;
                              font-size: 15px;
                              font-weight: 600;
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              gap: 8px;
                              border: 1px solid #c4c8ce;
                              padding: 0 14px;
                              white-space: nowrap;
                            `}
                          >
                            확인하기
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: left;
                            font-weight: 400;
                          `}
                        >
                          <div
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 2px;
                              min-width: 0;
                            `}
                          >
                            <a
                              href="#/place"
                              style={css`
                                font-size: 16px;
                                font-weight: 700;
                              `}
                            >
                              월정사 전나무 숲길
                            </a>
                            <span
                              style={css`
                                font-size: 14px;
                                font-weight: 400;
                                color: #5f6670;
                              `}
                            >
                              도깨비
                            </span>
                          </div>
                        </th>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            font-weight: 600;
                          `}
                        >
                          33
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            font-weight: 600;
                            padding-right: 28px;
                          `}
                        >
                          17
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            color: #17191c;
                            white-space: nowrap;
                          `}
                        >
                          12월 13일
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            padding-right: 0;
                          `}
                        >
                          <a
                            onClick={v.go?.p5}
                            href="#/admin/places"
                            style={css`
                              min-height: 44px;
                              box-sizing: border-box;
                              padding: 0 22px;
                              border-radius: 10px;
                              background: #fff;
                              color: #17191c;
                              font-size: 15px;
                              font-weight: 600;
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              gap: 8px;
                              border: 1px solid #c4c8ce;
                              padding: 0 14px;
                              white-space: nowrap;
                            `}
                          >
                            확인하기
                          </a>
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: left;
                            font-weight: 400;
                          `}
                        >
                          <div
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 2px;
                              min-width: 0;
                            `}
                          >
                            <a
                              href="#/place"
                              style={css`
                                font-size: 16px;
                                font-weight: 700;
                              `}
                            >
                              포스코타워송도
                            </a>
                            <span
                              style={css`
                                font-size: 14px;
                                font-weight: 400;
                                color: #5f6670;
                              `}
                            >
                              도깨비 외 35편
                            </span>
                          </div>
                        </th>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            font-weight: 600;
                          `}
                        >
                          29
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            font-weight: 600;
                            padding-right: 28px;
                          `}
                        >
                          8
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            color: #17191c;
                            white-space: nowrap;
                          `}
                        >
                          11월 8일
                        </td>
                        <td
                          style={css`
                            padding: 13px 14px 13px 0;
                            border-bottom: 1px solid #e6e8eb;
                            font-size: 15px;
                            text-align: right;
                            padding-right: 0;
                          `}
                        >
                          <a
                            onClick={v.go?.p41}
                            href="#/admin/places"
                            style={css`
                              min-height: 44px;
                              box-sizing: border-box;
                              padding: 0 22px;
                              border-radius: 10px;
                              background: #fff;
                              color: #17191c;
                              font-size: 15px;
                              font-weight: 600;
                              display: inline-flex;
                              align-items: center;
                              justify-content: center;
                              gap: 8px;
                              border: 1px solid #c4c8ce;
                              padding: 0 14px;
                              white-space: nowrap;
                            `}
                          >
                            확인하기
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
              <section
                style={css`
                  box-sizing: border-box;
                  flex: 2 1 280px;
                  min-width: 0;
                  padding: 22px 24px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  background: #fff;
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 3px;
                    min-width: 0;
                  `}
                >
                  <h2
                    style={css`
                      font-size: 20px;
                      font-weight: 700;
                      color: #17191c;
                      margin: 0;
                      letter-spacing: -0.02em;
                    `}
                  >
                    많이 기다리는 촬영지
                  </h2>
                  <span
                    style={css`
                      font-size: 15px;
                      font-weight: 400;
                      color: #5f6670;
                      line-height: 1.5;
                    `}
                  >
                    찾기 요청에서 기다리는 사람 수
                  </span>
                </div>
                <div>
                  <a
                    href="#/admin/requests"
                    style={css`
                      min-height: 58px;
                      display: grid;
                      grid-template-columns: minmax(0, 1fr) auto;
                      gap: 4px 12px;
                      align-content: center;
                      border-bottom: 1px solid #e6e8eb;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      갯마을 차차차
                    </span>
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 700;
                        color: #17191c;
                        text-align: right;
                      `}
                    >
                      12명
                    </span>
                    <span
                      style={css`
                        font-size: 14px;
                        font-weight: 400;
                        color: #5f6670;
                      `}
                    >
                      34일째 기다리는 중
                    </span>
                    <i
                      style={css`
                        align-self: center;
                        justify-self: end;
                        display: block;
                        width: 72px;
                        height: 8px;
                        border-radius: 4px 0 0 4px;
                        background: #17191c;
                      `}
                    />
                  </a>
                  <a
                    href="#/admin/requests"
                    style={css`
                      min-height: 58px;
                      display: grid;
                      grid-template-columns: minmax(0, 1fr) auto;
                      gap: 4px 12px;
                      align-content: center;
                      border-bottom: 1px solid #e6e8eb;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      그해 우리는
                    </span>
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 700;
                        color: #17191c;
                        text-align: right;
                      `}
                    >
                      8명
                    </span>
                    <span
                      style={css`
                        font-size: 14px;
                        font-weight: 400;
                        color: #5f6670;
                      `}
                    >
                      21일째 기다리는 중
                    </span>
                    <i
                      style={css`
                        align-self: center;
                        justify-self: end;
                        display: block;
                        width: 48px;
                        height: 8px;
                        border-radius: 4px 0 0 4px;
                        background: #17191c;
                      `}
                    />
                  </a>
                  <a
                    href="#/admin/requests"
                    style={css`
                      min-height: 58px;
                      display: grid;
                      grid-template-columns: minmax(0, 1fr) auto;
                      gap: 4px 12px;
                      align-content: center;
                      border-bottom: 1px solid #e6e8eb;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      건축학개론
                    </span>
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 700;
                        color: #17191c;
                        text-align: right;
                      `}
                    >
                      5명
                    </span>
                    <span
                      style={css`
                        font-size: 14px;
                        font-weight: 400;
                        color: #5f6670;
                      `}
                    >
                      17일째 기다리는 중
                    </span>
                    <i
                      style={css`
                        align-self: center;
                        justify-self: end;
                        display: block;
                        width: 30px;
                        height: 8px;
                        border-radius: 4px 0 0 4px;
                        background: #17191c;
                      `}
                    />
                  </a>
                  <a
                    href="#/admin/requests"
                    style={css`
                      min-height: 58px;
                      display: grid;
                      grid-template-columns: minmax(0, 1fr) auto;
                      gap: 4px 12px;
                      align-content: center;
                      border-bottom: 1px solid #e6e8eb;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      선재 업고 튀어
                    </span>
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 700;
                        color: #17191c;
                        text-align: right;
                      `}
                    >
                      4명
                    </span>
                    <span
                      style={css`
                        font-size: 14px;
                        font-weight: 400;
                        color: #5f6670;
                      `}
                    >
                      9일째 기다리는 중
                    </span>
                    <i
                      style={css`
                        align-self: center;
                        justify-self: end;
                        display: block;
                        width: 24px;
                        height: 8px;
                        border-radius: 4px 0 0 4px;
                        background: #17191c;
                      `}
                    />
                  </a>
                  <a
                    href="#/admin/requests"
                    style={css`
                      min-height: 58px;
                      display: grid;
                      grid-template-columns: minmax(0, 1fr) auto;
                      gap: 4px 12px;
                      align-content: center;
                      border-bottom: 1px solid #e6e8eb;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 600;
                        color: #17191c;
                      `}
                    >
                      폭싹 속았수다
                    </span>
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 700;
                        color: #17191c;
                        text-align: right;
                      `}
                    >
                      3명
                    </span>
                    <span
                      style={css`
                        font-size: 14px;
                        font-weight: 400;
                        color: #5f6670;
                      `}
                    >
                      6일째 기다리는 중
                    </span>
                    <i
                      style={css`
                        align-self: center;
                        justify-self: end;
                        display: block;
                        width: 18px;
                        height: 8px;
                        border-radius: 4px 0 0 4px;
                        background: #17191c;
                      `}
                    />
                  </a>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    );
  }
}
