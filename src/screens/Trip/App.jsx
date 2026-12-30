import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import { MAP_BORDER, MAP_FOREST, MAP_LAND, MAP_ROAD } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import TripLogic from './logic.js';

export default class TripApp extends TripLogic {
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
            href="#/trips"
            aria-label="뒤로"
            style={css`
              width: 44px;
              height: 44px;
              margin-right: 44px;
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
            {v.t}
          </h1>
          <div
            style={css`
              min-width: 44px;
              display: flex;
              justify-content: flex-end;
            `}
          >
            <a
              href="#/keepsake"
              onClick={v.toPf}
              aria-label="팜플렛, 엽서 만들기"
              style={css`
                width: 44px;
                height: 44px;
                display: grid;
                place-items: center;
              `}
            >
              <Icon name="printer" size={21} stroke={1.6} />
            </a>
            <a
              href="#/invite"
              aria-label="초대와 공유"
              style={css`
                width: 44px;
                height: 44px;
                display: grid;
                place-items: center;
              `}
            >
              <Icon name="user-plus" size={20} />
            </a>
          </div>
        </div>
        <div
          style={css`
            flex: none;
            height: 176px;
            display: flex;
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
                <path d={MAP_BORDER} vectorEffect="non-scaling-stroke" fill="none" stroke="#f9f3eb" strokeWidth="1.8" />
                <path d={MAP_ROAD} vectorEffect="non-scaling-stroke" fill="none" stroke="#dfc79d" strokeWidth="2.4" />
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
        <div
          style={css`
            flex: none;
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 12px 20px;
            border-bottom: 1px solid #d8cabb;
          `}
        >
          <div
            style={css`
              flex: 1;
              min-width: 0;
              overflow-x: auto;
              scrollbar-width: none;
            `}
          >
            <div
              role="group"
              aria-label="날짜"
              style={css`
                display: flex;
                width: max-content;
                gap: 8px;
              `}
            >
              {list(v.dt).map((o, i) => (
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
          <button
            aria-label="더하기"
            onClick={v.addD}
            style={css`
              width: 44px;
              height: 44px;
              flex: none;
              padding: 0;
              border: 0;
              border-radius: 50%;
              background: transparent;
              box-shadow: inset 0 0 0 1px #b7a696;
              color: #241f1a;
              display: grid;
              place-items: center;
            `}
          >
            <Icon name="plus" size={20} />
          </button>
        </div>
        <div
          style={css`
            flex: 1 0 auto;
            padding: 14px 16px 20px;
            background: #f6eee5;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-direction: column;
              gap: 12px;
            `}
          >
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
            {v.ad ? (
              <div
                style={css`
                  padding: 18px;
                  border-radius: 18px;
                  border: 1px solid #d8cabb;
                  background: rgba(255, 251, 245, 0.42);
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    gap: 10px;
                    align-items: flex-end;
                  `}
                >
                  <div
                    style={css`
                      flex: 1;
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
                      <label
                        htmlFor="aqa"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        저장한 곳이나 다른 촬영지
                      </label>
                      <input
                        id="aqa"
                        type="text"
                        maxLength="200"
                        autoComplete="off"
                        value={v.q}
                        onChange={v.setQ}
                        placeholder="장소 이름으로 찾기"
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
                      flex: 0 0 116px;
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
                        htmlFor="ata"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        시각
                      </label>
                      <input
                        id="ata"
                        type="time"
                        maxLength="200"
                        autoComplete="off"
                        value={v.tm}
                        onChange={v.setTm}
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
                  </div>
                </div>
                <div>
                  {list(v.pool).map((p, i) => (
                    <Fragment key={i}>
                      <button
                        onClick={p.go}
                        style={css`
                          width: 100%;
                          min-height: 50px;
                          padding: 4px 0;
                          border: 0;
                          border-top: 1px solid #d8cabb;
                          background: transparent;
                          color: #241f1a;
                          text-align: left;
                          font-family: Pretendard, sans-serif;
                          display: flex;
                          align-items: center;
                          justify-content: space-between;
                          gap: 8px;
                        `}
                      >
                        <span
                          style={css`
                            font-size: 17px;
                            font-weight: 400;
                          `}
                        >
                          {p.t}{' '}
                          <span
                            style={css`
                              font-size: 15px;
                              font-weight: 400;
                              color: #51463d;
                            `}
                          >
                            {p.ad}
                          </span>
                        </span>
                        <Icon name="plus" size={18} />
                      </button>
                    </Fragment>
                  ))}
                  {v.pnone ? (
                    <p
                      style={css`
                        margin: 0;
                        font-size: 15px;
                        color: #51463d;
                        line-height: 1.55;
                      `}
                    >
                      찾는 장소가 없어요.
                    </p>
                  ) : null}
                </div>
                <div
                  style={css`
                    display: flex;
                    gap: 8px;
                    align-items: flex-end;
                  `}
                >
                  <div
                    style={css`
                      flex: 1;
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
                      <label
                        htmlFor="ana"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        식사나 숙소처럼 직접 적기
                      </label>
                      <input
                        id="ana"
                        type="text"
                        maxLength="40"
                        autoComplete="off"
                        value={v.nm}
                        onChange={v.setNm}
                        placeholder="예: 점심, 막국수"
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
                  <button
                    onClick={v.own}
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
                      min-height: 48px;
                    `}
                  >
                    더하기
                  </button>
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
                <div>
                  <button
                    onClick={v.adX}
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
                    닫기
                  </button>
                </div>
              </div>
            ) : null}
            {v.mmOn ? (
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
                  gap: 8px;
                  padding: 18px;
                `}
              >
                <h2
                  style={css`
                    font-size: 19px;
                    font-weight: 600;
                    color: #241f1a;
                    margin: 0;
                    letter-spacing: -0.015em;
                  `}
                >
                  함께 쓰는 메모
                </h2>
                <div>
                  {list(v.memo).map((x, i) => (
                    <Fragment key={i}>
                      <div
                        style={css`
                          border-bottom: 1px solid #d8cabb;
                        `}
                      >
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
                          <span
                            style={css`
                              flex: 1;
                              color: ${x.c};
                            `}
                          >
                            {x.t}
                          </span>
                          <span
                            style={css`
                              font-size: 15px;
                              font-weight: 400;
                              color: #51463d;
                            `}
                          >
                            {x.w}
                          </span>
                        </button>
                      </div>
                    </Fragment>
                  ))}
                  <form
                    onSubmit={v.mmAdd}
                    style={css`
                      display: flex;
                      gap: 8px;
                      margin: 10px 0 0;
                    `}
                  >
                    <input
                      aria-label="메모 더하기"
                      value={v.mm}
                      onChange={v.setMm}
                      maxLength="60"
                      placeholder="메모 더하기"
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
                        min-height: 46px;
                        flex: 1;
                        min-width: 0;
                      `}
                    />
                    <button
                      type="submit"
                      aria-label="메모 저장"
                      style={css`
                        width: 46px;
                        height: 46px;
                        flex: none;
                        border: 0;
                        border-radius: 999px;
                        background: #241f1a;
                        color: #fbf6ef;
                        display: grid;
                        place-items: center;
                      `}
                    >
                      <Icon name="plus" size={19} />
                    </button>
                  </form>
                </div>
              </section>
            ) : null}
            {v.ed ? (
              <div
                style={css`
                  padding: 16px;
                  border-radius: 18px;
                  background: rgba(190, 170, 150, 0.2);
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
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
                    htmlFor="e1a"
                    style={css`
                      font-size: 16px;
                      font-weight: 400;
                    `}
                  >
                    여행 이름
                  </label>
                  <input
                    id="e1a"
                    type="text"
                    maxLength="20"
                    autoComplete="off"
                    value={v.en}
                    onChange={v.setEn}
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
                <div
                  style={css`
                    display: flex;
                    gap: 10px;
                  `}
                >
                  <div
                    style={css`
                      flex: 1;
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
                      <label
                        htmlFor="e2a"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        시작하는 날
                      </label>
                      <input
                        id="e2a"
                        type="date"
                        maxLength="200"
                        autoComplete="off"
                        value={v.es}
                        onChange={v.setEs}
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
                  </div>
                  <div
                    style={css`
                      flex: 0 0 84px;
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
                        htmlFor="e3a"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        며칠
                      </label>
                      <input
                        id="e3a"
                        type="number"
                        maxLength="200"
                        autoComplete="off"
                        value={v.ed2}
                        onChange={v.setEd}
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
                    flex-wrap: wrap;
                    gap: 8px;
                  `}
                >
                  <button
                    onClick={v.edOk}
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
                    저장
                  </button>
                  <button
                    onClick={v.edGo}
                    style={css`
                      letter-spacing: 0;
                      min-height: 46px;
                      padding: 0 18px;
                      border: 0;
                      border-radius: 999px;
                      background: transparent;
                      color: #241f1a;
                      font:
                        400 16px Pretendard,
                        sans-serif;
                      border: 1px solid #bfae9d;
                    `}
                  >
                    취소
                  </button>
                </div>
              </div>
            ) : null}
            {list(v.days).map((d, i) => (
              <Fragment key={i}>
                <ol
                  style={css`
                    margin: 0;
                    padding: 0;
                    list-style: none;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                  `}
                >
                  {list(d.it).map((x, k) => (
                    <Fragment key={k}>
                      <li
                        style={css`
                          padding: 12px 6px 6px 14px;
                          border: 1px solid #d8cabb;
                          border-radius: 18px;
                          background: rgba(255, 251, 245, 0.42);
                        `}
                      >
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 12px;
                          `}
                        >
                          {x.pl ? (
                            <a
                              href="#/place"
                              onClick={x.open}
                              aria-label={`${x.t} 보기`}
                              style={css`
                                flex: none;
                              `}
                            >
                              <span
                                style={css`
                                  position: relative;
                                  display: grid;
                                  place-items: center;
                                  flex: none;
                                  width: 58px;
                                  height: 58px;
                                  border-radius: 12px;
                                  overflow: hidden;
                                  background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                                  color: #5a4e44;
                                `}
                              >
                                {x.no ? <Icon name="map-pin" size={20} /> : null}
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
                            </a>
                          ) : null}
                          {x.food ? (
                            <span
                              style={css`
                                width: 58px;
                                height: 58px;
                                border-radius: 12px;
                                background: rgba(190, 170, 150, 0.2);
                                display: grid;
                                place-items: center;
                                flex: none;
                                color: #51463d;
                              `}
                            >
                              <Icon name="utensils" size={22} />
                            </span>
                          ) : null}
                          {x.bed ? (
                            <span
                              style={css`
                                width: 58px;
                                height: 58px;
                                border-radius: 12px;
                                background: rgba(190, 170, 150, 0.2);
                                display: grid;
                                place-items: center;
                                flex: none;
                                color: #51463d;
                              `}
                            >
                              <Icon name="bed-double" size={22} />
                            </span>
                          ) : null}
                          {x.oth ? (
                            <span
                              style={css`
                                width: 58px;
                                height: 58px;
                                border-radius: 12px;
                                background: rgba(190, 170, 150, 0.2);
                                display: grid;
                                place-items: center;
                                flex: none;
                                color: #51463d;
                              `}
                            >
                              <Icon name="flag" size={22} />
                            </span>
                          ) : null}
                          <div
                            style={css`
                              flex: 1;
                              min-width: 0;
                              display: flex;
                              flex-direction: column;
                              gap: 3px;
                            `}
                          >
                            <span
                              style={css`
                                display: flex;
                                align-items: center;
                                flex-wrap: wrap;
                                gap: 4px 8px;
                              `}
                            >
                              <b
                                style={css`
                                  font-size: 18px;
                                  line-height: 1.35;
                                `}
                              >
                                {x.t}
                              </b>
                            </span>
                            <span
                              style={css`
                                font-size: 15px;
                                color: ${x.bc};
                                line-height: 1.45;
                              `}
                            >
                              {x.b}
                            </span>
                          </div>
                        </div>
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            justify-content: space-between;
                            margin-top: 4px;
                          `}
                        >
                          <input
                            type="time"
                            aria-label={`${x.t} 시각`}
                            value={x.tm}
                            onChange={x.setTm}
                            style={css`
                              min-height: 40px;
                              padding: 0 4px;
                              border: 0;
                              background: transparent;
                              color: #241f1a;
                              font:
                                400 16px Pretendard,
                                sans-serif;
                            `}
                          />
                          <span
                            style={css`
                              display: flex;
                            `}
                          >
                            <button
                              aria-label={`${x.t} 위로`}
                              onClick={x.up}
                              disabled={x.first}
                              style={css`
                                width: 44px;
                                height: 40px;
                                padding: 0;
                                border: 0;
                                background: transparent;
                                color: #51463d;
                                opacity: ${x.upOff};
                                display: grid;
                                place-items: center;
                              `}
                            >
                              <Icon name="arrow-up" size={18} />
                            </button>
                            <button
                              aria-label={`${x.t} 아래로`}
                              onClick={x.dn}
                              disabled={x.last}
                              style={css`
                                width: 44px;
                                height: 40px;
                                padding: 0;
                                border: 0;
                                background: transparent;
                                color: #51463d;
                                opacity: ${x.dnOff};
                                display: grid;
                                place-items: center;
                              `}
                            >
                              <Icon name="arrow-down" size={18} />
                            </button>
                            <button
                              aria-label={`${x.t} 빼기`}
                              onClick={x.del}
                              style={css`
                                width: 44px;
                                height: 40px;
                                padding: 0;
                                border: 0;
                                background: transparent;
                                color: #51463d;
                                display: grid;
                                place-items: center;
                              `}
                            >
                              <Icon name="x" size={18} />
                            </button>
                          </span>
                        </div>
                      </li>
                    </Fragment>
                  ))}
                </ol>
                {d.none ? (
                  <p
                    style={css`
                      margin: 0;
                      padding: 26px 0;
                      text-align: center;
                      border: 1px dashed #bfae9d;
                      border-radius: 18px;
                      font-size: 16px;
                      color: #51463d;
                    `}
                  >
                    아직 비어 있어요. 갈 곳을 더해 주세요.
                  </p>
                ) : null}
              </Fragment>
            ))}
            <div>
              <button
                onClick={v.edGo}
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
                <Icon name="pencil" size={16} />
                이름과 날짜 고치기
              </button>
            </div>
          </div>
        </div>
        <div
          style={css`
            position: sticky;
            bottom: 0;
            z-index: 10;
            flex: none;
            display: flex;
            gap: 10px;
            padding: 12px 16px 24px;
            border-top: 1px solid #d8cabb;
            background: #f5ede4;
          `}
        >
          <button
            onClick={v.mmGo}
            style={css`
              letter-spacing: 0;
              min-height: 44px;
              padding: 0 14px;
              border: 1px solid #bfae9d;
              border-radius: 999px;
              background: transparent;
              color: #241f1a;
              font:
                400 16px Pretendard,
                sans-serif;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 7px;
              flex: 1;
              min-height: 48px;
              border-radius: 999px;
            `}
          >
            <Icon name="list-checks" size={18} />
            {v.mmN}
          </button>
          <a
            href="#/settle"
            style={css`
              letter-spacing: 0;
              min-height: 48px;
              box-sizing: border-box;
              padding: 0 22px;
              border-radius: 999px;
              background: transparent;
              color: #241f1a;
              font-size: 16px;
              font-weight: 400;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              border: 1px solid #bfae9d;
              flex: 1;
            `}
          >
            <Icon name="wallet" size={18} />
            정산
          </a>
        </div>
      </div>
    );
  }
}
