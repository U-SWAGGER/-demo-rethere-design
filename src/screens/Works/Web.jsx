import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import * as img from '../../data/images.js';
import { css, list } from '../../lib/view.js';
import WorksWebLogic from './logic.web.js';

export default class WorksWeb extends WorksWebLogic {
  render() {
    const v = this.renderVals();
    return (
      <div
        id="top"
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
        <section
          className="hero"
          style={css`
            position: relative;
            overflow: hidden;
            min-height: 492px;
            background: transparent;
          `}
        >
          <div
            className="film-slide"
            style={css`
              position: absolute;
              right: 0;
              top: 0;
              width: 860px;
              aspect-ratio: 1536 / 900;
            `}
          >
            <img
              className="plain"
              src={img.filmReel}
              alt="도깨비, 미스터 션샤인, 응답하라 1994 장면이 담긴 필름이 릴에서 풀려 나오는 모습"
              style={css`
                display: block;
                width: 100%;
                height: 100%;
              `}
            />
            <canvas
              ref={v.film}
              width="1536"
              height="900"
              aria-hidden="true"
              style={css`
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
              `}
            >
              <img src={img.coverGoblin} alt="" />
              <img src={img.coverSunshine} alt="" />
              <img src={img.coverReply1994} alt="" />
              <img src={img.reelDisc} alt="" />
            </canvas>
          </div>
          <img
            className="plain"
            src={img.postmark}
            alt=""
            style={css`
              position: absolute;
              left: 0;
              top: 268px;
              width: 143px;
              mix-blend-mode: multiply;
              pointer-events: none;
            `}
          />
          <div
            style={css`
              position: relative;
            `}
          >
            <SiteHeader nav={v.nav} active="works" chip />
            <div
              style={css`
                max-width: 1200px;
                margin: 0 auto;
                box-sizing: border-box;
                padding: 72px 32px 0;
                display: flex;
                flex-direction: column;
                gap: 12px;
              `}
            >
              <h1
                style={css`
                  font-size: 50px;
                  font-weight: 700;
                  color: #241f1a;
                  margin: 0;
                  letter-spacing: 0.01em;
                `}
              >
                작품
              </h1>
              <span
                style={css`
                  font-size: 19px;
                  font-weight: 500;
                  color: #4a3e35;
                `}
              >
                드라마와 영화 205편의 촬영지를 모았어요.
              </span>
            </div>
          </div>
          <div
            role="group"
            aria-label="필름 장면"
            style={css`
              position: absolute;
              right: 26px;
              bottom: 26px;
              z-index: 2;
              display: flex;
              align-items: center;
            `}
          >
            <span
              aria-label={`${v.fnm}, 3장면 중 ${v.fno}`}
              role="img"
              style={css`
                margin-right: 10px;
                font-size: 18px;
                letter-spacing: 0;
              `}
            >
              {v.fno}
              {' / 03'}
            </span>
            <button
              aria-label="앞 장면"
              onClick={v.fprev}
              style={css`
                width: 44px;
                height: 44px;
                padding: 0;
                border: 0;
                background: transparent;
                color: #241f1a;
                display: grid;
                place-items: center;
                width: 36px;
              `}
            >
              <Icon name="chevron-left-tall" size={20} stroke={1.6} />
            </button>
            <button
              aria-label="다음 장면"
              onClick={v.fnext}
              style={css`
                width: 44px;
                height: 44px;
                padding: 0;
                border: 0;
                background: transparent;
                color: #241f1a;
                display: grid;
                place-items: center;
                width: 36px;
              `}
            >
              <Icon name="chevron-right-tall" size={20} stroke={1.6} />
            </button>
            <button
              aria-label={v.lab}
              onClick={v.flip}
              style={css`
                width: 44px;
                height: 44px;
                padding: 0;
                border: 0;
                background: transparent;
                color: #241f1a;
                display: grid;
                place-items: center;
              `}
            >
              {v.on ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d="M8.500 5v14M15.500 5v14" />
                </svg>
              ) : null}
              {v.off ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d="M8 5.200v13.600L19 12z" />
                </svg>
              ) : null}
            </button>
          </div>
        </section>
        <main
          style={css`
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            box-sizing: border-box;
            padding: 32px;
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
            <h2
              role="status"
              style={css`
                margin: 0;
                font-size: 22px;
                font-weight: 600;
                letter-spacing: -0.015em;
              `}
            >
              {v.n}편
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
            <div
              style={css`
                display: flex;
                align-items: center;
                gap: 10px;
                width: 340px;
                max-width: 100%;
                box-sizing: border-box;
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
          </div>
          <div
            style={css`
              display: flex;
              align-items: center;
              gap: 12px;
              flex-wrap: wrap;
            `}
          >
            <div
              role="group"
              aria-label="종류"
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
              `}
            >
              {list(v.ks).map((o, i) => (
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
              role="group"
              aria-label="방송하거나 개봉한 시기"
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
              `}
            >
              {list(v.es).map((o, i) => (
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
                flex: 1;
              `}
            />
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
          <ul
            style={css`
              list-style: none;
              margin: 0;
              padding: 0;
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
              gap: 22px 30px;
            `}
          >
            {list(v.list).map((w, i) => (
              <Fragment key={i}>
                <li
                  className="wk"
                  style={css`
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
                      gap: 24px;
                      padding: 0 56px 0 0;
                      color: #241f1a;
                    `}
                  >
                    <span
                      style={css`
                        position: relative;
                        width: 268px;
                        height: 158px;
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
                        gap: 6px;
                      `}
                    >
                      <b
                        style={css`
                          font-size: 23px;
                          line-height: 1.35;
                          letter-spacing: 0;
                        `}
                      >
                        {w.t}
                      </b>
                      <span
                        style={css`
                          font-size: 17px;
                          color: #51463d;
                        `}
                      >
                        {w.s}
                      </span>
                      <span
                        style={css`
                          margin-top: 8px;
                          font-size: 17px;
                          display: flex;
                          align-items: center;
                          gap: 6px;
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
                      right: 8px;
                      top: 10px;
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
                </li>
              </Fragment>
            ))}
          </ul>
          {v.many ? (
            <div
              style={css`
                display: flex;
                align-items: center;
                gap: 4px;
                justify-content: center;
              `}
            >
              <button
                aria-label="앞 쪽"
                onClick={v.prev}
                style={css`
                  width: 44px;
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
              {list(v.pages).map((p, i) => (
                <Fragment key={i}>
                  <button
                    aria-current={p.cur}
                    onClick={p.go}
                    style={css`
                      min-width: 44px;
                      height: 44px;
                      border: 0;
                      border-radius: 999px;
                      background: ${p.bg};
                      color: ${p.c};
                      font:
                        400 17px Pretendard,
                        sans-serif;
                    `}
                  >
                    {p.t}
                  </button>
                </Fragment>
              ))}
              <button
                aria-label="다음 쪽"
                onClick={v.next}
                style={css`
                  width: 44px;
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
          <div
            style={css`
              position: relative;
              margin-top: 26px;
              min-height: 118px;
              box-sizing: border-box;
              padding: 22px 30px 22px 200px;
              border-radius: 18px;
              background: #e4d5c6;
              box-shadow: 0 1px 5px rgba(60, 42, 28, 0.14);
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 20px;
              flex-wrap: wrap;
            `}
          >
            <img
              className="plain"
              src={img.camera}
              alt=""
              style={css`
                position: absolute;
                left: 22px;
                bottom: 2px;
                width: 166px;
                mix-blend-mode: multiply;
                pointer-events: none;
              `}
            />
            <svg
              width="86"
              height="36"
              viewBox="0 0 96 40"
              aria-hidden="true"
              style={css`
                position: absolute;
                left: 96px;
                top: -24px;
                pointer-events: none;
              `}
            >
              <path d="M3 17 91 1l1.500 6-1 4 2 5-1 5L6 38l-2-6 1.500-4-2.500-5z" fill="#cdb9a2" fillOpacity=".78" />
              <path d="M6 21 92 5M7 32 93 16" stroke="#f6ece0" strokeOpacity=".35" strokeWidth="1.500" />
            </svg>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 4px;
                min-width: 0;
                color: #3a2f28;
              `}
            >
              <span
                style={css`
                  font-size: 20px;
                  font-weight: 700;
                  line-height: 1.4;
                `}
              >
                찾는 작품이 없나요?
              </span>
              <span
                style={css`
                  font-size: 17px;
                  line-height: 1.5;
                  color: #55483e;
                `}
              >
                기억나는 장면만 알려주시면 촬영지를 찾아볼게요.
              </span>
            </div>
            <a
              href="#/search"
              style={css`
                letter-spacing: 0.02em;
                min-height: 50px;
                box-sizing: border-box;
                padding: 0 24px;
                border-radius: 999px;
                background: #2f2722;
                color: #fbf6ef;
                font-size: 17px;
                display: inline-flex;
                align-items: center;
                gap: 10px;
              `}
            >
              촬영지 찾기 요청
              <Icon name="arrow-right" size={17} stroke={1.5} />
            </a>
          </div>
        </main>
        <footer
          style={css`
            position: relative;
            height: 143px;
            margin-top: -18px;
          `}
        >
          <img
            className="plain"
            src={img.filmBand}
            alt=""
            style={css`
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              object-fit: cover;
              object-position: center bottom;
              mix-blend-mode: multiply;
            `}
          />
          <div
            style={css`
              position: relative;
              max-width: 1200px;
              height: 100%;
              margin: 0 auto;
            `}
          >
            <a
              href="#top"
              aria-label="맨 위로"
              style={css`
                position: absolute;
                right: 32px;
                bottom: 52px;
                width: 46px;
                height: 46px;
                box-sizing: border-box;
                border: 1.5px solid #f1e6da;
                border-radius: 50%;
                background: #85746a;
                color: #fbf6ef;
                display: grid;
                place-items: center;
              `}
            >
              <Icon name="arrow-up-tall" size={20} stroke={1.5} />
            </a>
          </div>
        </footer>
      </div>
    );
  }
}
