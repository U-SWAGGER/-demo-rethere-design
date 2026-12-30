import { Fragment } from 'react';
import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import Icon from '../../components/Icon.jsx';
import { css, list } from '../../lib/view.js';
import AdminChecksLogic from './AdminChecks.logic.js';

export default class AdminChecks extends AdminChecksLogic {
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
          <AdminSidebar counts={v.sb} active="checks" />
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
                  달라진 곳
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                    line-height: 1.5;
                  `}
                >
                  리뷰에서 그대로가 아니라고 답한 곳이에요. 먼저 들어온 것부터 보여요.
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
                    <div
                      style={css`
                        display: flex;
                        flex-direction: column;
                        gap: 12px;
                        min-width: 0;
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
                          바꿀 상태
                        </h3>
                        <span
                          style={css`
                            font-size: 14px;
                            font-weight: 400;
                            color: #5f6670;
                            line-height: 1.5;
                          `}
                        >
                          바꾸면 방문한 날이 마지막 확인일에 반영돼요.
                        </span>
                      </div>
                      <div
                        role="group"
                        aria-label="바꿀 상태"
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                        `}
                      >
                        {list(v.opts).map((o, i) => (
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
                    {v.wrong ? (
                      <p
                        style={css`
                          margin: 0;
                          font-size: 14px;
                          color: #5f6670;
                          line-height: 1.55;
                        `}
                      >
                        위치나 주소는 여기서 바뀌지 않아요. 장소 자료에서 고쳐 주세요.
                      </p>
                    ) : null}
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
                    <div
                      style={css`
                        display: flex;
                        flex-wrap: wrap;
                        gap: 8px;
                      `}
                    >
                      <button
                        onClick={v.save}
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
                        상태 바꾸기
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
                        장소 보기
                        <Icon name="chevron-right" size={16} />
                      </a>
                      <a
                        onClick={v.toEdit}
                        href="#/admin/places"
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
                        장소 자료 고치기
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
