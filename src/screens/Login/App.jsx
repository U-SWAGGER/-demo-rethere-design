import { Fragment } from 'react';
import * as img from '../../data/images.js';
import { LOGO_WIDE } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import LoginLogic from './logic.js';

export default class LoginApp extends LoginLogic {
  render() {
    const v = this.renderVals();
    return (
      <div
        className="paper"
        style={css`
          width: 100%;
          max-width: 390px;
          min-height: 844px;
          margin: 0 auto;
          box-sizing: border-box;
          overflow: clip;
          position: relative;
          background-color: #faf3ec;
          color: #241f1a;
          font-family: Pretendard, sans-serif;
          letter-spacing: 0.005em;
          display: flex;
          flex-direction: column;
        `}
      >
        <div
          style={css`
            position: relative;
            flex: 1;
            min-height: 552px;
            overflow: hidden;
          `}
        >
          <img
            className="plain"
            src={img.filmShadow}
            alt=""
            style={css`
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              object-fit: cover;
              object-position: 6% 50%;
            `}
          />
          <i
            aria-hidden="true"
            style={css`
              position: absolute;
              inset: 0;
              background: rgba(30, 24, 19, 0.3);
            `}
          />
          <div
            style={css`
              position: absolute;
              left: 150px;
              top: 36%;
            `}
          >
            <a
              href="#/"
              aria-label="RE:THERE 홈"
              style={css`
                display: block;
              `}
            >
              <svg
                width="206"
                height="92.2"
                viewBox="10 8 335 150"
                aria-hidden="true"
                style={css`
                  flex: none;
                  display: block;
                `}
              >
                <path d={LOGO_WIDE} fill="#f0e4d9" />
              </svg>
            </a>
          </div>
          {v.one ? (
            <h1
              style={css`
                font-size: 19px;
                font-weight: 700;
                color: #f0e4d9;
                margin: 0;
                position: absolute;
                left: 155px;
                top: calc(36% + 118px);
                letter-spacing: 0.08em;
                line-height: 1.7;
              `}
            >
              다시 보고 싶은
              <br />
              장면이 있으신가요?
            </h1>
          ) : null}
          {v.two ? (
            <h1
              style={css`
                font-size: 19px;
                font-weight: 700;
                color: #f0e4d9;
                margin: 0;
                position: absolute;
                left: 155px;
                top: calc(36% + 118px);
                letter-spacing: 0.08em;
                line-height: 1.7;
              `}
            >
              이름만 정하면
              <br />
              끝나요
            </h1>
          ) : null}
        </div>
        <section
          style={css`
            flex: none;
            position: relative;
            background: #f9f3eb;
            padding: 22px 24px 28px;
            display: flex;
            flex-direction: column;
            gap: 12px;
          `}
        >
          {v.one ? (
            <>
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 10px;
                `}
              >
                {list(v.socs).map((x, i) => (
                  <Fragment key={i}>
                    <button
                      onClick={x.go}
                      style={css`
                        letter-spacing: 0;
                        position: relative;
                        width: 100%;
                        min-height: 54px;
                        padding: 0 48px;
                        box-sizing: border-box;
                        border: 1px solid ${x.bd};
                        border-radius: 999px;
                        background: ${x.bg};
                        color: ${x.c};
                        font:
                          600 17px Pretendard,
                          sans-serif;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                      `}
                    >
                      <span
                        aria-hidden="true"
                        style={css`
                          position: absolute;
                          left: 18px;
                          top: 0;
                          bottom: 0;
                          width: 24px;
                          display: grid;
                          place-items: center;
                        `}
                      >
                        {x.isK ? (
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            style={css`
                              display: block;
                            `}
                          >
                            <path
                              fill="#000000"
                              d="M12 3C6.477 3 2 6.463 2 10.691c0 2.724 1.86 5.116 4.657 6.47l-.95 3.487c-.084.308.268.554.538.376l4.183-2.76c.512.05 1.036.078 1.572.078 5.523 0 10-3.463 10-7.691S17.523 3 12 3z"
                            />
                          </svg>
                        ) : null}
                        {x.isN ? (
                          <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            style={css`
                              display: block;
                            `}
                          >
                            <path
                              fill="#ffffff"
                              d="M16.273 12.845 7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845z"
                            />
                          </svg>
                        ) : null}
                        {x.isG ? (
                          <svg
                            width="21"
                            height="21"
                            viewBox="0 0 48 48"
                            style={css`
                              display: block;
                            `}
                          >
                            <path
                              fill="#EA4335"
                              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                            />
                            <path
                              fill="#4285F4"
                              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                            />
                            <path
                              fill="#34A853"
                              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                            />
                          </svg>
                        ) : null}
                      </span>
                      <span>{x.t}</span>
                    </button>
                  </Fragment>
                ))}
              </div>
              <span
                style={css`
                  font-size: 15px;
                  font-weight: 400;
                  color: #51463d;
                  text-align: center;
                  line-height: 1.6;
                `}
              >
                찾고 보는 것은 로그인 없이 할 수 있어요.
                <br />
                리뷰, 일정, 저장에만 필요해요.
              </span>
            </>
          ) : null}
          {v.two ? (
            <>
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 7px;
                  min-width: 0;
                `}
              >
                <label
                  htmlFor="jnapp"
                  style={css`
                    font-size: 16px;
                    font-weight: 400;
                  `}
                >
                  이름
                </label>
                <input
                  id="jnapp"
                  type="text"
                  maxLength="12"
                  autoComplete="off"
                  value={v.nm}
                  onChange={v.setNm}
                  placeholder="12자까지"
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
              <div>
                <button
                  role="checkbox"
                  aria-checked={v.all?.on}
                  onClick={v.all?.go}
                  style={css`
                    width: 100%;
                    min-height: 48px;
                    padding: 6px 0;
                    border: 0;
                    background: transparent;
                    color: #241f1a;
                    text-align: left;
                    font:
                      500 16px Pretendard,
                      sans-serif;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                  `}
                >
                  <span
                    style={css`
                      width: 22px;
                      height: 22px;
                      box-sizing: border-box;
                      flex: none;
                      border: 1.5px solid ${v.all?.kb};
                      border-radius: 6px;
                      background: ${v.all?.kg};
                      display: grid;
                      place-items: center;
                    `}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#f9f3eb"
                      strokeWidth="3.2"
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
                      font-size: 17px;
                      font-weight: 700;
                      color: #241f1a;
                    `}
                  >
                    모두 동의해요
                  </span>
                </button>
                <div
                  style={css`
                    border-top: 1px solid #d8cabb;
                    padding-top: 4px;
                  `}
                >
                  {list(v.ags).map((x, i) => (
                    <Fragment key={i}>
                      <button
                        role="checkbox"
                        aria-checked={x.on}
                        onClick={x.go}
                        style={css`
                          width: 100%;
                          min-height: 48px;
                          padding: 6px 0;
                          border: 0;
                          background: transparent;
                          color: #241f1a;
                          text-align: left;
                          font:
                            500 16px Pretendard,
                            sans-serif;
                          display: flex;
                          align-items: center;
                          gap: 12px;
                        `}
                      >
                        <span
                          style={css`
                            width: 22px;
                            height: 22px;
                            box-sizing: border-box;
                            flex: none;
                            border: 1.5px solid ${x.kb};
                            border-radius: 6px;
                            background: ${x.kg};
                            display: grid;
                            place-items: center;
                          `}
                        >
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f9f3eb"
                            strokeWidth="3.2"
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
                        {x.t}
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
              <a
                href="#/"
                onClick={v.done}
                style={css`
                  letter-spacing: 0;
                  min-height: 54px;
                  box-sizing: border-box;
                  padding: 0 20px;
                  border-radius: 999px;
                  background: #241f1a;
                  color: #fbf6ef;
                  font-size: 17px;
                  font-weight: 400;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  gap: 8px;
                  border-radius: 999px;
                `}
              >
                가입 마치기
              </a>
              <div
                style={css`
                  display: flex;
                  align-items: center;
                  gap: 4px;
                  justify-content: center;
                `}
              >
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #51463d;
                    line-height: 1.5;
                  `}
                >
                  {v.by}
                </span>
                <button
                  onClick={v.back}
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
                  다른 계정
                </button>
              </div>
            </>
          ) : null}
        </section>
      </div>
    );
  }
}
