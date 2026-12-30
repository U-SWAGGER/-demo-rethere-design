import { Fragment } from 'react';
import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import Icon from '../../components/Icon.jsx';
import { css, list } from '../../lib/view.js';
import AdminNewsLogic from './AdminNews.logic.js';

export default class AdminNews extends AdminNewsLogic {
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
          <AdminSidebar counts={v.sb} active="news" />
          <div
            style={css`
              flex: 999 1 600px;
              min-width: 0;
              box-sizing: border-box;
              padding: 28px 32px 40px;
              display: flex;
              flex-direction: column;
              gap: 22px;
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
                  소식 보내기
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                    line-height: 1.5;
                  `}
                >
                  새 소식을 받겠다고 한 214명의 알림함으로 바로 가요.
                </span>
              </div>
            </div>
            <div
              role="status"
              style={css`
                display: contents;
              `}
            >
              {v.msg ? (
                <div
                  style={css`
                    padding: 13px 16px;
                    border-radius: 10px;
                    background: #e6f3ec;
                    color: #1b7049;
                    font-size: 15px;
                    font-weight: 600;
                    line-height: 1.45;
                  `}
                >
                  {v.msg}
                </div>
              ) : null}
            </div>
            <div
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 24px;
                align-items: flex-start;
              `}
            >
              <section
                style={css`
                  flex: 999 1 460px;
                  min-width: 0;
                  box-sizing: border-box;
                  padding: 24px 26px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  display: flex;
                  flex-direction: column;
                  gap: 18px;
                `}
              >
                <h2
                  style={css`
                    font-size: 20px;
                    font-weight: 700;
                    color: #17191c;
                    margin: 0;
                  `}
                >
                  새 소식 쓰기
                </h2>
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
                      justify-content: space-between;
                      gap: 8px;
                    `}
                  >
                    <label
                      htmlFor="nt"
                      style={css`
                        font-size: 15px;
                        font-weight: 600;
                      `}
                    >
                      제목
                    </label>
                    <span
                      style={css`
                        font-size: 14px;
                        font-weight: 400;
                        color: #5f6670;
                      `}
                    >
                      {v.tc}
                      {' / 50'}
                    </span>
                  </div>
                  <input
                    id="nt"
                    autoComplete="off"
                    maxLength="50"
                    value={v.ti}
                    onChange={v.setT}
                    placeholder="예: 새 작품이 들어왔어요"
                    style={css`
                      width: 100%;
                      box-sizing: border-box;
                      min-height: 48px;
                      padding: 0 14px;
                      border: 1px solid #c4c8ce;
                      border-radius: 10px;
                      background: #fff;
                      color: #17191c;
                      font:
                        400 16px Pretendard,
                        sans-serif;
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
                      justify-content: space-between;
                      gap: 8px;
                    `}
                  >
                    <label
                      htmlFor="nn"
                      style={css`
                        font-size: 15px;
                        font-weight: 600;
                      `}
                    >
                      설명
                    </label>
                    <span
                      style={css`
                        font-size: 14px;
                        font-weight: 400;
                        color: #5f6670;
                      `}
                    >
                      {v.nc}
                      {' / 100'}
                    </span>
                  </div>
                  <input
                    id="nn"
                    autoComplete="off"
                    maxLength="100"
                    value={v.no}
                    onChange={v.setN}
                    placeholder="예: 촬영지 세 곳을 지도에서 볼 수 있어요"
                    style={css`
                      width: 100%;
                      box-sizing: border-box;
                      min-height: 48px;
                      padding: 0 14px;
                      border: 1px solid #c4c8ce;
                      border-radius: 10px;
                      background: #fff;
                      color: #17191c;
                      font:
                        400 16px Pretendard,
                        sans-serif;
                    `}
                  />
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    min-width: 0;
                  `}
                >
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
                        justify-content: space-between;
                        gap: 8px;
                      `}
                    >
                      <label
                        htmlFor="np"
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                        `}
                      >
                        눌렀을 때 갈 화면
                      </label>
                    </div>
                    <input
                      id="np"
                      autoComplete="off"
                      maxLength="200"
                      value={v.pa}
                      onChange={v.setP}
                      placeholder="예: /works/1"
                      style={css`
                        width: 100%;
                        box-sizing: border-box;
                        min-height: 48px;
                        padding: 0 14px;
                        border: 1px solid #c4c8ce;
                        border-radius: 10px;
                        background: #fff;
                        color: #17191c;
                        font:
                          400 16px Pretendard,
                          sans-serif;
                      `}
                    />
                  </div>
                  <div
                    role="group"
                    aria-label="자주 쓰는 화면"
                    style={css`
                      display: flex;
                      flex-wrap: wrap;
                      gap: 8px;
                    `}
                  >
                    {list(v.paths).map((o, i) => (
                      <Fragment key={i}>
                        <button
                          aria-pressed={o.on}
                          onClick={o.pick}
                          style={css`
                            min-height: 44px;
                            padding: 0 16px;
                            border: 1px solid ${o.bd};
                            border-radius: 22px;
                            background: ${o.bg};
                            color: ${o.c};
                            font:
                              500 15px Pretendard,
                              sans-serif;
                          `}
                        >
                          {o.t}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
                <div
                  role="alert"
                  style={css`
                    display: contents;
                  `}
                >
                  {v.err ? (
                    <p
                      style={css`
                        margin: 0;
                        font-size: 15px;
                        font-weight: 600;
                        color: #b03a1c;
                        line-height: 1.45;
                      `}
                    >
                      {v.err}
                    </p>
                  ) : null}
                </div>
                {v.ask ? (
                  <div
                    role="group"
                    aria-label="한 번 더 확인"
                    style={css`
                      padding: 18px 20px;
                      border: 1px solid #e3b7ab;
                      border-radius: 12px;
                      background: #fdf5f2;
                      display: flex;
                      flex-direction: column;
                      gap: 12px;
                    `}
                  >
                    <div
                      style={css`
                        display: flex;
                        flex-direction: column;
                        gap: 4px;
                      `}
                    >
                      <b
                        style={css`
                          font-size: 17px;
                        `}
                      >
                        {v.ask?.t}
                      </b>
                      <span
                        style={css`
                          font-size: 15px;
                          color: #3c424a;
                          line-height: 1.55;
                        `}
                      >
                        {v.ask?.b}
                      </span>
                    </div>
                    <div
                      style={css`
                        display: flex;
                        flex-wrap: wrap;
                        gap: 8px;
                      `}
                    >
                      <button
                        onClick={v.ask?.yes}
                        style={css`
                          min-height: 46px;
                          padding: 0 18px;
                          border: 0;
                          border-radius: 10px;
                          background: #b03a1c;
                          color: #fff;
                          font:
                            600 15px Pretendard,
                            sans-serif;
                        `}
                      >
                        {v.ask?.y}
                      </button>
                      <button
                        onClick={v.ask?.no}
                        style={css`
                          min-height: 46px;
                          padding: 0 18px;
                          border: 0;
                          border-radius: 10px;
                          background: #fff;
                          color: #17191c;
                          font:
                            600 15px Pretendard,
                            sans-serif;
                          border: 1px solid #c4c8ce;
                        `}
                      >
                        취소
                      </button>
                    </div>
                  </div>
                ) : null}
                {v.idle ? (
                  <div>
                    <button
                      onClick={v.send}
                      style={css`
                        min-height: 46px;
                        padding: 0 18px;
                        border: 0;
                        border-radius: 10px;
                        background: #17191c;
                        color: #fff;
                        font:
                          600 15px Pretendard,
                          sans-serif;
                      `}
                    >
                      보내기
                    </button>
                  </div>
                ) : null}
                <p
                  style={css`
                    margin: 0;
                    font-size: 14px;
                    color: #5f6670;
                    line-height: 1.55;
                  `}
                >
                  밤 9시부터 아침 8시까지는 보낼 수 없어요. 보낸 뒤에는 고치거나 거둘 수 없어요.
                </p>
              </section>
              <section
                style={css`
                  flex: 1 1 300px;
                  min-width: 0;
                  display: flex;
                  flex-direction: column;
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
                  <h3
                    style={css`
                      font-size: 17px;
                      font-weight: 700;
                      color: #17191c;
                      margin: 0;
                    `}
                  >
                    받는 사람에게 보이는 모습
                  </h3>
                  <span
                    style={css`
                      font-size: 14px;
                      font-weight: 400;
                      color: #5f6670;
                      line-height: 1.5;
                    `}
                  >
                    제목 앞에 (광고)가 저절로 붙어요.
                  </span>
                </div>
                <div
                  style={css`
                    border: 1px solid #e6e8eb;
                    border-radius: 14px;
                    overflow: hidden;
                  `}
                >
                  <div
                    style={css`
                      padding: 13px 18px;
                      border-bottom: 1px solid #e6e8eb;
                      font-size: 16px;
                      font-weight: 700;
                    `}
                  >
                    알림
                  </div>
                  <div
                    style={css`
                      padding: 16px 18px;
                      display: flex;
                      gap: 14px;
                    `}
                  >
                    <span
                      style={css`
                        width: 40px;
                        height: 40px;
                        flex: none;
                        border-radius: 50%;
                        background: #f5f6f7;
                        display: grid;
                        place-items: center;
                      `}
                    >
                      <Icon name="megaphone" size={19} />
                    </span>
                    <div
                      style={css`
                        min-width: 0;
                        display: flex;
                        flex-direction: column;
                        gap: 3px;
                        overflow-wrap: anywhere;
                      `}
                    >
                      <b
                        style={css`
                          font-size: 16px;
                          line-height: 1.4;
                        `}
                      >
                        {'(광고) '}
                        {v.pt}
                      </b>
                      <span
                        style={css`
                          font-size: 15px;
                          color: #3c424a;
                          line-height: 1.5;
                        `}
                      >
                        {v.pn}
                      </span>
                      <span
                        style={css`
                          font-size: 14px;
                          color: #5f6670;
                        `}
                      >
                        방금
                      </span>
                    </div>
                  </div>
                </div>
              </section>
            </div>
            <section
              style={css`
                display: flex;
                flex-direction: column;
                gap: 14px;
              `}
            >
              <h2
                style={css`
                  font-size: 20px;
                  font-weight: 700;
                  color: #17191c;
                  margin: 0;
                `}
              >
                보낸 소식
              </h2>
              <ul
                style={css`
                  list-style: none;
                  margin: 0;
                  padding: 0;
                `}
              >
                {list(v.sent).map((x, i) => (
                  <Fragment key={i}>
                    <li
                      style={css`
                        padding: 15px 0;
                        border-top: 1px solid #e6e8eb;
                        display: flex;
                        flex-wrap: wrap;
                        gap: 6px 24px;
                        align-items: baseline;
                      `}
                    >
                      <div
                        style={css`
                          flex: 1 1 320px;
                          min-width: 0;
                          display: flex;
                          flex-direction: column;
                          gap: 3px;
                        `}
                      >
                        <b
                          style={css`
                            font-size: 16px;
                          `}
                        >
                          {x.t}
                        </b>
                        <span
                          style={css`
                            font-size: 15px;
                            color: #3c424a;
                          `}
                        >
                          {x.n}
                        </span>
                      </div>
                      <span
                        style={css`
                          flex: 0 1 110px;
                          font-size: 14px;
                          color: #5f6670;
                        `}
                      >
                        {x.p}
                      </span>
                      <span
                        style={css`
                          flex: 0 1 150px;
                          font-size: 14px;
                          color: #5f6670;
                        `}
                      >
                        {x.at}
                      </span>
                      <span
                        style={css`
                          flex: 0 0 56px;
                          text-align: right;
                          font-size: 15px;
                          font-weight: 600;
                        `}
                      >
                        {x.c}명
                      </span>
                    </li>
                  </Fragment>
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    );
  }
}
