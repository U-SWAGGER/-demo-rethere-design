import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { css, list } from '../../lib/view.js';
import SettleLogic from './logic.js';

export default class SettleWeb extends SettleLogic {
  render() {
    const v = this.renderVals();
    return (
      <div
        className="paper"
        style={css`
          min-height: 100vh;
          box-sizing: border-box;
          background-color: #faf3ec;
          color: #241f1a;
          font-family: Pretendard, sans-serif;
          letter-spacing: 0.005em;
          display: flex;
          flex-direction: column;
        `}
      >
        <SiteHeader nav={v.nav} active="trips" />
        <main
          style={css`
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            box-sizing: border-box;
            padding: 32px;
            display: flex;
            flex-direction: column;
            gap: 20px;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-direction: column;
              gap: 0px;
              min-width: 0;
            `}
          >
            <a
              href="#/trip"
              style={css`
                min-height: 44px;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                font-size: 16px;
                font-weight: 500;
                color: #51463d;
              `}
            >
              <Icon name="chevron-left" size={18} />
              {v.t}
            </a>
            <h1
              style={css`
                font-size: 36px;
                font-weight: 700;
                color: #241f1a;
                margin: 0;
                letter-spacing: 0.01em;
              `}
            >
              정산
            </h1>
          </div>
          {v.msg ? (
            <div
              role="status"
              style={css`
                padding: 13px 16px;
                border-radius: 18px;
                background: #dfe5d6;
                color: #3d6146;
                font-size: 16px;
                font-weight: 400;
                line-height: 1.45;
              `}
            >
              {v.msg}
            </div>
          ) : null}
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 32px 56px;
              align-items: flex-start;
            `}
          >
            <div
              style={css`
                flex: 999 1 540px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 28px;
              `}
            >
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 6px;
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
                  <h2
                    style={css`
                      margin: 0;
                      font-size: 22px;
                      font-weight: 600;
                      letter-spacing: 0.01em;
                      line-height: 1.3;
                    `}
                  >
                    {v.exn}
                  </h2>
                  <i
                    aria-hidden="true"
                    style={css`
                      flex: 1;
                      min-width: 16px;
                      height: 1px;
                      margin: 0 10px;
                      background: linear-gradient(90deg, #8b7868, rgba(139, 120, 104, 0.12));
                    `}
                  />
                  <span
                    style={css`
                      font-size: 19px;
                      font-weight: 700;
                      color: #241f1a;
                      line-height: 1.5;
                    `}
                  >
                    {v.sum}
                  </span>
                </div>
                <div>
                  {list(v.ex).map((x, i) => (
                    <Fragment key={i}>
                      <div
                        style={css`
                          display: flex;
                          align-items: center;
                          gap: 12px;
                          min-height: 70px;
                          border-bottom: 1px solid #d8cabb;
                        `}
                      >
                        <span
                          style={css`
                            width: 44px;
                            height: 44px;
                            border-radius: 12px;
                            background: rgba(190, 170, 150, 0.2);
                            display: grid;
                            place-items: center;
                            flex: none;
                          `}
                        >
                          <Icon name="receipt" size={20} />
                        </span>
                        <div
                          style={css`
                            display: flex;
                            flex-direction: column;
                            gap: 1px;
                            min-width: 0;
                            flex: 1;
                          `}
                        >
                          <span
                            style={css`
                              font-size: 18px;
                              font-weight: 400;
                              color: #241f1a;
                              line-height: 1.5;
                            `}
                          >
                            {x.t}
                          </span>
                          <span
                            style={css`
                              font-size: 15px;
                              font-weight: 400;
                              color: #51463d;
                              line-height: 1.5;
                            `}
                          >
                            {x.w}
                          </span>
                        </div>
                        <span
                          style={css`
                            font-size: 18px;
                            font-weight: 700;
                            color: #241f1a;
                            line-height: 1.5;
                          `}
                        >
                          {x.v}
                        </span>
                        <button
                          aria-label={`${x.t} 지우기`}
                          onClick={x.del}
                          style={css`
                            min-width: 44px;
                            min-height: 44px;
                            padding: 0 4px;
                            border: 0;
                            background: transparent;
                            color: #241f1a;
                            font:
                              400 16px Pretendard,
                              sans-serif;
                            display: inline-flex;
                            align-items: center;
                            justify-content: center;
                            gap: 6px;
                          `}
                        >
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#65594f"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            style={css`
                              flex: none;
                              display: block;
                            `}
                          >
                            <path d="M18 6 6 18" />
                            <path d="m6 6 12 12" />
                          </svg>
                        </button>
                      </div>
                    </Fragment>
                  ))}
                  {v.Pex?.on ? (
                    <div
                      data-pg="ex"
                      role="navigation"
                      aria-label="쪽 넘기기"
                      style={css`
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 4px;
                        padding-top: 16px;
                      `}
                    >
                      <button
                        aria-label="앞 쪽"
                        onClick={v.Pex?.prev}
                        style={css`
                          width: 40px;
                          opacity: ${v.Pex?.po};
                          height: 44px;
                          padding: 0;
                          border: 0;
                          background: transparent;
                          color: #241f1a;
                          display: grid;
                          place-items: center;
                        `}
                      >
                        <Icon name="chevron-left" size={20} />
                      </button>
                      {list(v.Pex?.ps).map((g, i) => (
                        <Fragment key={i}>
                          <button
                            aria-current={g.cur}
                            aria-label={`${g.t}쪽`}
                            onClick={g.go}
                            style={css`
                              min-width: 44px;
                              height: 44px;
                              padding: 0 4px;
                              border: 0;
                              border-radius: 999px;
                              background: ${g.bg};
                              color: ${g.c};
                              font:
                                400 17px Pretendard,
                                sans-serif;
                            `}
                          >
                            {g.t}
                          </button>
                        </Fragment>
                      ))}
                      <button
                        aria-label="다음 쪽"
                        onClick={v.Pex?.next}
                        style={css`
                          width: 40px;
                          opacity: ${v.Pex?.no};
                          height: 44px;
                          padding: 0;
                          border: 0;
                          background: transparent;
                          color: #241f1a;
                          display: grid;
                          place-items: center;
                        `}
                      >
                        <Icon name="chevron-right" size={20} />
                      </button>
                    </div>
                  ) : null}
                  {v.none ? (
                    <p
                      style={css`
                        margin: 0;
                        padding: 28px 0;
                        font-size: 17px;
                        color: #51463d;
                        text-align: center;
                      `}
                    >
                      아직 적은 지출이 없어요.
                    </p>
                  ) : null}
                </div>
              </div>
              <section
                style={css`
                  box-sizing: border-box;
                  min-width: 0;
                  padding: 22px 24px;
                  border: 1px solid #d8cabb;
                  border-radius: 18px;
                  background: rgba(255, 251, 245, 0.42);
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                `}
              >
                <h2
                  style={css`
                    font-size: 20px;
                    font-weight: 600;
                    color: #241f1a;
                    margin: 0;
                    letter-spacing: -0.015em;
                  `}
                >
                  지출 더하기
                </h2>
                <div
                  style={css`
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
                    gap: 14px;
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
                    <label
                      htmlFor="x1w"
                      style={css`
                        font-size: 16px;
                        font-weight: 400;
                      `}
                    >
                      무엇에 썼나요?
                    </label>
                    <input
                      id="x1w"
                      type="text"
                      maxLength="40"
                      autoComplete="off"
                      value={v.e1}
                      onChange={v.setA}
                      placeholder="예: 저녁 식사"
                      style={css`
                        width: 100%;
                        box-sizing: border-box;
                        min-height: 48px;
                        padding: 0 14px;
                        border: 1px solid #bfae9d;
                        border-radius: 14px;
                        background: transparent;
                        color: #241f1a;
                        font:
                          400 17px Pretendard,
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
                    <label
                      htmlFor="x2w"
                      style={css`
                        font-size: 16px;
                        font-weight: 400;
                      `}
                    >
                      얼마였나요?
                    </label>
                    <input
                      id="x2w"
                      type="text"
                      maxLength="9"
                      autoComplete="off"
                      value={v.e2}
                      onChange={v.setB}
                      placeholder="숫자만"
                      style={css`
                        width: 100%;
                        box-sizing: border-box;
                        min-height: 48px;
                        padding: 0 14px;
                        border: 1px solid #bfae9d;
                        border-radius: 14px;
                        background: transparent;
                        color: #241f1a;
                        font:
                          400 17px Pretendard,
                          sans-serif;
                      `}
                    />
                  </div>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    min-width: 0;
                  `}
                >
                  <span
                    style={css`
                      font-size: 16px;
                      font-weight: 400;
                      color: #241f1a;
                    `}
                  >
                    누가 냈나요?
                  </span>
                  <div
                    role="group"
                    aria-label="낸 사람"
                    style={css`
                      display: flex;
                      flex-wrap: wrap;
                      gap: 8px;
                    `}
                  >
                    {list(v.ws).map((o, i) => (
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
                              500 16px Pretendard,
                              sans-serif;
                          `}
                        >
                          {o.t}
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
                {v.err ? (
                  <p
                    role="alert"
                    style={css`
                      margin: 0;
                      font-size: 16px;
                      font-weight: 400;
                      color: #9a3b24;
                      line-height: 1.45;
                    `}
                  >
                    {v.err}
                  </p>
                ) : null}
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    justify-content: flex-end;
                  `}
                >
                  <button
                    onClick={v.add}
                    style={css`
                      letter-spacing: 0;
                      min-height: 46px;
                      padding: 0 18px;
                      border: 0;
                      border-radius: 999px;
                      background: #241f1a;
                      color: #fbf6ef;
                      font:
                        400 16px Pretendard,
                        sans-serif;
                    `}
                  >
                    지출 더하기
                  </button>
                </div>
              </section>
            </div>
            <aside
              style={css`
                flex: 1 1 380px;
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
                  border: 1px solid #d8cabb;
                  border-radius: 18px;
                  background: rgba(255, 251, 245, 0.42);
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
                  <span
                    style={css`
                      font-size: 16px;
                      font-weight: 500;
                      color: #51463d;
                    `}
                  >
                    모두 쓴 돈
                  </span>
                  <p
                    style={css`
                      margin: 0;
                      font-size: 34px;
                      font-weight: 700;
                      letter-spacing: 0;
                      line-height: 1.3;
                    `}
                  >
                    {v.sum}
                  </p>
                  <span
                    style={css`
                      font-size: 17px;
                      font-weight: 500;
                      color: #241f1a;
                      line-height: 1.5;
                    `}
                  >
                    {v.per}
                  </span>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    min-width: 0;
                    padding-top: 20px;
                    border-top: 1px solid #d8cabb;
                  `}
                >
                  <h2
                    style={css`
                      font-size: 20px;
                      font-weight: 600;
                      color: #241f1a;
                      margin: 0;
                      letter-spacing: -0.015em;
                    `}
                  >
                    이렇게 보내면 끝나요
                  </h2>
                  {list(v.tf).map((x, i) => (
                    <Fragment key={i}>
                      <div
                        style={css`
                          min-height: 62px;
                          display: flex;
                          align-items: center;
                          gap: 12px;
                          padding: 0 16px;
                          border-radius: 18px;
                          background: ${x.bg};
                        `}
                      >
                        <span
                          style={css`
                            font-size: 17px;
                            font-weight: 400;
                            color: #241f1a;
                            line-height: 1.5;
                          `}
                        >
                          {x.a}
                        </span>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#65594f"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={css`
                            flex: none;
                            display: block;
                          `}
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                        <span
                          style={css`
                            font-size: 17px;
                            font-weight: 400;
                            color: #241f1a;
                            line-height: 1.5;
                            flex: 1;
                          `}
                        >
                          {x.b}
                        </span>
                        <span
                          style={css`
                            font-size: 19px;
                            font-weight: 700;
                            color: #241f1a;
                            line-height: 1.5;
                          `}
                        >
                          {x.v}
                        </span>
                      </div>
                    </Fragment>
                  ))}
                  {v.tfn ? (
                    <p
                      style={css`
                        margin: 0;
                        font-size: 15px;
                        color: #51463d;
                        line-height: 1.55;
                      `}
                    >
                      주고받을 돈이 없어요.
                    </p>
                  ) : null}
                </div>
                <button
                  onClick={v.copy}
                  style={css`
                    letter-spacing: 0;
                    width: 100%;
                    min-height: 52px;
                    border: 0;
                    border-radius: 999px;
                    background: #241f1a;
                    color: #fbf6ef;
                    font:
                      400 17px Pretendard,
                      sans-serif;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                  `}
                >
                  <Icon name="copy" size={18} />
                  {v.cp}
                </button>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #51463d;
                    text-align: center;
                  `}
                >
                  메시지 앱에 붙여 넣어 일행에게 보내세요.
                </span>
              </section>
            </aside>
          </div>
        </main>
      </div>
    );
  }
}
