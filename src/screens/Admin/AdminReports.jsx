import { Fragment } from 'react';
import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import Icon from '../../components/Icon.jsx';
import { css, list } from '../../lib/view.js';
import AdminReportsLogic from './AdminReports.logic.js';

export default class AdminReports extends AdminReportsLogic {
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
          <AdminSidebar counts={v.sb} active="reports" />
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
                  리뷰 신고
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                    line-height: 1.5;
                  `}
                >
                  먼저 들어온 신고부터 보여요. 신고한 사람은 관리자에게도 보이지 않아요.
                </span>
              </div>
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
                aria-label="목록"
                style={css`
                  flex: 1 1 290px;
                  max-width: 360px;
                  min-width: 0;
                  box-sizing: border-box;
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                  `}
                >
                  {list(v.items).map((r, i) => (
                    <Fragment key={i}>
                      <button
                        aria-pressed={r.on}
                        onClick={r.pick}
                        style={css`
                          width: 100%;
                          box-sizing: border-box;
                          flex: none;
                          padding: 12px 14px;
                          border: 0;
                          border-radius: 10px;
                          background: ${r.bg};
                          color: #17191c;
                          text-align: left;
                          font-family: Pretendard, sans-serif;
                          display: flex;
                          flex-direction: column;
                          gap: 3px;
                        `}
                      >
                        <span
                          style={css`
                            display: flex;
                            justify-content: space-between;
                            gap: 10px;
                            font-size: 16px;
                            font-weight: 600;
                          `}
                        >
                          <span
                            style={css`
                              min-width: 0;
                            `}
                          >
                            {r.t}
                          </span>
                          <span
                            style={css`
                              flex: none;
                              font-size: 14px;
                              color: ${r.rc};
                            `}
                          >
                            {r.r}
                          </span>
                        </span>
                        <span
                          style={css`
                            font-size: 14px;
                            color: #5f6670;
                            line-height: 1.45;
                          `}
                        >
                          {r.b}
                        </span>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </section>
              <section
                aria-label="자세히"
                style={css`
                  flex: 999 1 460px;
                  min-width: 0;
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                `}
              >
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
                {v.none ? (
                  <div
                    style={css`
                      padding: 56px 24px;
                      border: 1px solid #e6e8eb;
                      border-radius: 14px;
                      text-align: center;
                      display: flex;
                      flex-direction: column;
                      gap: 6px;
                    `}
                  >
                    <b
                      style={css`
                        font-size: 19px;
                      `}
                    >
                      모두 확인했어요
                    </b>
                    <span
                      style={css`
                        font-size: 15px;
                        color: #5f6670;
                      `}
                    >
                      새로 들어오면 여기에 모여요.
                    </span>
                  </div>
                ) : null}
                {v.has ? (
                  <div
                    style={css`
                      box-sizing: border-box;
                      padding: 24px 26px;
                      border: 1px solid #e6e8eb;
                      border-radius: 14px;
                      display: flex;
                      flex-direction: column;
                      gap: 18px;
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
                          gap: 3px;
                          min-width: 0;
                        `}
                      >
                        <h2
                          style={css`
                            margin: 0;
                            font-size: 24px;
                            font-weight: 700;
                            letter-spacing: -0.02em;
                          `}
                        >
                          {v.cur?.t}
                        </h2>
                        <span
                          style={css`
                            font-size: 15px;
                            color: #5f6670;
                          `}
                        >
                          {v.cur?.sub}
                        </span>
                      </div>
                    </div>
                    <dl
                      style={css`
                        margin: 0;
                        display: flex;
                        flex-direction: column;
                      `}
                    >
                      {list(v.facts).map((f, i) => (
                        <Fragment key={i}>
                          <div
                            style={css`
                              display: flex;
                              gap: 16px;
                              padding: 11px 0;
                              border-bottom: 1px solid #e6e8eb;
                            `}
                          >
                            <dt
                              style={css`
                                flex: 0 0 108px;
                                font-size: 15px;
                                color: #5f6670;
                              `}
                            >
                              {f.k}
                            </dt>
                            <dd
                              style={css`
                                margin: 0;
                                flex: 1;
                                min-width: 0;
                                font-size: 16px;
                                line-height: 1.5;
                                overflow-wrap: anywhere;
                              `}
                            >
                              {f.v}
                            </dd>
                          </div>
                        </Fragment>
                      ))}
                    </dl>
                    <button
                      role="checkbox"
                      aria-checked={v.nv}
                      onClick={v.flip}
                      style={css`
                        min-height: 48px;
                        padding: 10px 0;
                        border: 0;
                        background: transparent;
                        color: #17191c;
                        text-align: left;
                        font-family: Pretendard, sans-serif;
                        display: flex;
                        gap: 12px;
                        align-items: flex-start;
                      `}
                    >
                      <span
                        style={css`
                          width: 24px;
                          height: 24px;
                          box-sizing: border-box;
                          flex: none;
                          border: 1.5px solid ${v.nvBd};
                          border-radius: 6px;
                          background: ${v.nvBg};
                          display: grid;
                          place-items: center;
                        `}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#fff"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={css`
                            flex: none;
                            display: block;
                          `}
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      </span>
                      <span
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 3px;
                        `}
                      >
                        <span
                          style={css`
                            font-size: 16px;
                            font-weight: 600;
                          `}
                        >
                          가지 않고 쓴 리뷰예요
                        </span>
                        <span
                          style={css`
                            font-size: 14px;
                            color: #5f6670;
                            line-height: 1.5;
                          `}
                        >
                          표시하고 지우면 현장 상태로 답한 것도 빼고, 마지막 확인일을 다시 계산해요.
                        </span>
                      </span>
                    </button>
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
                      <div
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                        `}
                      >
                        <button
                          onClick={v.del}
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
                          리뷰 지우기
                        </button>
                        <button
                          onClick={v.keep}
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
                          그대로 두기
                        </button>
                      </div>
                    ) : null}
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 20px;
                        border-top: 1px solid #e6e8eb;
                        padding-top: 8px;
                        flex-wrap: wrap;
                      `}
                    >
                      <a
                        onClick={v.toPlace}
                        href="#/place"
                        style={css`
                          min-height: 44px;
                          display: inline-flex;
                          align-items: center;
                          gap: 6px;
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        리뷰 보러 가기
                        <Icon name="chevron-right" size={16} />
                      </a>
                      <a
                        onClick={v.toUser}
                        href="#/admin/users"
                        style={css`
                          min-height: 44px;
                          display: inline-flex;
                          align-items: center;
                          gap: 6px;
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        쓴 사람의 계정
                        <Icon name="chevron-right" size={16} />
                      </a>
                    </div>
                  </div>
                ) : null}
              </section>
            </div>
          </div>
        </main>
      </div>
    );
  }
}
