import { Fragment } from 'react';
import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import Icon from '../../components/Icon.jsx';
import { MAP_BORDER, MAP_FOREST, MAP_LAND, MAP_ROAD } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import AdminPlacesLogic from './AdminPlaces.logic.js';

export default class AdminPlaces extends AdminPlacesLogic {
  render() {
    const v = this.renderVals();
    return (
      <div
        style={css`
          min-height: 100vh;
          box-sizing: border-box;
          background: #fff;
          color: #17191c;
          font-family: Pretendard, sans-serif;
          letter-spacing: -0.01em;
          display: flex;
          flex-direction: column;
        `}
      >
        <AdminHeader me={v.sb?.me} />
        <main
          style={css`
            flex: 1;
            display: flex;
            flex-wrap: wrap;
          `}
        >
          <AdminSidebar counts={v.sb} active="places" />
          <div
            style={css`
              flex: 999 1 600px;
              min-width: 0;
              box-sizing: border-box;
              padding: 28px 32px 40px;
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
                    font-size: 30px;
                    font-weight: 700;
                    color: #17191c;
                    margin: 0;
                    letter-spacing: -0.03em;
                  `}
                >
                  장소 자료
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                    line-height: 1.5;
                  `}
                >
                  {'촬영지 '}
                  {v.sb?.pn}곳의 정보를 고쳐요. 변경한 것은 모두 이력에 남아요.
                </span>
              </div>
              <a
                href="#/admin/new"
                style={css`
                  min-height: 46px;
                  box-sizing: border-box;
                  padding: 0 22px;
                  border-radius: 10px;
                  background: #17191c;
                  color: #fff;
                  font-size: 15px;
                  font-weight: 600;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  gap: 8px;
                  padding: 0 18px;
                `}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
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
                  <path d="M12 5v14" />
                </svg>
                촬영지 올리기
              </a>
            </div>
            <div
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 24px;
                align-items: flex-start;
              `}
            >
              <section
                aria-label="목록"
                style={css`
                  flex: 1 1 290px;
                  max-width: 360px;
                  min-width: 0;
                  box-sizing: border-box;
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
                  <input
                    id="fq"
                    aria-label="장소 찾기"
                    autoComplete="off"
                    maxLength="300"
                    value={v.q}
                    onChange={v.setQ}
                    placeholder="장소 이름"
                    style={css`
                      width: 100%;
                      box-sizing: border-box;
                      min-height: 48px;
                      padding: 0 14px;
                      border: 1px solid #c4c8ce;
                      border-radius: 10px;
                      background: #fff;
                      color: #17191c;
                      font:
                        400 16px Pretendard,
                        sans-serif;
                    `}
                  />
                </div>
                <div
                  role="group"
                  aria-label="상태로 거르기"
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                  `}
                >
                  {list(v.filters).map((o, i) => (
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
                            500 15px Pretendard,
                            sans-serif;
                        `}
                      >
                        {o.t}
                      </button>
                    </Fragment>
                  ))}
                </div>
                <span
                  role="status"
                  style={css`
                    font-size: 14px;
                    color: #5f6670;
                  `}
                >
                  {v.found}
                </span>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    max-height: 640px;
                    overflow-y: auto;
                  `}
                >
                  {list(v.items).map((r, i) => (
                    <Fragment key={i}>
                      <button
                        aria-pressed={r.on}
                        onClick={r.pick}
                        style={css`
                          width: 100%;
                          box-sizing: border-box;
                          flex: none;
                          padding: 12px 14px;
                          border: 0;
                          border-radius: 10px;
                          background: ${r.bg};
                          color: #17191c;
                          text-align: left;
                          font-family: Pretendard, sans-serif;
                          display: flex;
                          flex-direction: column;
                          gap: 3px;
                        `}
                      >
                        <span
                          style={css`
                            display: flex;
                            justify-content: space-between;
                            gap: 10px;
                            font-size: 16px;
                            font-weight: 600;
                          `}
                        >
                          <span
                            style={css`
                              min-width: 0;
                            `}
                          >
                            {r.t}
                          </span>
                          <span
                            style={css`
                              flex: none;
                              font-size: 14px;
                              color: ${r.rc};
                            `}
                          >
                            {r.r}
                          </span>
                        </span>
                        <span
                          style={css`
                            font-size: 14px;
                            color: #5f6670;
                            line-height: 1.45;
                          `}
                        >
                          {r.b}
                        </span>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </section>
              <section
                aria-label="자세히"
                style={css`
                  flex: 999 1 460px;
                  min-width: 0;
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                `}
              >
                <div
                  role="status"
                  style={css`
                    display: contents;
                  `}
                >
                  {v.msg ? (
                    <div
                      style={css`
                        padding: 13px 16px;
                        border-radius: 10px;
                        background: #e6f3ec;
                        color: #1b7049;
                        font-size: 15px;
                        font-weight: 600;
                        line-height: 1.45;
                      `}
                    >
                      {v.msg}
                    </div>
                  ) : null}
                </div>
                {v.has ? (
                  <div
                    style={css`
                      box-sizing: border-box;
                      padding: 24px 26px;
                      border: 1px solid #e6e8eb;
                      border-radius: 14px;
                      display: flex;
                      flex-direction: column;
                      gap: 18px;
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
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 3px;
                          min-width: 0;
                        `}
                      >
                        <h2
                          style={css`
                            margin: 0;
                            font-size: 24px;
                            font-weight: 700;
                            letter-spacing: -0.02em;
                          `}
                        >
                          {v.cur?.t}
                        </h2>
                        <span
                          style={css`
                            font-size: 15px;
                            color: #5f6670;
                          `}
                        >
                          {v.cur?.sub}
                        </span>
                      </div>
                    </div>
                    <div
                      role="tablist"
                      aria-label="고칠 것"
                      style={css`
                        display: flex;
                        flex-wrap: wrap;
                        gap: 0 22px;
                        border-bottom: 1px solid #e6e8eb;
                      `}
                    >
                      {list(v.tabs).map((b, i) => (
                        <Fragment key={i}>
                          <button
                            role="tab"
                            aria-selected={b.on}
                            onClick={b.pick}
                            style={css`
                              min-height: 46px;
                              padding: 0;
                              border: 0;
                              border-bottom: 2px solid ${b.ln};
                              margin-bottom: -1px;
                              background: transparent;
                              color: ${b.co};
                              font:
                                600 16px Pretendard,
                                sans-serif;
                            `}
                          >
                            {b.t}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    {v.T1 ? (
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 18px;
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
                          <div
                            style={css`
                              display: flex;
                              justify-content: space-between;
                              gap: 8px;
                            `}
                          >
                            <label
                              htmlFor="nm"
                              style={css`
                                font-size: 15px;
                                font-weight: 600;
                              `}
                            >
                              장소 이름
                            </label>
                          </div>
                          <input
                            id="nm"
                            autoComplete="off"
                            maxLength="200"
                            value={v.d?.t}
                            onChange={v.setN}
                            placeholder=""
                            style={css`
                              width: 100%;
                              box-sizing: border-box;
                              min-height: 48px;
                              padding: 0 14px;
                              border: 1px solid #c4c8ce;
                              border-radius: 10px;
                              background: #fff;
                              color: #17191c;
                              font:
                                400 16px Pretendard,
                                sans-serif;
                            `}
                          />
                        </div>
                        {v.exact ? (
                          <>
                            <div
                              style={css`
                                display: flex;
                                flex-direction: column;
                                gap: 7px;
                                min-width: 0;
                              `}
                            >
                              <div
                                style={css`
                                  display: flex;
                                  justify-content: space-between;
                                  gap: 8px;
                                `}
                              >
                                <label
                                  htmlFor="ad"
                                  style={css`
                                    font-size: 15px;
                                    font-weight: 600;
                                  `}
                                >
                                  주소
                                </label>
                              </div>
                              <input
                                id="ad"
                                autoComplete="off"
                                maxLength="300"
                                value={v.d?.a}
                                onChange={v.setA}
                                placeholder=""
                                style={css`
                                  width: 100%;
                                  box-sizing: border-box;
                                  min-height: 48px;
                                  padding: 0 14px;
                                  border: 1px solid #c4c8ce;
                                  border-radius: 10px;
                                  background: #fff;
                                  color: #17191c;
                                  font:
                                    400 16px Pretendard,
                                    sans-serif;
                                `}
                              />
                            </div>
                            <p
                              style={css`
                                margin: 0;
                                font-size: 14px;
                                color: #5f6670;
                                line-height: 1.55;
                              `}
                            >
                              주소를 고쳐도 핀은 그대로예요. 핀은 ‘지도 핀’에서 옮겨요.
                            </p>
                          </>
                        ) : null}
                        {v.notExact ? (
                          <p
                            style={css`
                              margin: 0;
                              font-size: 14px;
                              color: #5f6670;
                              line-height: 1.55;
                            `}
                          >
                            정확한 위치를 공개하지 않는 장소예요. 주소는 ‘위치 공개’에서 고쳐요.
                          </p>
                        ) : null}
                        <div
                          style={css`
                            display: flex;
                            flex-direction: column;
                            gap: 12px;
                            min-width: 0;
                          `}
                        >
                          <h3
                            style={css`
                              font-size: 17px;
                              font-weight: 700;
                              color: #17191c;
                              margin: 0;
                            `}
                          >
                            지금 상태
                          </h3>
                          <div
                            role="group"
                            aria-label="지금 상태"
                            style={css`
                              display: flex;
                              flex-wrap: wrap;
                              gap: 8px;
                            `}
                          >
                            {list(v.opts).map((o, i) => (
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
                                      500 15px Pretendard,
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
                            display: flex;
                            align-items: center;
                            gap: 16px;
                            justify-content: space-between;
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
                            <h3
                              style={css`
                                font-size: 17px;
                                font-weight: 700;
                                color: #17191c;
                                margin: 0;
                              `}
                            >
                              확인 아이콘
                            </h3>
                            <span
                              style={css`
                                font-size: 14px;
                                font-weight: 400;
                                color: #5f6670;
                                line-height: 1.5;
                              `}
                            >
                              {v.iconHelp}
                            </span>
                          </div>
                          <button
                            role="switch"
                            aria-checked={v.d?.c}
                            aria-label="확인 아이콘"
                            onClick={v.flip}
                            style={css`
                              width: 56px;
                              height: 44px;
                              flex: none;
                              padding: 7px 2px;
                              border: 0;
                              background: transparent;
                              opacity: ${v.swOp};
                            `}
                          >
                            <span
                              style={css`
                                display: flex;
                                justify-content: ${v.swPos};
                                box-sizing: border-box;
                                width: 52px;
                                height: 30px;
                                padding: 3px;
                                border-radius: 15px;
                                background: ${v.swBg};
                              `}
                            >
                              <i
                                style={css`
                                  width: 24px;
                                  height: 24px;
                                  border-radius: 50%;
                                  background: #fff;
                                `}
                              />
                            </span>
                          </button>
                        </div>
                        <div
                          role="alert"
                          style={css`
                            display: contents;
                          `}
                        >
                          {v.err ? (
                            <p
                              style={css`
                                margin: 0;
                                font-size: 15px;
                                font-weight: 600;
                                color: #b03a1c;
                                line-height: 1.45;
                              `}
                            >
                              {v.err}
                            </p>
                          ) : null}
                        </div>
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 14px;
                            flex-wrap: wrap;
                          `}
                        >
                          <button
                            onClick={v.save}
                            style={css`
                              min-height: 46px;
                              padding: 0 18px;
                              border: 0;
                              border-radius: 10px;
                              background: #17191c;
                              color: #fff;
                              font:
                                600 15px Pretendard,
                                sans-serif;
                            `}
                          >
                            저장
                          </button>
                          <p
                            style={css`
                              margin: 0;
                              font-size: 14px;
                              color: #5f6670;
                              line-height: 1.55;
                            `}
                          >
                            마지막 확인일: 없음. 리뷰의 방문 날짜로만 바뀌어요.
                          </p>
                        </div>
                      </div>
                    ) : null}
                    {v.T2 ? (
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 16px;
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
                          <div
                            style={css`
                              display: flex;
                              justify-content: space-between;
                              gap: 8px;
                            `}
                          >
                            <label
                              htmlFor="cd"
                              style={css`
                                font-size: 15px;
                                font-weight: 600;
                              `}
                            >
                              쉬는 날
                            </label>
                          </div>
                          <input
                            id="cd"
                            autoComplete="off"
                            maxLength="200"
                            value={v.cd}
                            onChange={v.setCd}
                            placeholder="예: 월요일, 설·추석"
                            style={css`
                              width: 100%;
                              box-sizing: border-box;
                              min-height: 48px;
                              padding: 0 14px;
                              border: 1px solid #c4c8ce;
                              border-radius: 10px;
                              background: #fff;
                              color: #17191c;
                              font:
                                400 16px Pretendard,
                                sans-serif;
                            `}
                          />
                        </div>
                        <div
                          role="group"
                          aria-label="자주 쓰는 쉬는 날"
                          style={css`
                            display: flex;
                            flex-wrap: wrap;
                            gap: 8px;
                          `}
                        >
                          {list(v.days).map((o, i) => (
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
                                    500 15px Pretendard,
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
                            flex-direction: column;
                            gap: 7px;
                            min-width: 0;
                          `}
                        >
                          <div
                            style={css`
                              display: flex;
                              justify-content: space-between;
                              gap: 8px;
                            `}
                          >
                            <label
                              htmlFor="cs"
                              style={css`
                                font-size: 15px;
                                font-weight: 600;
                              `}
                            >
                              확인한 자료의 주소
                            </label>
                          </div>
                          <input
                            id="cs"
                            autoComplete="off"
                            maxLength="500"
                            value={v.cs}
                            onChange={v.setCs}
                            placeholder="https://"
                            style={css`
                              width: 100%;
                              box-sizing: border-box;
                              min-height: 48px;
                              padding: 0 14px;
                              border: 1px solid #c4c8ce;
                              border-radius: 10px;
                              background: #fff;
                              color: #17191c;
                              font:
                                400 16px Pretendard,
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
                          <div
                            style={css`
                              display: flex;
                              justify-content: space-between;
                              gap: 8px;
                            `}
                          >
                            <label
                              htmlFor="cm"
                              style={css`
                                font-size: 15px;
                                font-weight: 600;
                              `}
                            >
                              확인한 달
                            </label>
                          </div>
                          <input
                            id="cm"
                            autoComplete="off"
                            maxLength="7"
                            value={v.cm}
                            onChange={v.setCm}
                            placeholder="예: 2026-12"
                            style={css`
                              width: 100%;
                              box-sizing: border-box;
                              min-height: 48px;
                              padding: 0 14px;
                              border: 1px solid #c4c8ce;
                              border-radius: 10px;
                              background: #fff;
                              color: #17191c;
                              font:
                                400 16px Pretendard,
                                sans-serif;
                            `}
                          />
                        </div>
                        <div
                          style={css`
                            padding: 13px 16px;
                            border-radius: 10px;
                            background: #f5f6f7;
                            font-size: 15px;
                            line-height: 1.55;
                          `}
                        >
                          {v.cdShow}
                        </div>
                        <div
                          role="alert"
                          style={css`
                            display: contents;
                          `}
                        >
                          {v.err ? (
                            <p
                              style={css`
                                margin: 0;
                                font-size: 15px;
                                font-weight: 600;
                                color: #b03a1c;
                                line-height: 1.45;
                              `}
                            >
                              {v.err}
                            </p>
                          ) : null}
                        </div>
                        <div>
                          <button
                            onClick={v.saveCd}
                            style={css`
                              min-height: 46px;
                              padding: 0 18px;
                              border: 0;
                              border-radius: 10px;
                              background: #17191c;
                              color: #fff;
                              font:
                                600 15px Pretendard,
                                sans-serif;
                            `}
                          >
                            쉬는 날 저장
                          </button>
                        </div>
                      </div>
                    ) : null}
                    {v.T3 ? (
                      <>
                        {v.exact ? (
                          <div
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 16px;
                              min-width: 0;
                            `}
                          >
                            <div
                              style={css`
                                display: flex;
                                flex-direction: column;
                                gap: 12px;
                                min-width: 0;
                              `}
                            >
                              <div
                                style={css`
                                  position: relative;
                                  height: 300px;
                                  border-radius: 12px;
                                  overflow: hidden;
                                  background: #c3dbe8;
                                `}
                              >
                                <div
                                  onClick={v.mp?.put}
                                  style={css`
                                    position: absolute;
                                    inset: 0;
                                    cursor: crosshair;
                                  `}
                                >
                                  <svg
                                    viewBox="0 0 800 900"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                    style={css`
                                      position: absolute;
                                      display: block;
                                      width: ${v.mp?.w};
                                      height: ${v.mp?.h};
                                      left: ${v.mp?.l};
                                      top: ${v.mp?.t};
                                    `}
                                  >
                                    <path d={MAP_LAND} vectorEffect="non-scaling-stroke" fill="#f5f4ef" />
                                    <path d={MAP_FOREST} vectorEffect="non-scaling-stroke" fill="#e6e3dc" />
                                    <path
                                      d={MAP_BORDER}
                                      vectorEffect="non-scaling-stroke"
                                      fill="none"
                                      stroke="#fff"
                                      strokeWidth="2"
                                    />
                                    <path
                                      d={MAP_ROAD}
                                      vectorEffect="non-scaling-stroke"
                                      fill="none"
                                      stroke="#f0d48f"
                                      strokeWidth="3"
                                    />
                                  </svg>
                                  {list(v.mp?.near).map((p, i) => (
                                    <Fragment key={i}>
                                      <i
                                        title={p.t}
                                        style={css`
                                          position: absolute;
                                          left: ${p.x};
                                          top: ${p.y};
                                          width: 10px;
                                          height: 10px;
                                          margin: -5px 0 0 -5px;
                                          border-radius: 50%;
                                          background: #8a9099;
                                          border: 2px solid #fff;
                                          box-sizing: border-box;
                                        `}
                                      />
                                    </Fragment>
                                  ))}
                                  {v.mp?.on ? (
                                    <span
                                      style={css`
                                        position: absolute;
                                        left: ${v.mp?.x};
                                        top: ${v.mp?.y};
                                        transform: translate(-50%, -92%);
                                        color: #b03a1c;
                                        pointer-events: none;
                                      `}
                                    >
                                      <svg
                                        width="40"
                                        height="40"
                                        viewBox="0 0 24 24"
                                        fill="#b03a1c"
                                        stroke="#fff"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                        style={css`
                                          flex: none;
                                          display: block;
                                        `}
                                      >
                                        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                        <circle cx="12" cy="10" r="3" />
                                      </svg>
                                    </span>
                                  ) : null}
                                </div>
                                <div
                                  style={css`
                                    position: absolute;
                                    right: 12px;
                                    top: 12px;
                                    border-radius: 10px;
                                    overflow: hidden;
                                    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.22);
                                  `}
                                >
                                  <button
                                    aria-label="지도 크게 보기"
                                    onClick={v.mp?.zin}
                                    style={css`
                                      width: 44px;
                                      height: 44px;
                                      padding: 0;
                                      border: 0;
                                      background: #fff;
                                      color: #17191c;
                                      display: grid;
                                      place-items: center;
                                    `}
                                  >
                                    <Icon name="plus" size={19} />
                                  </button>
                                  <button
                                    aria-label="지도 넓게 보기"
                                    onClick={v.mp?.zout}
                                    style={css`
                                      width: 44px;
                                      height: 44px;
                                      padding: 0;
                                      border: 0;
                                      background: #fff;
                                      color: #17191c;
                                      display: grid;
                                      place-items: center;
                                    `}
                                  >
                                    <Icon name="minus" size={19} />
                                  </button>
                                  <button
                                    aria-label="핀이 있는 곳으로"
                                    onClick={v.mp?.home}
                                    style={css`
                                      width: 44px;
                                      height: 44px;
                                      padding: 0;
                                      border: 0;
                                      background: #fff;
                                      color: #17191c;
                                      display: grid;
                                      place-items: center;
                                    `}
                                  >
                                    <Icon name="locate" size={19} />
                                  </button>
                                </div>
                              </div>
                              <div
                                style={css`
                                  display: grid;
                                  grid-template-columns: 1fr 1fr;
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
                                  <div
                                    style={css`
                                      display: flex;
                                      justify-content: space-between;
                                      gap: 8px;
                                    `}
                                  >
                                    <label
                                      htmlFor="la"
                                      style={css`
                                        font-size: 15px;
                                        font-weight: 600;
                                      `}
                                    >
                                      위도
                                    </label>
                                  </div>
                                  <input
                                    id="la"
                                    autoComplete="off"
                                    maxLength="12"
                                    value={v.mp?.la}
                                    onChange={v.mp?.setLa}
                                    placeholder="예: 37.8691601"
                                    style={css`
                                      width: 100%;
                                      box-sizing: border-box;
                                      min-height: 48px;
                                      padding: 0 14px;
                                      border: 1px solid #c4c8ce;
                                      border-radius: 10px;
                                      background: #fff;
                                      color: #17191c;
                                      font:
                                        400 16px Pretendard,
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
                                  <div
                                    style={css`
                                      display: flex;
                                      justify-content: space-between;
                                      gap: 8px;
                                    `}
                                  >
                                    <label
                                      htmlFor="lo"
                                      style={css`
                                        font-size: 15px;
                                        font-weight: 600;
                                      `}
                                    >
                                      경도
                                    </label>
                                  </div>
                                  <input
                                    id="lo"
                                    autoComplete="off"
                                    maxLength="12"
                                    value={v.mp?.lo}
                                    onChange={v.mp?.setLo}
                                    placeholder="예: 128.8365243"
                                    style={css`
                                      width: 100%;
                                      box-sizing: border-box;
                                      min-height: 48px;
                                      padding: 0 14px;
                                      border: 1px solid #c4c8ce;
                                      border-radius: 10px;
                                      background: #fff;
                                      color: #17191c;
                                      font:
                                        400 16px Pretendard,
                                        sans-serif;
                                    `}
                                  />
                                </div>
                              </div>
                              <p
                                style={css`
                                  margin: 0;
                                  font-size: 14px;
                                  color: #5f6670;
                                  line-height: 1.55;
                                `}
                              >
                                지도를 누르거나 좌표를 적어 핀을 옮겨요. 회색 점은 이미 올린 촬영지예요.
                              </p>
                            </div>
                            <div
                              role="alert"
                              style={css`
                                display: contents;
                              `}
                            >
                              {v.err ? (
                                <p
                                  style={css`
                                    margin: 0;
                                    font-size: 15px;
                                    font-weight: 600;
                                    color: #b03a1c;
                                    line-height: 1.45;
                                  `}
                                >
                                  {v.err}
                                </p>
                              ) : null}
                            </div>
                            <div
                              style={css`
                                display: flex;
                                flex-wrap: wrap;
                                gap: 8px;
                              `}
                            >
                              <button
                                onClick={v.savePin}
                                style={css`
                                  min-height: 46px;
                                  padding: 0 18px;
                                  border: 0;
                                  border-radius: 10px;
                                  background: #17191c;
                                  color: #fff;
                                  font:
                                    600 15px Pretendard,
                                    sans-serif;
                                `}
                              >
                                핀 저장
                              </button>
                              {v.pinMoved ? (
                                <button
                                  onClick={v.resetPin}
                                  style={css`
                                    min-height: 46px;
                                    padding: 0 18px;
                                    border: 0;
                                    border-radius: 10px;
                                    background: #fff;
                                    color: #17191c;
                                    font:
                                      600 15px Pretendard,
                                      sans-serif;
                                    border: 1px solid #c4c8ce;
                                  `}
                                >
                                  원래 자리로
                                </button>
                              ) : null}
                            </div>
                          </div>
                        ) : null}
                        {v.notExact ? (
                          <p
                            style={css`
                              margin: 0;
                              padding: 28px 0;
                              font-size: 16px;
                              color: #5f6670;
                              line-height: 1.6;
                            `}
                          >
                            정확한 위치를 공개하지 않는 장소라 핀이 없어요. 핀을 찍으려면 먼저 ‘위치 공개’를 바꿔
                            주세요.
                          </p>
                        ) : null}
                      </>
                    ) : null}
                    {v.T4 ? (
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 14px;
                          min-width: 0;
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
                          <h3
                            style={css`
                              font-size: 17px;
                              font-weight: 700;
                              color: #17191c;
                              margin: 0;
                            `}
                          >
                            {'나온 작품 '}
                            {v.wn}편
                          </h3>
                          <span
                            style={css`
                              font-size: 14px;
                              font-weight: 400;
                              color: #5f6670;
                              line-height: 1.5;
                            `}
                          >
                            잘못 이어진 작품은 끊고, 빠진 작품은 이어 주세요.
                          </span>
                        </div>
                        <div
                          style={css`
                            max-height: 330px;
                            overflow-y: auto;
                          `}
                        >
                          {list(v.wl).map((w, i) => (
                            <Fragment key={i}>
                              <div
                                style={css`
                                  display: flex;
                                  flex-wrap: wrap;
                                  align-items: center;
                                  gap: 8px 12px;
                                  padding: 10px 0;
                                  border-bottom: 1px solid #e6e8eb;
                                `}
                              >
                                <span
                                  style={css`
                                    flex: 1 1 180px;
                                    min-width: 0;
                                    font-size: 16px;
                                    font-weight: 600;
                                  `}
                                >
                                  {w.t}{' '}
                                  <span
                                    style={css`
                                      font-size: 14px;
                                      font-weight: 400;
                                      color: #5f6670;
                                    `}
                                  >
                                    {w.y}
                                  </span>
                                </span>
                                <button
                                  onClick={w.next}
                                  style={css`
                                    min-height: 44px;
                                    padding: 0 14px;
                                    border: 1px solid #c4c8ce;
                                    border-radius: 10px;
                                    background: #fff;
                                    color: #17191c;
                                    font:
                                      600 14px Pretendard,
                                      sans-serif;
                                  `}
                                >
                                  {'촬영 구분: '}
                                  {w.f}
                                </button>
                                <button
                                  onClick={w.cut}
                                  style={css`
                                    min-height: 44px;
                                    padding: 0 14px;
                                    border: 1px solid #c4c8ce;
                                    border-radius: 10px;
                                    background: #fff;
                                    color: #b03a1c;
                                    font:
                                      600 14px Pretendard,
                                      sans-serif;
                                  `}
                                >
                                  연결 끊기
                                </button>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        {v.ask ? (
                          <div
                            role="group"
                            aria-label="한 번 더 확인"
                            style={css`
                              padding: 18px 20px;
                              border: 1px solid #e3b7ab;
                              border-radius: 12px;
                              background: #fdf5f2;
                              display: flex;
                              flex-direction: column;
                              gap: 12px;
                            `}
                          >
                            <div
                              style={css`
                                display: flex;
                                flex-direction: column;
                                gap: 4px;
                              `}
                            >
                              <b
                                style={css`
                                  font-size: 17px;
                                `}
                              >
                                {v.ask?.t}
                              </b>
                              <span
                                style={css`
                                  font-size: 15px;
                                  color: #3c424a;
                                  line-height: 1.55;
                                `}
                              >
                                {v.ask?.b}
                              </span>
                            </div>
                            <div
                              style={css`
                                display: flex;
                                flex-wrap: wrap;
                                gap: 8px;
                              `}
                            >
                              <button
                                onClick={v.ask?.yes}
                                style={css`
                                  min-height: 46px;
                                  padding: 0 18px;
                                  border: 0;
                                  border-radius: 10px;
                                  background: #b03a1c;
                                  color: #fff;
                                  font:
                                    600 15px Pretendard,
                                    sans-serif;
                                `}
                              >
                                {v.ask?.y}
                              </button>
                              <button
                                onClick={v.ask?.no}
                                style={css`
                                  min-height: 46px;
                                  padding: 0 18px;
                                  border: 0;
                                  border-radius: 10px;
                                  background: #fff;
                                  color: #17191c;
                                  font:
                                    600 15px Pretendard,
                                    sans-serif;
                                  border: 1px solid #c4c8ce;
                                `}
                              >
                                취소
                              </button>
                            </div>
                          </div>
                        ) : null}
                        <p
                          style={css`
                            margin: 0;
                            font-size: 14px;
                            color: #5f6670;
                            line-height: 1.55;
                          `}
                        >
                          촬영 구분을 누르면 실제 촬영, 세트, 배경지, 미확인 순서로 바뀌어요.
                        </p>
                        <div
                          style={css`
                            padding-top: 16px;
                            border-top: 1px solid #e6e8eb;
                            display: flex;
                            flex-direction: column;
                            gap: 6px;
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
                            <div
                              style={css`
                                display: flex;
                                justify-content: space-between;
                                gap: 8px;
                              `}
                            >
                              <label
                                htmlFor="wq"
                                style={css`
                                  font-size: 15px;
                                  font-weight: 600;
                                `}
                              >
                                작품 잇기
                              </label>
                            </div>
                            <input
                              id="wq"
                              autoComplete="off"
                              maxLength="300"
                              value={v.wq}
                              onChange={v.setWq}
                              placeholder="작품 이름으로 찾기"
                              style={css`
                                width: 100%;
                                box-sizing: border-box;
                                min-height: 48px;
                                padding: 0 14px;
                                border: 1px solid #c4c8ce;
                                border-radius: 10px;
                                background: #fff;
                                color: #17191c;
                                font:
                                  400 16px Pretendard,
                                  sans-serif;
                              `}
                            />
                          </div>
                          {list(v.wf).map((w, i) => (
                            <Fragment key={i}>
                              <div
                                style={css`
                                  display: flex;
                                  flex-wrap: wrap;
                                  align-items: center;
                                  gap: 8px 12px;
                                  padding: 10px 0;
                                  border-bottom: 1px solid #e6e8eb;
                                `}
                              >
                                <span
                                  style={css`
                                    flex: 1 1 180px;
                                    min-width: 0;
                                    font-size: 16px;
                                    font-weight: 600;
                                  `}
                                >
                                  {w.t}{' '}
                                  <span
                                    style={css`
                                      font-size: 14px;
                                      font-weight: 400;
                                      color: #5f6670;
                                    `}
                                  >
                                    {w.y}
                                  </span>
                                </span>
                                <button
                                  onClick={w.add}
                                  style={css`
                                    min-height: 44px;
                                    padding: 0 14px;
                                    border: 1px solid #c4c8ce;
                                    border-radius: 10px;
                                    background: #fff;
                                    color: #17191c;
                                    font:
                                      600 14px Pretendard,
                                      sans-serif;
                                  `}
                                >
                                  잇기
                                </button>
                              </div>
                            </Fragment>
                          ))}
                          {v.wNone ? (
                            <div
                              style={css`
                                display: flex;
                                align-items: center;
                                gap: 12px;
                                flex-wrap: wrap;
                              `}
                            >
                              <p
                                style={css`
                                  margin: 0;
                                  font-size: 14px;
                                  color: #5f6670;
                                  line-height: 1.55;
                                `}
                              >
                                목록에 없는 작품이에요.
                              </p>
                              <a
                                href="#/admin/new"
                                style={css`
                                  min-height: 44px;
                                  display: inline-flex;
                                  align-items: center;
                                  gap: 6px;
                                  font-size: 15px;
                                  font-weight: 600;
                                  color: #17191c;
                                `}
                              >
                                촬영지 올리기에서 새로 만들기
                                <Icon name="chevron-right" size={16} />
                              </a>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    ) : null}
                    {v.T5 ? (
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 16px;
                          min-width: 0;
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
                          <h3
                            style={css`
                              font-size: 17px;
                              font-weight: 700;
                              color: #17191c;
                              margin: 0;
                            `}
                          >
                            위치 공개
                          </h3>
                          <span
                            style={css`
                              font-size: 14px;
                              font-weight: 400;
                              color: #5f6670;
                              line-height: 1.5;
                            `}
                          >
                            사는 집처럼 알리면 안 되는 곳은 위치를 숨겨요.
                          </span>
                        </div>
                        <div
                          role="group"
                          aria-label="위치 공개"
                          style={css`
                            display: flex;
                            flex-wrap: wrap;
                            gap: 8px;
                          `}
                        >
                          {list(v.levels).map((o, i) => (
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
                                    500 15px Pretendard,
                                    sans-serif;
                                `}
                              >
                                {o.t}
                              </button>
                            </Fragment>
                          ))}
                        </div>
                        {v.area ? (
                          <div
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 7px;
                              min-width: 0;
                            `}
                          >
                            <div
                              style={css`
                                display: flex;
                                justify-content: space-between;
                                gap: 8px;
                              `}
                            >
                              <label
                                htmlFor="ar"
                                style={css`
                                  font-size: 15px;
                                  font-weight: 600;
                                `}
                              >
                                동 이름까지의 주소
                              </label>
                            </div>
                            <input
                              id="ar"
                              autoComplete="off"
                              maxLength="300"
                              value={v.ar}
                              onChange={v.setAr}
                              placeholder="예: 서울특별시 종로구 평창동"
                              style={css`
                                width: 100%;
                                box-sizing: border-box;
                                min-height: 48px;
                                padding: 0 14px;
                                border: 1px solid #c4c8ce;
                                border-radius: 10px;
                                background: #fff;
                                color: #17191c;
                                font:
                                  400 16px Pretendard,
                                  sans-serif;
                              `}
                            />
                          </div>
                        ) : null}
                        {v.hid ? (
                          <>
                            <div
                              style={css`
                                display: flex;
                                flex-direction: column;
                                gap: 7px;
                                min-width: 0;
                              `}
                            >
                              <div
                                style={css`
                                  display: flex;
                                  justify-content: space-between;
                                  gap: 8px;
                                `}
                              >
                                <label
                                  htmlFor="no"
                                  style={css`
                                    font-size: 15px;
                                    font-weight: 600;
                                  `}
                                >
                                  안내
                                </label>
                              </div>
                              <input
                                id="no"
                                autoComplete="off"
                                maxLength="300"
                                value={v.no}
                                onChange={v.setNo}
                                placeholder="예: 사람이 사는 집이라 위치는 알려 드리지 않아요"
                                style={css`
                                  width: 100%;
                                  box-sizing: border-box;
                                  min-height: 48px;
                                  padding: 0 14px;
                                  border: 1px solid #c4c8ce;
                                  border-radius: 10px;
                                  background: #fff;
                                  color: #17191c;
                                  font:
                                    400 16px Pretendard,
                                    sans-serif;
                                `}
                              />
                            </div>
                            <p
                              style={css`
                                margin: 0;
                                font-size: 14px;
                                color: #5f6670;
                                line-height: 1.55;
                              `}
                            >
                              안내는 모두에게 보여요. 비워 두면 장소 전체가 화면에서 사라져요.
                            </p>
                          </>
                        ) : null}
                        <div
                          role="alert"
                          style={css`
                            display: contents;
                          `}
                        >
                          {v.err ? (
                            <p
                              style={css`
                                margin: 0;
                                font-size: 15px;
                                font-weight: 600;
                                color: #b03a1c;
                                line-height: 1.45;
                              `}
                            >
                              {v.err}
                            </p>
                          ) : null}
                        </div>
                        {v.ask ? (
                          <div
                            role="group"
                            aria-label="한 번 더 확인"
                            style={css`
                              padding: 18px 20px;
                              border: 1px solid #e3b7ab;
                              border-radius: 12px;
                              background: #fdf5f2;
                              display: flex;
                              flex-direction: column;
                              gap: 12px;
                            `}
                          >
                            <div
                              style={css`
                                display: flex;
                                flex-direction: column;
                                gap: 4px;
                              `}
                            >
                              <b
                                style={css`
                                  font-size: 17px;
                                `}
                              >
                                {v.ask?.t}
                              </b>
                              <span
                                style={css`
                                  font-size: 15px;
                                  color: #3c424a;
                                  line-height: 1.55;
                                `}
                              >
                                {v.ask?.b}
                              </span>
                            </div>
                            <div
                              style={css`
                                display: flex;
                                flex-wrap: wrap;
                                gap: 8px;
                              `}
                            >
                              <button
                                onClick={v.ask?.yes}
                                style={css`
                                  min-height: 46px;
                                  padding: 0 18px;
                                  border: 0;
                                  border-radius: 10px;
                                  background: #b03a1c;
                                  color: #fff;
                                  font:
                                    600 15px Pretendard,
                                    sans-serif;
                                `}
                              >
                                {v.ask?.y}
                              </button>
                              <button
                                onClick={v.ask?.no}
                                style={css`
                                  min-height: 46px;
                                  padding: 0 18px;
                                  border: 0;
                                  border-radius: 10px;
                                  background: #fff;
                                  color: #17191c;
                                  font:
                                    600 15px Pretendard,
                                    sans-serif;
                                  border: 1px solid #c4c8ce;
                                `}
                              >
                                취소
                              </button>
                            </div>
                          </div>
                        ) : null}
                        {v.idle ? (
                          <div>
                            <button
                              onClick={v.saveLoc}
                              style={css`
                                min-height: 46px;
                                padding: 0 18px;
                                border: 0;
                                border-radius: 10px;
                                background: #fff;
                                color: #17191c;
                                font:
                                  600 15px Pretendard,
                                  sans-serif;
                                border: 1px solid #c4c8ce;
                              `}
                            >
                              위치 공개 바꾸기
                            </button>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 20px;
                        border-top: 1px solid #e6e8eb;
                        padding-top: 8px;
                        flex-wrap: wrap;
                      `}
                    >
                      <a
                        onClick={v.toEdit}
                        href="#/admin/changes"
                        style={css`
                          min-height: 44px;
                          display: inline-flex;
                          align-items: center;
                          gap: 6px;
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        변경 이력 보기
                        <Icon name="chevron-right" size={16} />
                      </a>
                      <a
                        onClick={v.toPlace}
                        href="#/place"
                        style={css`
                          min-height: 44px;
                          display: inline-flex;
                          align-items: center;
                          gap: 6px;
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        장소 보기
                        <Icon name="chevron-right" size={16} />
                      </a>
                    </div>
                  </div>
                ) : null}
              </section>
            </div>
          </div>
        </main>
      </div>
    );
  }
}
