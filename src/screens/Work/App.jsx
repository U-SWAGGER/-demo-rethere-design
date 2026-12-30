import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import TabBar from '../../components/TabBar.jsx';
import { css, list } from '../../lib/view.js';
import WorkAppLogic from './logic.app.js';

export default class WorkApp extends WorkAppLogic {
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
            position: sticky;
            top: 0;
            z-index: 10;
            flex: none;
            padding: 61px 12px 8px;
            background: #faf3ec;
            display: flex;
            align-items: center;
            border-bottom: 1px solid #d8cabb;
          `}
        >
          <a
            href="#/works"
            aria-label="뒤로"
            style={css`
              width: 44px;
              height: 44px;
              display: grid;
              place-items: center;
            `}
          >
            <Icon name="chevron-left" size={22} />
          </a>
          <h1
            style={css`
              flex: 1;
              min-width: 0;
              margin: 0;
              text-align: center;
              font-size: 18px;
              font-weight: 700;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              letter-spacing: -0.015em;
            `}
          >
            작품
          </h1>
          <div
            style={css`
              min-width: 44px;
              display: flex;
              justify-content: flex-end;
            `}
          >
            <button
              aria-label="공유"
              onClick={v.share}
              style={css`
                width: 44px;
                height: 44px;
                flex: none;
                padding: 0;
                border: 0;
                border-radius: 50%;
                background: transparent;
                color: #241f1a;
                display: grid;
                place-items: center;
              `}
            >
              <Icon name="share" size={20} />
            </button>
          </div>
        </div>
        <div
          style={css`
            flex: 1 0 auto;
            padding: 20px 20px 104px;
          `}
        >
          <div
            style={css`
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
              <h1
                style={css`
                  margin: 0;
                  font-size: 32px;
                  font-weight: 700;
                  letter-spacing: 0.01em;
                  line-height: 1.3;
                `}
              >
                {v.wt}
              </h1>
              <span
                style={css`
                  font-size: 16px;
                  color: #4a3e35;
                  line-height: 1.5;
                `}
              >
                {v.ws}
              </span>
            </div>
            {v.img ? (
              <img
                src={v.img}
                alt=""
                style={css`
                  display: block;
                  width: 100%;
                  height: 188px;
                  margin-top: 4px;
                  border-radius: 18px;
                  object-fit: cover;
                  object-position: 10% 30%;
                `}
              />
            ) : null}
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
                align-items: center;
                gap: 16px;
                padding: 8px 0 14px;
                border-bottom: 1px solid #d3c4b4;
              `}
            >
              <h2
                style={css`
                  margin: 0;
                  font-size: 20px;
                  font-weight: 600;
                  line-height: 1.4;
                  white-space: nowrap;
                  letter-spacing: -0.015em;
                `}
              >
                {v.n}
              </h2>
              <i
                aria-hidden="true"
                style={css`
                  width: 1px;
                  height: 32px;
                  background: #d3c4b4;
                `}
              />
              <a
                href="#/map"
                onClick={v.toMap}
                style={css`
                  margin-left: auto;
                  min-height: 46px;
                  box-sizing: border-box;
                  padding: 0 18px;
                  border: 1px solid #bfae9d;
                  border-radius: 999px;
                  background: rgba(255, 251, 245, 0.4);
                  color: #241f1a;
                  font-size: 16px;
                  display: inline-flex;
                  align-items: center;
                  gap: 9px;
                  white-space: nowrap;
                `}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d="M3 6.500 9 4l6 2.500L21 4v13.500L15 20l-6-2.500L3 20zM9 4v13.500M15 6.500V20" />
                </svg>
                지도로 보기
              </a>
            </div>
            <div
              role="group"
              aria-label="방문 상태"
              className="chs"
              style={css`
                display: flex;
                gap: 8px;
                margin: 0 -20px;
                padding: 4px 20px;
                overflow-x: auto;
                scrollbar-width: none;
              `}
            >
              {list(v.fs).map((o, i) => (
                <Fragment key={i}>
                  <button
                    aria-pressed={o.on}
                    onClick={o.pick}
                    style={css`
                      flex: none;
                      min-height: 44px;
                      padding: 0 14px;
                      border: 1px solid ${o.bd};
                      border-radius: 22px;
                      background: ${o.bg};
                      color: ${o.c};
                      font:
                        400 15.5px Pretendard,
                        sans-serif;
                      white-space: nowrap;
                    `}
                  >
                    {o.t}
                  </button>
                </Fragment>
              ))}
            </div>
            {list(v.list).map((p, i) => (
              <Fragment key={i}>
                <a
                  href="#/place"
                  onClick={p.open}
                  style={css`
                    font-family: Pretendard, sans-serif;
                    letter-spacing: -0.005em;
                    padding: 8px;
                    border-radius: 18px;
                    background: ${p.bg};
                    box-shadow:
                      0 0 0 1px ${p.bd},
                      0 2px 8px rgba(60, 42, 28, 0.09);
                    color: #241f1a;
                    display: flex;
                    gap: 14px;
                    align-items: stretch;
                  `}
                >
                  <span
                    style={css`
                      position: relative;
                      width: 96px;
                      min-height: 96px;
                      flex: none;
                      border-radius: 12px;
                      overflow: hidden;
                      background: #e2d5c7;
                      color: #a18d7b;
                      display: grid;
                      place-items: center;
                    `}
                  >
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={css`
                        display: block;
                      `}
                    >
                      <path d="M12 21.500S19 15.200 19 9.800a7 7 0 0 0-14 0c0 5.400 7 11.700 7 11.700z" />
                      <circle cx="12" cy="9.800" r="2.300" />
                    </svg>
                    {p.img ? (
                      <img
                        src={p.img}
                        alt=""
                        style={css`
                          position: absolute;
                          inset: 0;
                          width: 100%;
                          height: 100%;
                          object-fit: cover;
                        `}
                      />
                    ) : null}
                  </span>
                  <span
                    style={css`
                      flex: 1;
                      min-width: 0;
                      padding: 5px 4px 5px 0;
                      display: flex;
                      flex-direction: column;
                      justify-content: center;
                      gap: 5px;
                    `}
                  >
                    <span
                      style={css`
                        display: flex;
                        align-items: flex-start;
                        justify-content: space-between;
                        gap: 8px;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 17.5px;
                          font-weight: 600;
                          line-height: 1.4;
                        `}
                      >
                        {p.t}
                      </span>
                      <span
                        style={css`
                          flex: none;
                          display: inline-flex;
                          align-items: center;
                          gap: 5px;
                          color: ${p.sk};
                          font-size: 14px;
                          line-height: 1.8;
                          white-space: nowrap;
                        `}
                      >
                        <i
                          style={css`
                            width: 7px;
                            height: 7px;
                            border-radius: 50%;
                            background: ${p.sk};
                          `}
                        />
                        {p.sl}
                      </span>
                    </span>
                    {p.sc ? (
                      <span
                        style={css`
                          font-size: 15.5px;
                          line-height: 1.5;
                          color: #4a3e35;
                          display: -webkit-box;
                          -webkit-line-clamp: 2;
                          -webkit-box-orient: vertical;
                          overflow: hidden;
                        `}
                      >
                        {p.sc}
                      </span>
                    ) : null}
                    <span
                      style={css`
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 8px;
                        color: #51463d;
                        font-size: 15px;
                        line-height: 1.5;
                      `}
                    >
                      <span
                        style={css`
                          display: inline-flex;
                          align-items: center;
                          gap: 5px;
                        `}
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.700"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          style={css`
                            flex: none;
                            display: block;
                          `}
                        >
                          <path d="M12 21.500S19 15.200 19 9.800a7 7 0 0 0-14 0c0 5.400 7 11.700 7 11.700z" />
                          <circle cx="12" cy="9.800" r="2.300" />
                        </svg>
                        <span>{p.ad}</span>
                      </span>
                      <Icon name="chevron-right-wide" size={18} stroke={1.6} />
                    </span>
                  </span>
                </a>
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
                  padding-top: 4px;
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
            {v.empty ? (
              <p
                style={css`
                  margin: 0;
                  padding: 32px 0;
                  text-align: center;
                  font-size: 17px;
                  color: #51463d;
                `}
              >
                여기에 맞는 곳이 없어요.
              </p>
            ) : null}
            <div
              aria-hidden="true"
              style={css`
                display: flex;
                align-items: center;
                gap: 34px;
                margin: 18px 0 4px;
              `}
            >
              <i
                style={css`
                  flex: 1;
                  height: 1px;
                  background: #d3c4b4;
                `}
              />
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                style={css`
                  display: block;
                `}
              >
                <path
                  d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                  fill="#4a3e35"
                />
              </svg>
              <i
                style={css`
                  flex: 1;
                  height: 1px;
                  background: #d3c4b4;
                `}
              />
            </div>
          </div>
        </div>
        <TabBar on={0} />
      </div>
    );
  }
}
