import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import TabBar from '../../components/TabBar.jsx';
import * as img from '../../data/images.js';
import { css, list } from '../../lib/view.js';
import WorksAppLogic from './logic.app.js';

export default class WorksApp extends WorksAppLogic {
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
          padding-top: 59px;
        `}
      >
        <div
          style={css`
            flex: none;
            padding: 10px 20px 4px;
            display: flex;
            flex-direction: column;
            gap: 14px;
          `}
        >
          <h1
            style={css`
              font-size: 28px;
              font-weight: 700;
              color: #241f1a;
              margin: 0;
              letter-spacing: 0.01em;
            `}
          >
            작품
          </h1>
          <div
            style={css`
              display: flex;
              align-items: center;
              gap: 10px;
              padding: 0 16px;
              border-radius: 999px;
              background: transparent;
              border: 1px solid #b7a696;
            `}
          >
            <svg
              width="19"
              height="19"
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
              <path d="m21 21-4.34-4.34" />
              <circle cx="11" cy="11" r="8" />
            </svg>
            <input
              aria-label="작품 이름으로 찾기"
              value={v.q}
              onChange={v.setQ}
              placeholder="작품 이름으로 찾기"
              style={css`
                flex: 1;
                min-width: 0;
                min-height: 50px;
                border: 0;
                background: transparent;
                color: #241f1a;
                font:
                  500 17px Pretendard,
                  sans-serif;
              `}
            />
          </div>
          <div
            role="group"
            aria-label="작품 거르기"
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 8px;
            `}
          >
            {list(v.fs).map((o, i) => (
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
          <div
            style={css`
              display: flex;
              align-items: center;
              justify-content: space-between;
            `}
          >
            <span
              role="status"
              style={css`
                font-size: 16px;
                font-weight: 400;
              `}
            >
              {v.n}편
            </span>
            <button
              onClick={v.sort}
              style={css`
                min-height: 44px;
                padding: 0;
                border: 0;
                background: transparent;
                color: #241f1a;
                font:
                  400 16px Pretendard,
                  sans-serif;
                display: inline-flex;
                align-items: center;
                gap: 6px;
              `}
            >
              {v.sl}
              <Icon name="arrow-up-down" size={16} />
            </button>
          </div>
        </div>
        <div
          style={css`
            flex: 1 0 auto;
            padding: 4px 0 104px;
          `}
        >
          {list(v.list).map((w, i) => (
            <Fragment key={i}>
              <article
                style={css`
                  margin: 0 20px 12px;
                  position: relative;
                  border-radius: 18px;
                  overflow: hidden;
                  background: #f7eee5;
                  box-shadow:
                    0 0 0 1px rgba(183, 166, 150, 0.28),
                    0 2px 7px rgba(60, 42, 28, 0.1);
                `}
              >
                <a
                  href="#/work"
                  onClick={w.open}
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    padding: 0 40px 0 0;
                    color: #241f1a;
                  `}
                >
                  <span
                    style={css`
                      position: relative;
                      width: 150px;
                      height: 116px;
                      box-sizing: border-box;
                      flex: none;
                      border-radius: 16px 0 0 16px;
                      overflow: hidden;
                      background: #e6dacd;
                      display: grid;
                      place-items: center;
                      color: #5a4e44;
                    `}
                  >
                    {w.img ? (
                      <img
                        src={w.img}
                        alt=""
                        style={css`
                          position: absolute;
                          inset: 0;
                          width: 100%;
                          height: 100%;
                          object-fit: cover;
                          object-position: ${w.pos};
                        `}
                      />
                    ) : null}
                    {w.tv ? (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path
                          d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                          fill="#b09c89"
                        />
                      </svg>
                    ) : null}
                    {w.mv ? (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path
                          d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                          fill="#b09c89"
                        />
                      </svg>
                    ) : null}
                  </span>
                  <span
                    style={css`
                      flex: 1;
                      min-width: 0;
                      display: flex;
                      flex-direction: column;
                      gap: 4px;
                    `}
                  >
                    <b
                      style={css`
                        font-size: 20px;
                        font-weight: 700;
                        line-height: 1.3;
                        letter-spacing: 0;
                        display: -webkit-box;
                        -webkit-line-clamp: 2;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                      `}
                    >
                      {w.t}
                    </b>
                    <span
                      style={css`
                        font-size: 16px;
                        color: #51463d;
                      `}
                    >
                      {w.s}
                    </span>
                    <span
                      style={css`
                        margin-top: 4px;
                        font-size: 16px;
                        display: flex;
                        align-items: center;
                        gap: 5px;
                      `}
                    >
                      <Icon name="map-pin-round" size={17} stroke={1.7} />
                      <span>
                        {'촬영지 '}
                        {w.n}곳
                      </span>
                    </span>
                  </span>
                </a>
                <button
                  aria-label={`${w.t} 저장`}
                  aria-pressed={w.on}
                  onClick={w.mark}
                  style={css`
                    position: absolute;
                    right: 0px;
                    top: 2px;
                    width: 44px;
                    height: 44px;
                    padding: 0;
                    border: 0;
                    background: transparent;
                    color: #3a2f28;
                    display: grid;
                    place-items: center;
                  `}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill={w.fl}
                    stroke="currentColor"
                    strokeWidth="1.500"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={css`
                      display: block;
                    `}
                  >
                    <path d="M6 3.500h12v17l-6-4.500-6 4.500z" />
                  </svg>
                </button>
              </article>
            </Fragment>
          ))}
          {v.Plist?.on ? (
            <div
              data-pg="list"
              role="navigation"
              aria-label="쪽 넘기기"
              style={css`
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 4px;
                padding: 10px 20px 4px;
              `}
            >
              <button
                aria-label="앞 쪽"
                onClick={v.Plist?.prev}
                style={css`
                  width: 40px;
                  opacity: ${v.Plist?.po};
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
              {list(v.Plist?.ps).map((g, i) => (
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
                onClick={v.Plist?.next}
                style={css`
                  width: 40px;
                  opacity: ${v.Plist?.no};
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
          {v.has ? (
            <div
              style={css`
                position: relative;
                margin: 26px 20px 12px;
                min-height: 132px;
                box-sizing: border-box;
                padding: 18px 16px 18px 134px;
                border-radius: 18px;
                background: #e4d5c6;
                box-shadow: 0 1px 5px rgba(60, 42, 28, 0.14);
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: flex-start;
                gap: 10px;
              `}
            >
              <img
                className="plain"
                src={img.camera}
                alt=""
                style={css`
                  position: absolute;
                  left: 8px;
                  bottom: 14px;
                  width: 122px;
                  mix-blend-mode: multiply;
                  pointer-events: none;
                `}
              />
              <svg
                width="66"
                height="28"
                viewBox="0 0 96 40"
                aria-hidden="true"
                style={css`
                  position: absolute;
                  left: 44px;
                  top: -16px;
                  pointer-events: none;
                `}
              >
                <path d="M3 17 91 1l1.500 6-1 4 2 5-1 5L6 38l-2-6 1.500-4-2.500-5z" fill="#cdb9a2" fillOpacity=".78" />
                <path d="M6 21 92 5M7 32 93 16" stroke="#f6ece0" strokeOpacity=".35" strokeWidth="1.500" />
              </svg>
              <span
                style={css`
                  font-size: 19px;
                  font-weight: 700;
                  line-height: 1.3;
                  color: #3a2f28;
                `}
              >
                찾는 작품이 없나요?
              </span>
              <a
                href="#/search"
                style={css`
                  min-height: 44px;
                  box-sizing: border-box;
                  padding: 0 18px;
                  border-radius: 999px;
                  background: #2f2722;
                  color: #fbf6ef;
                  font-size: 16px;
                  display: inline-flex;
                  align-items: center;
                  gap: 8px;
                `}
              >
                촬영지 찾기 요청
                <Icon name="arrow-right" size={17} stroke={1.5} />
              </a>
            </div>
          ) : null}
          {v.none ? (
            <div
              style={css`
                padding: 48px 24px;
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
              `}
            >
              <b
                style={css`
                  font-size: 19px;
                `}
              >
                찾는 작품이 없어요
              </b>
              <span
                style={css`
                  font-size: 16px;
                  color: #51463d;
                  line-height: 1.5;
                `}
              >
                기억나는 장면을 알려주시면 찾아볼게요.
              </span>
              <a
                href="#/search"
                style={css`
                  letter-spacing: 0;
                  min-height: 46px;
                  box-sizing: border-box;
                  padding: 0 22px;
                  border-radius: 999px;
                  background: #241f1a;
                  color: #fbf6ef;
                  font-size: 16px;
                  font-weight: 400;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  gap: 8px;
                  margin-top: 8px;
                `}
              >
                촬영지 찾기 요청
              </a>
            </div>
          ) : null}
        </div>
        <TabBar on={0} />
      </div>
    );
  }
}
