import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import * as img from '../../data/images.js';
import { MAP_BORDER, MAP_FOREST, MAP_LAND, MAP_ROAD } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import RecordsLogic from './logic.js';

export default class RecordsWeb extends RecordsLogic {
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
        <SiteHeader nav={v.nav} active="records" />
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
              align-items: center;
              gap: 8px;
              justify-content: space-between;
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
                  font-size: 36px;
                  font-weight: 700;
                  color: #241f1a;
                  margin: 0;
                  letter-spacing: 0.01em;
                `}
              >
                내 기록
              </h1>
              <span
                style={css`
                  font-size: 17px;
                  font-weight: 400;
                  color: #51463d;
                  line-height: 1.5;
                `}
              >
                {v.sum}
              </span>
            </div>
            <a
              href="#/review"
              onClick={v.write}
              style={css`
                letter-spacing: 0;
                min-height: 46px;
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
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#f9f3eb"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={css`
                  flex: none;
                  display: block;
                `}
              >
                <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
                <path d="m15 5 4 4" />
              </svg>
              리뷰 쓰기
            </a>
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
                flex: 999 1 480px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 28px;
              `}
            >
              {v.wOn ? (
                <div
                  style={css`
                    padding: 18px 20px;
                    border-radius: 18px;
                    position: relative;
                    overflow: hidden;
                    background: #2f2722;
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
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
                      object-position: 70% 70%;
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
                      position: relative;
                      flex: 1 1 180px;
                      display: flex;
                      flex-direction: column;
                      gap: 3px;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 19px;
                        font-weight: 700;
                        color: #fbf6ef;
                        line-height: 1.5;
                      `}
                    >
                      {v.wt}
                    </span>
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 400;
                        color: #d3c5b6;
                        line-height: 1.5;
                      `}
                    >
                      {v.wd}
                    </span>
                  </div>
                  <a
                    href="#/review"
                    onClick={v.wgo}
                    style={css`
                      position: relative;
                      letter-spacing: 0;
                      min-height: 46px;
                      box-sizing: border-box;
                      padding: 0 20px;
                      border-radius: 999px;
                      background: #f9f3eb;
                      color: #241f1a;
                      font-size: 17px;
                      font-weight: 400;
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      gap: 8px;
                    `}
                  >
                    리뷰 쓰기
                  </a>
                </div>
              ) : null}
              <div>
                {list(v.list).map((x, i) => (
                  <Fragment key={i}>
                    <article
                      style={css`
                        display: flex;
                        gap: 16px;
                        padding: 16px 0;
                        border-bottom: 1px solid #d8cabb;
                      `}
                    >
                      <span
                        style={css`
                          position: relative;
                          display: grid;
                          place-items: center;
                          flex: none;
                          width: 104px;
                          height: 104px;
                          border-radius: 14px;
                          overflow: hidden;
                          background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                          color: #5a4e44;
                        `}
                      >
                        {x.no ? <Icon name="map-pin" size={26} /> : null}
                        {x.img ? (
                          <img
                            src={x.img}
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
                      <div
                        style={css`
                          flex: 1;
                          min-width: 0;
                          display: flex;
                          flex-direction: column;
                          gap: 5px;
                        `}
                      >
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 8px;
                            justify-content: space-between;
                            margin: -8px 0;
                          `}
                        >
                          <a href="#/place" onClick={x.open} style={css``}>
                            <span
                              style={css`
                                font-size: 19px;
                                font-weight: 700;
                                color: #241f1a;
                                line-height: 1.5;
                                line-height: 1.35;
                              `}
                            >
                              {x.t}
                            </span>
                          </a>
                          <button
                            aria-label="고치거나 지우기"
                            onClick={x.more}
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
                            <Icon name="ellipsis" size={20} />
                          </button>
                        </div>
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 8px;
                            flex-wrap: wrap;
                          `}
                        >
                          <span
                            role="img"
                            aria-label={`별점 ${x.star}점`}
                            style={css`
                              display: inline-flex;
                              gap: 2px;
                            `}
                          >
                            {list(x.stars).map((q, k) => (
                              <Fragment key={k}>
                                <svg
                                  width="15"
                                  height="15"
                                  viewBox="0 0 24 24"
                                  fill={q.f}
                                  stroke={q.s}
                                  strokeWidth="1.5"
                                  strokeLinejoin="round"
                                  aria-hidden="true"
                                >
                                  <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
                                </svg>
                              </Fragment>
                            ))}
                          </span>
                          <span
                            style={css`
                              font-size: 15px;
                              font-weight: 400;
                              color: #51463d;
                              line-height: 1.5;
                            `}
                          >
                            {x.day}
                          </span>
                        </div>
                        {x.txt ? (
                          <span
                            style={css`
                              font-size: 16px;
                              font-weight: 400;
                              color: #4a3e35;
                              line-height: 1.5;
                            `}
                          >
                            {x.txt}
                          </span>
                        ) : null}
                        <span>
                          <span
                            style={css`
                              padding: 5px 10px;
                              border-radius: 9px;
                              background: rgba(190, 170, 150, 0.2);
                              font-size: 15px;
                              font-weight: 500;
                            `}
                          >
                            {x.look}
                          </span>
                        </span>
                        {x.on ? (
                          <div
                            style={css`
                              display: flex;
                              flex-wrap: wrap;
                              gap: 8px;
                            `}
                          >
                            <a
                              href="#/review"
                              onClick={x.edit}
                              style={css`
                                letter-spacing: 0;
                                min-height: 44px;
                                padding: 0 16px;
                                border: 1px solid #bfae9d;
                                border-radius: 999px;
                                font-size: 16px;
                                font-weight: 400;
                                display: inline-flex;
                                align-items: center;
                              `}
                            >
                              고치기
                            </a>
                            <button
                              onClick={x.del}
                              style={css`
                                letter-spacing: 0;
                                min-height: 44px;
                                padding: 0 14px;
                                border: 1px solid #bfae9d;
                                border-radius: 999px;
                                background: transparent;
                                color: #9a3b24;
                                font:
                                  400 16px Pretendard,
                                  sans-serif;
                                display: inline-flex;
                                align-items: center;
                                justify-content: center;
                                gap: 7px;
                              `}
                            >
                              지우기
                            </button>
                          </div>
                        ) : null}
                      </div>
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
                      padding-top: 18px;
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
                {v.none ? (
                  <p
                    style={css`
                      margin: 0;
                      padding: 36px 0;
                      text-align: center;
                      font-size: 17px;
                      color: #51463d;
                    `}
                  >
                    아직 쓴 리뷰가 없어요.
                  </p>
                ) : null}
              </div>
            </div>
            <aside
              style={css`
                flex: 1 1 420px;
                align-self: stretch;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 20px;
              `}
            >
              <div
                className="recmap"
                style={css`
                  flex: 1 0 180px;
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
                        stroke="#241f1a"
                        strokeWidth="3.5"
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
                  <div
                    style={css`
                      position: absolute;
                      right: 14px;
                      bottom: 14px;
                      z-index: 4;
                      border-radius: 14px;
                      overflow: hidden;
                      background: #f9f3eb;
                      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);
                    `}
                  >
                    <button
                      aria-label="지도 크게 보기"
                      onClick={v.zin}
                      style={css`
                        width: 44px;
                        height: 44px;
                        padding: 0;
                        border: 0;
                        background: #f9f3eb;
                        color: #241f1a;
                        display: grid;
                        place-items: center;
                      `}
                    >
                      <Icon name="plus" size={19} />
                    </button>
                    <button
                      aria-label="지도 넓게 보기"
                      onClick={v.zout}
                      style={css`
                        width: 44px;
                        height: 44px;
                        padding: 0;
                        border: 0;
                        background: #f9f3eb;
                        color: #241f1a;
                        display: grid;
                        place-items: center;
                      `}
                    >
                      <Icon name="minus" size={19} />
                    </button>
                    <button
                      aria-label="처음 위치로"
                      onClick={v.home}
                      style={css`
                        width: 44px;
                        height: 44px;
                        padding: 0;
                        border: 0;
                        background: #f9f3eb;
                        color: #241f1a;
                        display: grid;
                        place-items: center;
                      `}
                    >
                      <Icon name="locate-fixed" size={19} />
                    </button>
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
                  gap: 4px;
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
                  여행별로 보기
                </h2>
                {list(v.trs).map((x, i) => (
                  <Fragment key={i}>
                    <a
                      href="#/log"
                      onClick={x.open}
                      style={css`
                        min-height: 44px;
                        display: inline-flex;
                        align-items: center;
                        gap: 6px;
                        font-size: 17px;
                        font-weight: 400;
                      `}
                    >
                      {x.t}
                      <Icon name="chevron-right" size={17} />
                    </a>
                  </Fragment>
                ))}
              </section>
            </aside>
          </div>
        </main>
      </div>
    );
  }
}
