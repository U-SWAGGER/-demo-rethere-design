import { Fragment } from 'react';
import SiteHeader from '../../components/SiteHeader.jsx';
import { MAP_BORDER, MAP_FOREST, MAP_LAND, MAP_ROAD } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import SharedTripLogic from './logic.js';

export default class SharedTripWeb extends SharedTripLogic {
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
        <SiteHeader nav={v.nav} />
        <main
          style={css`
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            box-sizing: border-box;
            padding: 32px;
            display: flex;
            flex-direction: column;
            gap: 24px;
          `}
        >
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
                <h1
                  style={css`
                    margin: 0;
                    font-size: 36px;
                    font-weight: 700;
                    letter-spacing: 0.01em;
                    line-height: 1.3;
                  `}
                >
                  {v.t}
                </h1>
                <span
                  style={css`
                    font-size: 17px;
                    font-weight: 400;
                    color: #51463d;
                    line-height: 1.5;
                  `}
                >
                  {v.d}
                </span>
              </div>
              <section
                aria-label="날짜별 일정"
                style={css`
                  min-width: 0;
                `}
              >
                <div
                  role="group"
                  aria-label="며칠째 일정을 볼까요"
                  style={css`
                    display: flex;
                    gap: 8px;
                    overflow-x: auto;
                    padding-bottom: 8px;
                  `}
                >
                  {list(v.tabs).map((d, i) => (
                    <Fragment key={i}>
                      <button
                        type="button"
                        aria-pressed={d.on}
                        onClick={d.pick}
                        style={css`
                          flex: none;
                          min-height: 44px;
                          padding: 0 18px;
                          border: 1px solid ${d.bd};
                          border-radius: 999px;
                          background: ${d.bg};
                          color: ${d.c};
                          font:
                            500 16px Pretendard,
                            sans-serif;
                          white-space: nowrap;
                        `}
                      >
                        {d.t}
                      </button>
                    </Fragment>
                  ))}
                </div>
                {v.none ? (
                  <p
                    style={css`
                      margin: 0;
                      padding: 18px 0;
                      font-size: 16px;
                      color: #51463d;
                      line-height: 1.5;
                    `}
                  >
                    이날은 정해 둔 일정이 없어요.
                  </p>
                ) : null}
                {list(v.items).map((x, i) => (
                  <Fragment key={i}>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        min-height: 60px;
                        border-bottom: 1px solid #d8cabb;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                          color: #241f1a;
                          line-height: 1.5;
                          width: 52px;
                          flex: none;
                        `}
                      >
                        {x.tm}
                      </span>
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 1px;
                          min-width: 0;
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
                          {x.b}
                        </span>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </section>
            </div>
            <aside
              style={css`
                flex: 1 1 400px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 20px;
              `}
            >
              <div
                style={css`
                  height: 300px;
                  display: flex;
                  border-radius: 18px;
                  overflow: hidden;
                `}
              >
                <div
                  style={css`
                    container-type: size;
                    position: relative;
                    overflow: hidden;
                    background: #cfd6d2;
                    flex: 1;
                  `}
                >
                  <div
                    className="mapmove"
                    style={css`
                      position: absolute;
                      left: ${v.mp?.tx};
                      top: ${v.mp?.ty};
                      width: ${v.mp?.w};
                      aspect-ratio: 8 / 9;
                    `}
                  >
                    <svg
                      viewBox="0 0 800 900"
                      aria-hidden="true"
                      style={css`
                        position: absolute;
                        inset: 0;
                        display: block;
                        width: 100%;
                        height: 100%;
                      `}
                    >
                      <path d={MAP_LAND} vectorEffect="non-scaling-stroke" fill="#f3e9de" />
                      <path d={MAP_FOREST} vectorEffect="non-scaling-stroke" fill="#dddccf" />
                      <path
                        d={MAP_BORDER}
                        vectorEffect="non-scaling-stroke"
                        fill="none"
                        stroke="#f9f3eb"
                        strokeWidth="1.8"
                      />
                      <path
                        d={MAP_ROAD}
                        vectorEffect="non-scaling-stroke"
                        fill="none"
                        stroke="#dfc79d"
                        strokeWidth="2.4"
                      />
                      <path
                        d={v.mp?.line}
                        vectorEffect="non-scaling-stroke"
                        fill="none"
                        stroke="#8b7868"
                        strokeWidth="1.5"
                        strokeDasharray="1 6"
                        strokeLinecap="round"
                      />
                      <path
                        ref={v.roadP}
                        d={v.mp?.line}
                        vectorEffect="non-scaling-stroke"
                        fill="none"
                        stroke="#241f1a"
                        strokeWidth="2.6"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                    </svg>
                    {list(v.mp?.pins).map((p, i) => (
                      <Fragment key={i}>
                        <div
                          style={css`
                            position: absolute;
                            left: ${p.x};
                            top: ${p.y};
                            z-index: ${p.zi};
                            transform: translate(-50%, -50%);
                          `}
                        >
                          {p.big ? (
                            <button
                              onClick={p.go}
                              style={css`
                                min-height: 40px;
                                padding: 0 16px;
                                border: 1px solid ${p.bd};
                                border-radius: 20px;
                                background: ${p.bg};
                                color: ${p.c};
                                font:
                                  400 16px Pretendard,
                                  sans-serif;
                                white-space: nowrap;
                              `}
                            >
                              {p.t}
                            </button>
                          ) : null}
                          {p.dot ? (
                            <button
                              aria-label={p.l}
                              title={p.l}
                              onClick={p.go}
                              style={css`
                                width: 32px;
                                height: 32px;
                                padding: 7px;
                                border: 0;
                                background: transparent;
                              `}
                            >
                              <i
                                style={css`
                                  display: block;
                                  width: 18px;
                                  height: 18px;
                                  box-sizing: border-box;
                                  border: 2.5px solid #f9f3eb;
                                  border-radius: 50%;
                                  background: ${p.bg};
                                  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
                                `}
                              />
                            </button>
                          ) : null}
                          {p.num ? (
                            <button
                              data-stop="1"
                              aria-label={p.l}
                              onClick={p.go}
                              style={css`
                                width: 32px;
                                height: 32px;
                                padding: 0;
                                border: 2.5px solid #f9f3eb;
                                border-radius: 50%;
                                background: #241f1a;
                                color: #fbf6ef;
                                font:
                                  400 15px Pretendard,
                                  sans-serif;
                                box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
                              `}
                            >
                              {p.n}
                            </button>
                          ) : null}
                          {p.lab ? (
                            <span
                              style={css`
                                position: absolute;
                                left: 50%;
                                top: 100%;
                                transform: translateX(-50%);
                                padding: 3px 8px;
                                border-radius: 8px;
                                background: rgba(255, 255, 255, 0.94);
                                font-size: 13px;
                                font-weight: 700;
                                white-space: nowrap;
                                pointer-events: none;
                              `}
                            >
                              {p.lab}
                            </span>
                          ) : null}
                        </div>
                      </Fragment>
                    ))}
                  </div>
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
                  내 여행으로 가져오기
                </h2>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                    min-width: 0;
                  `}
                >
                  <label
                    htmlFor="cdweb"
                    style={css`
                      font-size: 16px;
                      font-weight: 400;
                    `}
                  >
                    언제 출발하나요?
                  </label>
                  <input
                    id="cdweb"
                    type="date"
                    maxLength="200"
                    autoComplete="off"
                    value={v.day}
                    onChange={v.setDay}
                    placeholder=""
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
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #51463d;
                    line-height: 1.5;
                  `}
                >
                  {v.outT}
                </span>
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
                  href="#/trip"
                  onClick={v.take}
                  style={css`
                    letter-spacing: 0;
                    min-height: 52px;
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
                  `}
                >
                  가져오기
                </a>
              </section>
            </aside>
          </div>
        </main>
      </div>
    );
  }
}
