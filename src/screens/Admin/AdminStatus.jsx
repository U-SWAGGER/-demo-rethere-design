import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import Icon from '../../components/Icon.jsx';
import { css } from '../../lib/view.js';
import AdminStatusLogic from './AdminStatus.logic.js';

export default class AdminStatus extends AdminStatusLogic {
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
                  {v.rfn}최근 24시간, 30초마다 새로 고침. 수치는 모두 예시예요.
                </span>
              </div>
              <button
                onClick={v.rf}
                style={css`
                  min-height: 44px;
                  padding: 0 20px;
                  border: 0;
                  border-radius: 10px;
                  background: #fff;
                  color: #17191c;
                  font:
                    600 15px Pretendard,
                    sans-serif;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  gap: 8px;
                  border: 1px solid #c4c8ce;
                `}
              >
                <Icon name="refresh-cw" size={17} />
                {v.rft}
              </button>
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
                활동
              </a>
              <a
                href="#/admin/status"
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
                서비스 상태
              </a>
            </nav>
            <section
              aria-label="지금 상태"
              style={css`
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
                gap: 14px;
              `}
            >
              <div
                style={css`
                  box-sizing: border-box;
                  min-width: 0;
                  padding: 18px 20px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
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
                    서버
                  </span>
                  <span
                    style={css`
                      padding: 3px 8px;
                      border-radius: 6px;
                      background: #e6f3ec;
                      color: #1b7049;
                      font-size: 13px;
                      font-weight: 600;
                    `}
                  >
                    정상
                  </span>
                </div>
                <span
                  style={css`
                    font-size: 30px;
                    font-weight: 700;
                    color: #17191c;
                    letter-spacing: -0.03em;
                    line-height: 1.2;
                  `}
                >
                  켜져 있음
                </span>
                <span
                  style={css`
                    font-size: 14px;
                    font-weight: 400;
                    color: #5f6670;
                  `}
                >
                  1시간 30분째, 12:30에 다시 켜짐
                </span>
              </div>
              <div
                style={css`
                  box-sizing: border-box;
                  min-width: 0;
                  padding: 18px 20px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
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
                    요청
                  </span>
                  <span
                    style={css`
                      padding: 3px 8px;
                      border-radius: 6px;
                      background: #e6f3ec;
                      color: #1b7049;
                      font-size: 13px;
                      font-weight: 600;
                    `}
                  >
                    정상
                  </span>
                </div>
                <span
                  style={css`
                    font-size: 30px;
                    font-weight: 700;
                    color: #17191c;
                    letter-spacing: -0.03em;
                    line-height: 1.2;
                  `}
                >
                  39건/분
                </span>
                <span
                  style={css`
                    font-size: 14px;
                    font-weight: 400;
                    color: #5f6670;
                  `}
                >
                  24시간 동안 약 31,000건
                </span>
              </div>
              <div
                style={css`
                  box-sizing: border-box;
                  min-width: 0;
                  padding: 18px 20px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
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
                    오류 비율
                  </span>
                  <span
                    style={css`
                      padding: 3px 8px;
                      border-radius: 6px;
                      background: #e6f3ec;
                      color: #1b7049;
                      font-size: 13px;
                      font-weight: 600;
                    `}
                  >
                    정상
                  </span>
                </div>
                <span
                  style={css`
                    font-size: 30px;
                    font-weight: 700;
                    color: #17191c;
                    letter-spacing: -0.03em;
                    line-height: 1.2;
                  `}
                >
                  0.3%
                </span>
                <span
                  style={css`
                    font-size: 14px;
                    font-weight: 400;
                    color: #5f6670;
                  `}
                >
                  1%를 넘으면 살펴보기
                </span>
              </div>
              <div
                style={css`
                  box-sizing: border-box;
                  min-width: 0;
                  padding: 18px 20px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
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
                    느린 응답
                  </span>
                  <span
                    style={css`
                      padding: 3px 8px;
                      border-radius: 6px;
                      background: #e6f3ec;
                      color: #1b7049;
                      font-size: 13px;
                      font-weight: 600;
                    `}
                  >
                    정상
                  </span>
                </div>
                <span
                  style={css`
                    font-size: 30px;
                    font-weight: 700;
                    color: #17191c;
                    letter-spacing: -0.03em;
                    line-height: 1.2;
                  `}
                >
                  240ms
                </span>
                <span
                  style={css`
                    font-size: 14px;
                    font-weight: 400;
                    color: #5f6670;
                  `}
                >
                  500ms를 넘으면 느림
                </span>
              </div>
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
                  gap: 10px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    justify-content: space-between;
                    align-items: flex-end;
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
                      요청, 오류, 응답 시간
                    </h2>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #5f6670;
                        line-height: 1.5;
                      `}
                    >
                      그래프에 마우스를 올리면 세 값을 같은 시각으로 비교해요.
                    </span>
                  </div>
                  <b
                    style={css`
                      font-size: 18px;
                      white-space: nowrap;
                    `}
                  >
                    {v.time}
                  </b>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    padding: 14px 0 6px;
                    border-top: 1px solid #e6e8eb;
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
                      요청 수
                    </span>
                    <span
                      style={css`
                        font-size: 20px;
                        font-weight: 700;
                      `}
                    >
                      {v.rq}
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #5f6670;
                        `}
                      >
                        {' 건/분'}
                      </span>
                    </span>
                  </div>
                  <div
                    onMouseMove={v.move}
                    style={css`
                      position: relative;
                      height: 120px;
                    `}
                  >
                    <svg
                      viewBox="0 0 960 120"
                      preserveAspectRatio="none"
                      role="img"
                      aria-label="요청 수 24시간 변화, 최고 39.1건/분"
                      style={css`
                        display: block;
                        width: 100%;
                        height: 120px;
                        overflow: visible;
                      `}
                      fill="none"
                    >
                      <path d="M0 116H960M0 60H960" stroke="#e6e8eb" vectorEffect="non-scaling-stroke" />
                      <path
                        d="M900.0 0V116"
                        stroke="#5f6670"
                        strokeWidth="1.5"
                        strokeDasharray="2 3"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d="M0.0 48.2L20.0 46.6L40.0 43.0L60.0 47.7L80.0 48.1L100.0 48.8L120.0 54.4L140.0 53.8L160.0 55.5L180.0 57.2L200.0 50.5L220.0 52.2L240.0 58.1L260.0 55.5L280.0 60.7L300.0 71.0L320.0 66.2L340.0 70.3L360.0 93.8L380.0 97.5L400.0 104.8L420.0 108.7L440.0 106.3L460.0 112.3L480.0 112.3L500.0 112.3L520.0 112.3L540.0 110.4L560.0 109.7L580.0 104.4L600.0 105.5L620.0 102.2L640.0 100.7L660.0 95.8L680.0 94.3L700.0 92.3L720.0 81.7L740.0 77.5L760.0 74.7L780.0 71.9L800.0 71.6L820.0 68.4L840.0 64.1L860.0 62.8L880.0 53.3L900.0 54.0L920.0 47.7L940.0 50.1L960.0 43.6"
                        stroke="#17191c"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <i
                      aria-hidden="true"
                      style={css`
                        position: absolute;
                        top: 0;
                        height: 116px;
                        left: ${v.x};
                        width: 1px;
                        background: #17191c;
                      `}
                    />
                  </div>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    padding: 14px 0 6px;
                    border-top: 1px solid #e6e8eb;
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
                      오류 비율
                    </span>
                    <span
                      style={css`
                        font-size: 20px;
                        font-weight: 700;
                      `}
                    >
                      {v.er}
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #5f6670;
                        `}
                      >
                        {' %'}
                      </span>
                    </span>
                  </div>
                  <div
                    onMouseMove={v.move}
                    style={css`
                      position: relative;
                      height: 120px;
                    `}
                  >
                    <svg
                      viewBox="0 0 960 120"
                      preserveAspectRatio="none"
                      role="img"
                      aria-label="오류 비율 24시간 변화, 최고 2.6%"
                      style={css`
                        display: block;
                        width: 100%;
                        height: 120px;
                        overflow: visible;
                      `}
                      fill="none"
                    >
                      <path d="M0 116H960M0 60H960" stroke="#e6e8eb" vectorEffect="non-scaling-stroke" />
                      <path
                        d="M0 78.7H960"
                        stroke="#b03a1c"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d="M900.0 0V116"
                        stroke="#5f6670"
                        strokeWidth="1.5"
                        strokeDasharray="2 3"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d="M0.0 102.9L20.0 113.4L40.0 110.8L60.0 102.2L80.0 107.4L100.0 101.4L120.0 108.5L140.0 112.6L160.0 105.5L180.0 103.7L200.0 110.0L220.0 112.3L240.0 109.3L260.0 101.4L280.0 104.1L300.0 111.9L320.0 110.4L340.0 112.3L360.0 112.6L380.0 103.7L400.0 111.1L420.0 106.7L440.0 107.8L460.0 111.1L480.0 104.4L500.0 111.9L520.0 105.5L540.0 18.9L560.0 63.7L580.0 110.8L600.0 110.0L620.0 101.4L640.0 103.3L660.0 109.7L680.0 102.6L700.0 110.8L720.0 108.5L740.0 102.9L760.0 105.5L780.0 112.3L800.0 101.1L820.0 110.8L840.0 110.0L860.0 104.1L880.0 109.3L900.0 82.4L920.0 112.6L940.0 112.3L960.0 106.3"
                        stroke="#17191c"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <span
                      style={css`
                        position: absolute;
                        left: 0;
                        top: 59px;
                        padding: 0 4px 0 0;
                        background: #fff;
                        font-size: 13px;
                        color: #b03a1c;
                      `}
                    >
                      1%를 넘으면 살펴보기
                    </span>
                    <i
                      aria-hidden="true"
                      style={css`
                        position: absolute;
                        top: 0;
                        height: 116px;
                        left: ${v.x};
                        width: 1px;
                        background: #17191c;
                      `}
                    />
                  </div>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    padding: 14px 0 6px;
                    border-top: 1px solid #e6e8eb;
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
                      느린 응답 (95%가 이 안에 끝남)
                    </span>
                    <span
                      style={css`
                        font-size: 20px;
                        font-weight: 700;
                      `}
                    >
                      {v.p9}
                      <span
                        style={css`
                          font-size: 14px;
                          font-weight: 400;
                          color: #5f6670;
                        `}
                      >
                        {' ms'}
                      </span>
                    </span>
                  </div>
                  <div
                    onMouseMove={v.move}
                    style={css`
                      position: relative;
                      height: 120px;
                    `}
                  >
                    <svg
                      viewBox="0 0 960 120"
                      preserveAspectRatio="none"
                      role="img"
                      aria-label="느린 응답 (95%가 이 안에 끝남) 24시간 변화, 최고 640ms"
                      style={css`
                        display: block;
                        width: 100%;
                        height: 120px;
                        overflow: visible;
                      `}
                      fill="none"
                    >
                      <path d="M0 116H960M0 60H960" stroke="#e6e8eb" vectorEffect="non-scaling-stroke" />
                      <path
                        d="M0 46.0H960"
                        stroke="#b03a1c"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d="M900.0 0V116"
                        stroke="#5f6670"
                        strokeWidth="1.5"
                        strokeDasharray="2 3"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        d="M0.0 83.7L20.0 81.7L40.0 82.3L60.0 82.5L80.0 80.2L100.0 82.5L120.0 83.0L140.0 81.4L160.0 84.9L180.0 85.3L200.0 80.7L220.0 81.4L240.0 85.1L260.0 84.9L280.0 83.1L300.0 83.5L320.0 86.5L340.0 83.4L360.0 87.0L380.0 89.0L400.0 90.8L420.0 92.9L440.0 92.9L460.0 89.3L480.0 92.8L500.0 90.5L520.0 92.6L540.0 26.4L560.0 58.6L580.0 91.4L600.0 92.1L620.0 89.0L640.0 91.9L660.0 90.5L680.0 88.7L700.0 87.0L720.0 86.6L740.0 87.6L760.0 84.2L780.0 87.2L800.0 88.0L820.0 86.3L840.0 84.9L860.0 86.6L880.0 84.6L900.0 55.8L920.0 82.0L940.0 84.4L960.0 82.4"
                        stroke="#17191c"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                    <span
                      style={css`
                        position: absolute;
                        left: 0;
                        top: 26px;
                        padding: 0 4px 0 0;
                        background: #fff;
                        font-size: 13px;
                        color: #b03a1c;
                      `}
                    >
                      500ms를 넘으면 느림
                    </span>
                    <i
                      aria-hidden="true"
                      style={css`
                        position: absolute;
                        top: 0;
                        height: 116px;
                        left: ${v.x};
                        width: 1px;
                        background: #17191c;
                      `}
                    />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  style={css`
                    display: flex;
                    justify-content: space-between;
                    font-size: 13px;
                    color: #5f6670;
                  `}
                >
                  <span>어제 14시</span>
                  <span>20시</span>
                  <span>오늘 2시</span>
                  <span>8시</span>
                  <span>지금</span>
                </div>
                <label
                  htmlFor="tm"
                  style={css`
                    font-size: 14px;
                    color: #5f6670;
                  `}
                >
                  시각 고르기
                </label>
                <input
                  id="tm"
                  type="range"
                  min="0"
                  max="48"
                  value={v.i}
                  onChange={v.slide}
                  style={css`
                    width: 100%;
                    height: 32px;
                    margin: -8px 0 0;
                    accent-color: #17191c;
                  `}
                />
              </section>
              <div
                style={css`
                  box-sizing: border-box;
                  flex: 2 1 280px;
                  min-width: 0;
                  display: flex;
                  flex-direction: column;
                  gap: 20px;
                `}
              >
                <section
                  style={css`
                    box-sizing: border-box;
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
                      서버 여유
                    </h2>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #5f6670;
                        line-height: 1.5;
                      `}
                    >
                      선을 넘으면 색이 바뀌어요.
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
                        메모리
                      </span>
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        312 / 512MB
                      </span>
                    </div>
                    <div
                      role="img"
                      aria-label="메모리 61%"
                      style={css`
                        position: relative;
                        height: 10px;
                        border-radius: 5px;
                        background: #e6e8eb;
                      `}
                    >
                      <i
                        style={css`
                          display: block;
                          width: 61%;
                          height: 10px;
                          border-radius: 5px;
                          background: #1b7049;
                        `}
                      />
                      <i
                        style={css`
                          position: absolute;
                          left: 70%;
                          top: -3px;
                          width: 2px;
                          height: 16px;
                          background: #c08a12;
                        `}
                      />
                      <i
                        style={css`
                          position: absolute;
                          left: 85%;
                          top: -3px;
                          width: 2px;
                          height: 16px;
                          background: #b03a1c;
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
                      JVM 힙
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
                        DB 연결
                      </span>
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        3 / 10개
                      </span>
                    </div>
                    <div
                      role="img"
                      aria-label="DB 연결 30%"
                      style={css`
                        position: relative;
                        height: 10px;
                        border-radius: 5px;
                        background: #e6e8eb;
                      `}
                    >
                      <i
                        style={css`
                          display: block;
                          width: 30%;
                          height: 10px;
                          border-radius: 5px;
                          background: #1b7049;
                        `}
                      />
                      <i
                        style={css`
                          position: absolute;
                          left: 70%;
                          top: -3px;
                          width: 2px;
                          height: 16px;
                          background: #c08a12;
                        `}
                      />
                      <i
                        style={css`
                          position: absolute;
                          left: 85%;
                          top: -3px;
                          width: 2px;
                          height: 16px;
                          background: #b03a1c;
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
                      동시에 쓰는 연결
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
                        사진 저장 공간
                      </span>
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        14.8 / 20GB
                      </span>
                    </div>
                    <div
                      role="img"
                      aria-label="사진 저장 공간 74%"
                      style={css`
                        position: relative;
                        height: 10px;
                        border-radius: 5px;
                        background: #e6e8eb;
                      `}
                    >
                      <i
                        style={css`
                          display: block;
                          width: 74%;
                          height: 10px;
                          border-radius: 5px;
                          background: #c08a12;
                        `}
                      />
                      <i
                        style={css`
                          position: absolute;
                          left: 70%;
                          top: -3px;
                          width: 2px;
                          height: 16px;
                          background: #c08a12;
                        `}
                      />
                      <i
                        style={css`
                          position: absolute;
                          left: 85%;
                          top: -3px;
                          width: 2px;
                          height: 16px;
                          background: #b03a1c;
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
                      한 달 안에 늘려야 해요
                    </span>
                  </div>
                </section>
                <section
                  style={css`
                    box-sizing: border-box;
                    min-width: 0;
                    padding: 22px 24px;
                    border: 1px solid #e6e8eb;
                    border-radius: 14px;
                    background: #fff;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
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
                      최근 일어난 일
                    </h2>
                  </div>
                  <div>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        min-height: 62px;
                        border-bottom: 1px solid #e6e8eb;
                      `}
                    >
                      <i
                        style={css`
                          width: 9px;
                          height: 9px;
                          border-radius: 50%;
                          background: #5f6670;
                          flex: none;
                        `}
                      />
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 2px;
                          min-width: 0;
                        `}
                      >
                        <span
                          style={css`
                            font-size: 16px;
                            font-weight: 600;
                            color: #17191c;
                          `}
                        >
                          12:30 새 버전 배포
                        </span>
                        <span
                          style={css`
                            font-size: 14px;
                            font-weight: 400;
                            color: #5f6670;
                            line-height: 1.45;
                          `}
                        >
                          응답이 잠시 430ms까지 느려짐
                        </span>
                      </div>
                    </div>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        min-height: 62px;
                        border-bottom: 1px solid #e6e8eb;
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
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 2px;
                          min-width: 0;
                        `}
                      >
                        <span
                          style={css`
                            font-size: 16px;
                            font-weight: 600;
                            color: #17191c;
                          `}
                        >
                          03:30 오류 비율 2.6%
                        </span>
                        <span
                          style={css`
                            font-size: 14px;
                            font-weight: 400;
                            color: #5f6670;
                            line-height: 1.45;
                          `}
                        >
                          30분 뒤 1.4%, 04:30부터 정상
                        </span>
                      </div>
                    </div>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        min-height: 62px;
                        border-bottom: 1px solid #e6e8eb;
                      `}
                    >
                      <i
                        style={css`
                          width: 9px;
                          height: 9px;
                          border-radius: 50%;
                          background: #1b7049;
                          flex: none;
                        `}
                      />
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 2px;
                          min-width: 0;
                        `}
                      >
                        <span
                          style={css`
                            font-size: 16px;
                            font-weight: 600;
                            color: #17191c;
                          `}
                        >
                          어제 18:00 백업 완료
                        </span>
                        <span
                          style={css`
                            font-size: 14px;
                            font-weight: 400;
                            color: #5f6670;
                            line-height: 1.45;
                          `}
                        >
                          1분 12초 걸림
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </div>
            <section
              style={css`
                box-sizing: border-box;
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
                  느린 API 먼저 보기
                </h2>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                    line-height: 1.5;
                  `}
                >
                  24시간 동안 가장 많이 부르거나 느린 것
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
                    min-width: 640px;
                    border-collapse: collapse;
                  `}
                >
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        style={css`
                          text-align: left;
                          padding: 0 16px 10px 0;
                          font-size: 14px;
                          font-weight: 500;
                          color: #5f6670;
                          border-bottom: 1px solid #c4c8ce;
                        `}
                      >
                        기능
                      </th>
                      <th
                        scope="col"
                        style={css`
                          text-align: right;
                          padding: 0 16px 10px 0;
                          font-size: 14px;
                          font-weight: 500;
                          color: #5f6670;
                          border-bottom: 1px solid #c4c8ce;
                        `}
                      >
                        부른 횟수
                      </th>
                      <th
                        scope="col"
                        style={css`
                          text-align: right;
                          padding: 0 16px 10px 0;
                          font-size: 14px;
                          font-weight: 500;
                          color: #5f6670;
                          border-bottom: 1px solid #c4c8ce;
                        `}
                      >
                        느린 응답
                      </th>
                      <th
                        scope="col"
                        style={css`
                          text-align: right;
                          padding: 0 32px 10px 0;
                          font-size: 14px;
                          font-weight: 500;
                          color: #5f6670;
                          border-bottom: 1px solid #c4c8ce;
                        `}
                      >
                        오류 비율
                      </th>
                      <th
                        scope="col"
                        style={css`
                          text-align: left;
                          padding: 0 16px 10px 0;
                          font-size: 14px;
                          font-weight: 500;
                          color: #5f6670;
                          border-bottom: 1px solid #c4c8ce;
                        `}
                      >
                        상태
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th
                        scope="row"
                        style={css`
                          padding: 13px 16px 13px 0;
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
                          <span
                            style={css`
                              font-size: 16px;
                              font-weight: 700;
                              color: #17191c;
                            `}
                          >
                            사진 올리기
                          </span>
                          <span
                            style={css`
                              font-size: 14px;
                              font-weight: 400;
                              color: #5f6670;
                            `}
                          >
                            {'POST /api/reviews/{id}/photos'}
                          </span>
                        </div>
                      </th>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                        `}
                      >
                        96
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                          font-weight: 700;
                        `}
                      >
                        1,240ms
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                          padding-right: 32px;
                        `}
                      >
                        2.1%
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                        `}
                      >
                        <span
                          style={css`
                            padding: 4px 9px;
                            border-radius: 6px;
                            background: #fbeae4;
                            color: #b03a1c;
                            font-size: 13px;
                            font-weight: 600;
                          `}
                        >
                          살펴보기
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        style={css`
                          padding: 13px 16px 13px 0;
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
                          <span
                            style={css`
                              font-size: 16px;
                              font-weight: 700;
                              color: #17191c;
                            `}
                          >
                            찾기
                          </span>
                          <span
                            style={css`
                              font-size: 14px;
                              font-weight: 400;
                              color: #5f6670;
                            `}
                          >
                            GET /api/search
                          </span>
                        </div>
                      </th>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                        `}
                      >
                        5,130
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                          font-weight: 700;
                        `}
                      >
                        486ms
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                          padding-right: 32px;
                        `}
                      >
                        0.2%
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                        `}
                      >
                        <span
                          style={css`
                            padding: 4px 9px;
                            border-radius: 6px;
                            background: #f6f0dc;
                            color: #6a5410;
                            font-size: 13px;
                            font-weight: 600;
                          `}
                        >
                          지켜보기
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        style={css`
                          padding: 13px 16px 13px 0;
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
                          <span
                            style={css`
                              font-size: 16px;
                              font-weight: 700;
                              color: #17191c;
                            `}
                          >
                            장소 목록
                          </span>
                          <span
                            style={css`
                              font-size: 14px;
                              font-weight: 400;
                              color: #5f6670;
                            `}
                          >
                            GET /api/places
                          </span>
                        </div>
                      </th>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                        `}
                      >
                        8,420
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                          font-weight: 700;
                        `}
                      >
                        212ms
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                          padding-right: 32px;
                        `}
                      >
                        0.1%
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                        `}
                      >
                        <span
                          style={css`
                            padding: 4px 9px;
                            border-radius: 6px;
                            background: #e6f3ec;
                            color: #1b7049;
                            font-size: 13px;
                            font-weight: 600;
                          `}
                        >
                          빠름
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        style={css`
                          padding: 13px 16px 13px 0;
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
                          <span
                            style={css`
                              font-size: 16px;
                              font-weight: 700;
                              color: #17191c;
                            `}
                          >
                            일정 열기
                          </span>
                          <span
                            style={css`
                              font-size: 14px;
                              font-weight: 400;
                              color: #5f6670;
                            `}
                          >
                            {'GET /api/trips/{id}'}
                          </span>
                        </div>
                      </th>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                        `}
                      >
                        2,310
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                          font-weight: 700;
                        `}
                      >
                        198ms
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                          padding-right: 32px;
                        `}
                      >
                        0.0%
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                        `}
                      >
                        <span
                          style={css`
                            padding: 4px 9px;
                            border-radius: 6px;
                            background: #e6f3ec;
                            color: #1b7049;
                            font-size: 13px;
                            font-weight: 600;
                          `}
                        >
                          빠름
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        style={css`
                          padding: 13px 16px 13px 0;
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
                          <span
                            style={css`
                              font-size: 16px;
                              font-weight: 700;
                              color: #17191c;
                            `}
                          >
                            작품 상세
                          </span>
                          <span
                            style={css`
                              font-size: 14px;
                              font-weight: 400;
                              color: #5f6670;
                            `}
                          >
                            {'GET /api/works/{id}'}
                          </span>
                        </div>
                      </th>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                        `}
                      >
                        4,870
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                          font-weight: 700;
                        `}
                      >
                        174ms
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                          text-align: right;
                          padding-right: 32px;
                        `}
                      >
                        0.1%
                      </td>
                      <td
                        style={css`
                          padding: 13px 16px 13px 0;
                          border-bottom: 1px solid #e6e8eb;
                          font-size: 15px;
                        `}
                      >
                        <span
                          style={css`
                            padding: 4px 9px;
                            border-radius: 6px;
                            background: #e6f3ec;
                            color: #1b7049;
                            font-size: 13px;
                            font-weight: 600;
                          `}
                        >
                          빠름
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }
}
