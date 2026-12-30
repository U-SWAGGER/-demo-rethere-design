import { Fragment } from 'react';
import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import Icon from '../../components/Icon.jsx';
import { css, list } from '../../lib/view.js';
import AdminRequestsLogic from './AdminRequests.logic.js';

export default class AdminRequests extends AdminRequestsLogic {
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
          <AdminSidebar counts={v.sb} active="requests" />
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
                  찾기 요청
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                    line-height: 1.5;
                  `}
                >
                  커뮤니티의 ‘찾아 주세요’에서 온 장면이에요. 표가 많은 것부터 보여요. 올리기 전에 자료로 꼭 확인해
                  주세요.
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
                  role="group"
                  aria-label="진행 상태"
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                  `}
                >
                  {list(v.filters).map((o, i) => (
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
                    {v.waiting ? (
                      <div
                        style={css`
                          padding: 18px 20px;
                          border-radius: 12px;
                          background: #f5f6f7;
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
                            찾기 시작
                          </h3>
                          <span
                            style={css`
                              font-size: 14px;
                              font-weight: 400;
                              color: #5f6670;
                              line-height: 1.5;
                            `}
                          >
                            시작하면 작품과 장면이 다른 회원에게도 보여요. 사는 집이나 개인정보가 적혀 있으면 시작하지
                            말고 닫아 주세요.
                          </span>
                        </div>
                        <div>
                          <button
                            onClick={v.start}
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
                            찾기 시작
                          </button>
                        </div>
                      </div>
                    ) : null}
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
                          요청 끝내기
                        </h3>
                      </div>
                      <div
                        role="group"
                        aria-label="끝내는 방법"
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                        `}
                      >
                        {list(v.ways).map((o, i) => (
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
                    {v.isDone ? (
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
                              htmlFor="pl"
                              style={css`
                                font-size: 15px;
                                font-weight: 600;
                              `}
                            >
                              올린 장소
                            </label>
                          </div>
                          <input
                            id="pl"
                            autoComplete="off"
                            maxLength="300"
                            value={v.q}
                            onChange={v.setQ}
                            placeholder="장소 이름으로 찾기"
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
                            gap: 6px;
                            min-width: 0;
                          `}
                        >
                          {list(v.found).map((o, i) => (
                            <Fragment key={i}>
                              <button
                                aria-pressed={o.on}
                                onClick={o.pick}
                                style={css`
                                  width: 100%;
                                  min-height: 48px;
                                  padding: 8px 14px;
                                  border: 1px solid ${o.bd};
                                  border-radius: 10px;
                                  background: ${o.bg};
                                  color: ${o.c};
                                  text-align: left;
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
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            flex-wrap: wrap;
                          `}
                        >
                          <p
                            style={css`
                              margin: 0;
                              font-size: 14px;
                              color: #5f6670;
                              line-height: 1.55;
                            `}
                          >
                            찾는 장소가 없으면 먼저 올려 주세요.
                          </p>
                          <a
                            href="#/admin/new"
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
                            촬영지 올리기
                            <Icon name="chevron-right" size={16} />
                          </a>
                        </div>
                      </div>
                    ) : null}
                    {v.isMerge ? (
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 10px;
                          min-width: 0;
                        `}
                      >
                        <span
                          style={css`
                            font-size: 15px;
                            font-weight: 600;
                            color: #17191c;
                          `}
                        >
                          합칠 요청
                        </span>
                        <div
                          style={css`
                            display: flex;
                            flex-direction: column;
                            gap: 6px;
                            min-width: 0;
                          `}
                        >
                          {list(v.found).map((o, i) => (
                            <Fragment key={i}>
                              <button
                                aria-pressed={o.on}
                                onClick={o.pick}
                                style={css`
                                  width: 100%;
                                  min-height: 48px;
                                  padding: 8px 14px;
                                  border: 1px solid ${o.bd};
                                  border-radius: 10px;
                                  background: ${o.bg};
                                  color: ${o.c};
                                  text-align: left;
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
                        <p
                          style={css`
                            margin: 0;
                            font-size: 14px;
                            color: #5f6670;
                            line-height: 1.55;
                          `}
                        >
                          기다리는 사람을 옮기고 이 요청은 지워요. 둘 다 기다리던 사람은 한 번만 세요.
                        </p>
                      </div>
                    ) : null}
                    {v.isClose ? (
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 10px;
                          min-width: 0;
                        `}
                      >
                        <span
                          style={css`
                            font-size: 15px;
                            font-weight: 600;
                            color: #17191c;
                          `}
                        >
                          닫는 까닭
                        </span>
                        <div
                          role="group"
                          aria-label="닫는 까닭"
                          style={css`
                            display: flex;
                            flex-wrap: wrap;
                            gap: 8px;
                          `}
                        >
                          {list(v.why).map((o, i) => (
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
                    {v.way ? (
                      <div>
                        <button
                          onClick={v.go}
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
                          {v.goText}
                        </button>
                      </div>
                    ) : null}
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
