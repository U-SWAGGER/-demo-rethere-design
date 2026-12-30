import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { MAP_BORDER, MAP_FOREST, MAP_LAND, MAP_ROAD } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import WorkWebLogic from './logic.web.js';

export default class WorkWeb extends WorkWebLogic {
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
        <SiteHeader nav={v.nav} active="works" />
        <main
          style={css`
            flex: none;
          `}
        >
          <div
            className="split"
            style={css`
              display: flex;
              flex-wrap: wrap;
              align-items: stretch;
            `}
          >
            <section
              style={css`
                flex: 0 1 500px;
                min-width: 0;
                box-sizing: border-box;
                padding: 34px 0 20px 72px;
              `}
            >
              <div
                ref={v.rows}
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                  `}
                >
                  <h1
                    style={css`
                      margin: 0;
                      font-size: 46px;
                      font-weight: 700;
                      letter-spacing: 0.01em;
                      line-height: 1.25;
                    `}
                  >
                    {v.wt}
                  </h1>
                  <span
                    style={css`
                      font-size: 18px;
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
                      height: 244px;
                      margin-top: 8px;
                      border-radius: 18px;
                      object-fit: cover;
                      object-position: 10% 30%;
                    `}
                  />
                ) : null}
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 24px;
                    padding: 14px 0 20px;
                    border-bottom: 1px solid #d3c4b4;
                  `}
                >
                  <h2
                    style={css`
                      margin: 0;
                      font-size: 22px;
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
                      height: 38px;
                      background: #d3c4b4;
                    `}
                  />
                  <a
                    href="#/trip"
                    onClick={v.make}
                    style={css`
                      margin-left: auto;
                      min-height: 50px;
                      box-sizing: border-box;
                      padding: 0 22px;
                      border: 1px solid #bfae9d;
                      border-radius: 999px;
                      background: rgba(255, 251, 245, 0.4);
                      color: #241f1a;
                      font-size: 17px;
                      display: inline-flex;
                      align-items: center;
                      gap: 9px;
                      white-space: nowrap;
                    `}
                  >
                    <Icon name="route" size={18} />
                    여행 만들기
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
                  role="group"
                  aria-label="방문 상태"
                  className="chs"
                  style={css`
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                    padding: 8px 0 4px;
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
                      className="row"
                      data-pid={p.id}
                      onMouseEnter={p.ent}
                      onMouseLeave={v.lev}
                      onFocus={p.ent}
                      onBlur={v.lev}
                      href="#/place"
                      onClick={p.open}
                      style={css`
                        font-family: Pretendard, sans-serif;
                        letter-spacing: -0.005em;
                        padding: 9px;
                        border-radius: 18px;
                        background: ${p.bg};
                        box-shadow:
                          0 0 0 1px ${p.bd},
                          0 2px 8px rgba(60, 42, 28, 0.09);
                        color: #241f1a;
                        display: flex;
                        gap: 18px;
                        align-items: stretch;
                      `}
                    >
                      <span
                        style={css`
                          position: relative;
                          width: 118px;
                          min-height: 104px;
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
                              font-size: 18.5px;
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
                      padding-top: 12px;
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
              </div>
            </section>
            <div
              style={css`
                container-type: size;
                position: relative;
                overflow: clip;
                background: #cfd6d2;
                flex: 1 1 460px;
                min-width: 0;
                min-height: 460px;
                margin-left: 32px;
                border-radius: 0 0 0 12px;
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
                  <path d={MAP_ROAD} vectorEffect="non-scaling-stroke" fill="none" stroke="#dfc79d" strokeWidth="2.4" />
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
                {list(v.pins).map((p, i) => (
                  <Fragment key={i}>
                    <div
                      style={css`
                        position: absolute;
                        left: ${p.x};
                        top: ${p.y};
                        z-index: ${p.zi};
                        width: 0;
                        height: 0;
                      `}
                    >
                      {p.hot ? (
                        <i
                          aria-hidden="true"
                          style={css`
                            position: absolute;
                            left: -30px;
                            top: -26px;
                            width: 60px;
                            height: 44px;
                            border-radius: 50%;
                            background: rgba(90, 70, 56, 0.2);
                          `}
                        />
                      ) : null}
                      <button
                        data-pin={p.k}
                        aria-label={p.l}
                        onMouseEnter={p.ent}
                        onMouseLeave={v.lev}
                        onFocus={p.ent}
                        onBlur={v.lev}
                        onClick={p.go}
                        style={css`
                          position: absolute;
                          left: -22px;
                          top: -50px;
                          width: 44px;
                          height: 54px;
                          padding: 0;
                          border: 0;
                          background: transparent;
                          transform: ${p.tf};
                          transform-origin: 50% 92%;
                          transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
                        `}
                      >
                        <svg
                          width="44"
                          height="54"
                          viewBox="0 0 44 54"
                          aria-hidden="true"
                          style={css`
                            display: block;
                            filter: drop-shadow(0 2px 3px rgba(47, 39, 34, 0.32));
                          `}
                        >
                          <path
                            d="M22 50C17 42 5 33 5 20a17 17 0 0 1 34 0c0 13-12 22-17 30z"
                            fill={p.f}
                            stroke="#fbf6ef"
                            strokeWidth="3"
                            strokeLinejoin="round"
                          />
                          <g transform="translate(10 7.500)" fill="#fbf6ef">
                            <path d="M8.200 8.300a2.300 2.300 0 1 0-.1 0zM13.900 8.300a2.300 2.300 0 1 0-.1 0zM6 9.200h9.200a1 1 0 0 1 1 1v1.300l2.600-1.400v5l-2.600-1.400v1.100a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-4.600a1 1 0 0 1 1-1z" />
                          </g>
                        </svg>
                        {p.n ? (
                          <b
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              right: -5px;
                              top: -4px;
                              min-width: 21px;
                              height: 21px;
                              box-sizing: border-box;
                              padding: 0 5px;
                              border-radius: 11px;
                              border: 1.5px solid #4a3c34;
                              background: #fbf6ef;
                              color: #3a2f28;
                              font:
                                600 13px/18px Pretendard,
                                sans-serif;
                              text-align: center;
                            `}
                          >
                            {p.n}
                          </b>
                        ) : null}
                      </button>
                      {p.lab ? (
                        <span
                          style={css`
                            position: absolute;
                            left: 0;
                            bottom: 62px;
                            transform: translateX(-50%);
                            padding: 10px 18px;
                            border-radius: 13px;
                            background: #fbf4ec;
                            box-shadow: 0 3px 12px rgba(47, 39, 34, 0.2);
                            font:
                              600 16px/1.4 Pretendard,
                              sans-serif;
                            color: #241f1a;
                            white-space: nowrap;
                            pointer-events: none;
                          `}
                        >
                          {p.lab}
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 50%;
                              bottom: -5px;
                              width: 12px;
                              height: 12px;
                              margin-left: -6px;
                              background: #fbf4ec;
                              transform: rotate(45deg);
                            `}
                          />
                        </span>
                      ) : null}
                    </div>
                  </Fragment>
                ))}
              </div>
              <i
                aria-hidden="true"
                style={css`
                  position: absolute;
                  left: 0;
                  right: 0;
                  top: 0;
                  height: 110px;
                  background: linear-gradient(#faf3ec, rgba(250, 243, 236, 0));
                  pointer-events: none;
                `}
              />
              <a
                href="#/map"
                onClick={v.toMap}
                style={css`
                  position: absolute;
                  right: 28px;
                  top: 30px;
                  z-index: 4;
                  min-height: 50px;
                  box-sizing: border-box;
                  padding: 0 22px;
                  border: 1px solid #bfae9d;
                  border-radius: 999px;
                  background: #f7eee5;
                  color: #241f1a;
                  font-size: 17px;
                  display: inline-flex;
                  align-items: center;
                  gap: 9px;
                  white-space: nowrap;
                  box-shadow: 0 2px 8px rgba(60, 42, 28, 0.12);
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
                지도 크게 보기
              </a>
              <div
                style={css`
                  position: absolute;
                  right: 28px;
                  bottom: 28px;
                  z-index: 4;
                  border-radius: 14px;
                  overflow: hidden;
                  background: #f9f3eb;
                  box-shadow: 0 2px 10px rgba(60, 42, 28, 0.18);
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
          <div
            style={css`
              position: relative;
              overflow: hidden;
              padding: 62px 0 96px;
            `}
          >
            <svg
              viewBox="0 0 1280 150"
              preserveAspectRatio="none"
              aria-hidden="true"
              style={css`
                position: absolute;
                left: 0;
                bottom: 0;
                width: 100%;
                height: 150px;
              `}
            >
              <path d="M0 150C180 96 330 92 520 92S830 40 1010 22 1200 8 1280 6V150Z" fill="rgba(190,170,150,.16)" />
            </svg>
            <div
              style={css`
                position: relative;
                max-width: 1200px;
                margin: 0 auto;
                box-sizing: border-box;
                padding: 0 32px;
              `}
            >
              <div
                aria-hidden="true"
                style={css`
                  display: flex;
                  align-items: center;
                  gap: 34px;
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
        </main>
      </div>
    );
  }
}
