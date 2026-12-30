import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { MAP_BORDER, MAP_FOREST, MAP_LAND, MAP_ROAD } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import MapViewLogic from './logic.js';

export default class MapViewWeb extends MapViewLogic {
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
        <SiteHeader nav={v.nav} active="map" />
        <main
          className="split"
          style={css`
            flex: none;
            display: flex;
            flex-wrap: wrap;
            height: calc(100vh - 69px);
            min-height: 560px;
          `}
        >
          <div
            style={css`
              container-type: size;
              position: relative;
              overflow: hidden;
              background: #cfd6d2;
              flex: 999 1 520px;
              min-width: 0;
              min-height: 440px;
              height: 100%;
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
                <path d={MAP_BORDER} vectorEffect="non-scaling-stroke" fill="none" stroke="#f9f3eb" strokeWidth="1.8" />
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
                        className="pin"
                        onMouseEnter={p.ent}
                        onMouseLeave={p.lev}
                        onFocus={p.ent}
                        onBlur={p.lev}
                        onClick={p.go}
                        style={css`
                          transform: ${p.bt};
                          min-height: 40px;
                          padding: 0 16px;
                          border: 1px solid ${p.bd};
                          border-radius: 20px;
                          background: ${p.bg};
                          color: ${p.c};
                          font:
                            400 15px Pretendard,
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
                        onMouseEnter={p.ent}
                        onMouseLeave={p.lev}
                        onFocus={p.ent}
                        onBlur={p.lev}
                        onClick={p.go}
                        style={css`
                          position: relative;
                          width: 32px;
                          height: 32px;
                          padding: 7px;
                          border: 0;
                          background: transparent;
                        `}
                      >
                        {p.hot ? (
                          <i
                            className="ring"
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              inset: 0;
                              border: 2px solid ${p.bg};
                              border-radius: 50%;
                              opacity: 0;
                            `}
                          />
                        ) : null}
                        <i
                          className="pin"
                          style={css`
                            position: relative;
                            transform: ${p.tf};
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
                left: 24px;
                top: 24px;
                right: 24px;
                z-index: 4;
              `}
            >
              <div
                role="group"
                aria-label="방문 상태"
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
            </div>
            <div
              style={css`
                position: absolute;
                right: 20px;
                bottom: 24px;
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
          <section
            style={css`
              flex: 1 1 380px;
              max-width: 470px;
              min-width: 0;
              height: 100%;
              box-sizing: border-box;
              padding: 24px 28px;
              overflow-y: auto;
              display: flex;
              flex-direction: column;
              gap: 14px;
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
              <h1
                style={css`
                  margin: 0;
                  font-size: 26px;
                  font-weight: 700;
                  letter-spacing: 0.01em;
                  line-height: 1.3;
                `}
              >
                {v.title}
              </h1>
              <button
                onClick={v.pkGo}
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
                지역 바꾸기
                <Icon name="chevron-down" size={17} />
              </button>
            </div>
            {v.pk ? (
              <div
                role="group"
                aria-label="지역"
                style={css`
                  display: flex;
                  flex-wrap: wrap;
                  gap: 8px;
                `}
              >
                {list(v.pks).map((o, i) => (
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
            ) : null}
            {v.wOn ? (
              <div
                style={css`
                  display: flex;
                  align-items: center;
                  justify-content: space-between;
                  gap: 8px;
                  padding: 4px 6px 4px 14px;
                  border-radius: 18px;
                  background: rgba(190, 170, 150, 0.2);
                `}
              >
                <span
                  style={css`
                    font-size: 16px;
                    font-weight: 400;
                  `}
                >
                  {v.wt}
                  {' 촬영지만 보는 중'}
                </span>
                <button
                  onClick={v.wx}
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
                  모두 보기
                </button>
              </div>
            ) : null}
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
                id="mq"
                aria-label="장소나 작품으로 좁히기"
                value={v.q}
                onChange={v.setQ}
                placeholder="장소나 작품으로 좁히기"
                style={css`
                  flex: 1;
                  min-width: 0;
                  min-height: 48px;
                  border: 0;
                  background: transparent;
                  color: #241f1a;
                  font:
                    500 17px Pretendard,
                    sans-serif;
                `}
              />
            </div>
            <div ref={v.rows}>
              {list(v.list).map((p, i) => (
                <Fragment key={i}>
                  <div
                    className="row"
                    data-pid={p.id}
                    onMouseEnter={p.ent}
                    onMouseLeave={v.lev}
                    onFocus={p.ent}
                    onBlur={v.lev}
                    style={css`
                      border-bottom: 1px solid #d8cabb;
                      background: ${p.bg};
                    `}
                  >
                    <a
                      href="#/place"
                      onClick={p.open}
                      style={css`
                        font-family: Pretendard, sans-serif;
                        letter-spacing: -0.005em;
                        padding: 14px 6px;
                        display: flex;
                        flex-direction: column;
                        gap: 4px;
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
                        <span
                          style={css`
                            font-size: 18px;
                            font-weight: 600;
                            color: #241f1a;
                            line-height: 1.5;
                          `}
                        >
                          {p.t}
                        </span>
                        <span
                          style={css`
                            display: inline-flex;
                            align-items: center;
                            gap: 6px;
                            flex: none;
                            color: ${p.sk};
                            font-size: 14px;
                            font-weight: 400;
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
                      </div>
                      {p.wk ? (
                        <span
                          style={css`
                            font-size: 16px;
                            font-weight: 400;
                            color: #4a3e35;
                            line-height: 1.5;
                          `}
                        >
                          {p.wk}
                        </span>
                      ) : null}
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 400;
                          color: #51463d;
                          line-height: 1.5;
                        `}
                      >
                        {p.nt}
                      </span>
                    </a>
                  </div>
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
                    padding: 14px 0 2px;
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
        </main>
      </div>
    );
  }
}
