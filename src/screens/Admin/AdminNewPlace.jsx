import { Fragment } from 'react';
import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import Icon from '../../components/Icon.jsx';
import { MAP_BORDER, MAP_FOREST, MAP_LAND, MAP_ROAD } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import AdminNewPlaceLogic from './AdminNewPlace.logic.js';

export default class AdminNewPlace extends AdminNewPlaceLogic {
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
                  촬영지 올리기
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                    line-height: 1.5;
                  `}
                >
                  작품, 장소, 장면, 자료를 한 번에 넣어요.
                </span>
              </div>
            </div>
            {v.form ? (
              <div
                style={css`
                  display: flex;
                  flex-wrap: wrap;
                  gap: 24px;
                  align-items: flex-start;
                `}
              >
                <div
                  style={css`
                    flex: 999 1 460px;
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                  `}
                >
                  <section
                    aria-label="작품"
                    style={css`
                      padding: 24px 26px;
                      border: 1px solid #e6e8eb;
                      border-radius: 14px;
                      display: flex;
                      flex-direction: column;
                      gap: 16px;
                    `}
                  >
                    <div
                      style={css`
                        display: flex;
                        gap: 12px;
                        align-items: flex-start;
                      `}
                    >
                      <span
                        aria-hidden="true"
                        style={css`
                          width: 28px;
                          height: 28px;
                          flex: none;
                          border-radius: 50%;
                          background: #17191c;
                          color: #fff;
                          display: grid;
                          place-items: center;
                          font-size: 14px;
                          font-weight: 700;
                        `}
                      >
                        1
                      </span>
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
                            font-size: 20px;
                            font-weight: 700;
                            color: #17191c;
                            margin: 0;
                          `}
                        >
                          작품
                        </h2>
                        <span
                          style={css`
                            font-size: 15px;
                            font-weight: 400;
                            color: #5f6670;
                            line-height: 1.5;
                          `}
                        >
                          어떤 작품에 나온 곳인가요?
                        </span>
                      </div>
                    </div>
                    {v.wOn ? (
                      <div
                        style={css`
                          padding: 14px 16px;
                          border-radius: 10px;
                          background: #f5f6f7;
                          display: flex;
                          align-items: center;
                          gap: 12px;
                        `}
                      >
                        <span
                          style={css`
                            flex: 1;
                            min-width: 0;
                            font-size: 17px;
                            font-weight: 700;
                          `}
                        >
                          {v.wName}{' '}
                          <span
                            style={css`
                              font-size: 14px;
                              font-weight: 400;
                              color: #5f6670;
                            `}
                          >
                            {v.wSub}
                          </span>
                        </span>
                        <button
                          onClick={v.wOff}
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
                          바꾸기
                        </button>
                      </div>
                    ) : null}
                    {v.wPick ? (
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
                              htmlFor="w1"
                              style={css`
                                font-size: 15px;
                                font-weight: 600;
                              `}
                            >
                              작품 찾기
                            </label>
                          </div>
                          <input
                            id="w1"
                            autoComplete="off"
                            maxLength="300"
                            value={v.wq}
                            onChange={v.setWq}
                            placeholder="작품 이름"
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
                            gap: 0px;
                            min-width: 0;
                          `}
                        >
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
                                  고르기
                                </button>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                        {v.wNew ? (
                          <button
                            onClick={v.mkNew}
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
                            ‘{v.wq}’ 새 작품으로 만들기
                          </button>
                        ) : null}
                      </>
                    ) : null}
                    {v.isNew ? (
                      <>
                        <div
                          style={css`
                            display: flex;
                            flex-direction: column;
                            gap: 9px;
                            min-width: 0;
                          `}
                        >
                          <span
                            style={css`
                              font-size: 15px;
                              font-weight: 600;
                              color: #17191c;
                            `}
                          >
                            종류
                          </span>
                          <div
                            role="group"
                            aria-label="종류"
                            style={css`
                              display: flex;
                              flex-wrap: wrap;
                              gap: 8px;
                            `}
                          >
                            {list(v.kinds).map((o, i) => (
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
                              htmlFor="rel"
                              style={css`
                                font-size: 15px;
                                font-weight: 600;
                              `}
                            >
                              첫 방송일이나 개봉일
                            </label>
                          </div>
                          <input
                            id="rel"
                            autoComplete="off"
                            maxLength="10"
                            value={v.rel}
                            onChange={v.setRel}
                            placeholder="예: 2021-08-28"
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
                      </>
                    ) : null}
                  </section>
                  <section
                    aria-label="장소"
                    style={css`
                      padding: 24px 26px;
                      border: 1px solid #e6e8eb;
                      border-radius: 14px;
                      display: flex;
                      flex-direction: column;
                      gap: 16px;
                    `}
                  >
                    <div
                      style={css`
                        display: flex;
                        gap: 12px;
                        align-items: flex-start;
                      `}
                    >
                      <span
                        aria-hidden="true"
                        style={css`
                          width: 28px;
                          height: 28px;
                          flex: none;
                          border-radius: 50%;
                          background: #17191c;
                          color: #fff;
                          display: grid;
                          place-items: center;
                          font-size: 14px;
                          font-weight: 700;
                        `}
                      >
                        2
                      </span>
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
                            font-size: 20px;
                            font-weight: 700;
                            color: #17191c;
                            margin: 0;
                          `}
                        >
                          장소
                        </h2>
                        <span
                          style={css`
                            font-size: 15px;
                            font-weight: 400;
                            color: #5f6670;
                            line-height: 1.5;
                          `}
                        >
                          이미 있는 장소인지 이름으로 먼저 확인해요.
                        </span>
                      </div>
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
                          htmlFor="pn"
                          style={css`
                            font-size: 15px;
                            font-weight: 600;
                          `}
                        >
                          장소 이름
                        </label>
                      </div>
                      <input
                        id="pn"
                        autoComplete="off"
                        maxLength="200"
                        value={v.pn}
                        onChange={v.setPn}
                        placeholder="예: 청하공진시장"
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
                    {v.dup ? (
                      <div
                        role="status"
                        style={css`
                          padding: 13px 16px;
                          border-radius: 10px;
                          background: #f6f0dc;
                          color: #6a5410;
                          font-size: 15px;
                          line-height: 1.55;
                          display: flex;
                          flex-wrap: wrap;
                          align-items: center;
                          gap: 4px 12px;
                        `}
                      >
                        <b
                          style={css`
                            font-weight: 600;
                          `}
                        >
                          {v.dup}
                        </b>
                        <a
                          onClick={v.toEdit}
                          href="#/admin/places"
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
                          장소 자료에서 작품만 잇기
                          <Icon name="chevron-right" size={16} />
                        </a>
                      </div>
                    ) : null}
                    <div
                      style={css`
                        display: flex;
                        flex-direction: column;
                        gap: 9px;
                        min-width: 0;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        위치 공개
                      </span>
                      <div
                        role="group"
                        aria-label="위치 공개"
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                        `}
                      >
                        {list(v.lvs).map((o, i) => (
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
                          htmlFor="pa"
                          style={css`
                            font-size: 15px;
                            font-weight: 600;
                          `}
                        >
                          {v.paL}
                        </label>
                      </div>
                      <input
                        id="pa"
                        autoComplete="off"
                        maxLength="300"
                        value={v.pa}
                        onChange={v.setPa}
                        placeholder={v.paH}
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
                    {v.ex ? (
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 9px;
                          min-width: 0;
                        `}
                      >
                        <span
                          style={css`
                            font-size: 15px;
                            font-weight: 600;
                            color: #17191c;
                          `}
                        >
                          지도 핀
                        </span>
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
                              height: 280px;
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
                      </div>
                    ) : null}
                    {v.nx ? (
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
                            htmlFor="pm"
                            style={css`
                              font-size: 15px;
                              font-weight: 600;
                            `}
                          >
                            안내
                          </label>
                        </div>
                        <input
                          id="pm"
                          autoComplete="off"
                          maxLength="300"
                          value={v.pm}
                          onChange={v.setPm}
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
                    ) : null}
                    <div
                      style={css`
                        display: flex;
                        flex-direction: column;
                        gap: 9px;
                        min-width: 0;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        장소 유형
                      </span>
                      <div
                        role="group"
                        aria-label="장소 유형"
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                        `}
                      >
                        {list(v.types).map((o, i) => (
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
                        flex-direction: column;
                        gap: 9px;
                        min-width: 0;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        지금 상태
                      </span>
                      <div
                        role="group"
                        aria-label="지금 상태"
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                        `}
                      >
                        {list(v.sts).map((o, i) => (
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
                  </section>
                  <section
                    aria-label="장면"
                    style={css`
                      padding: 24px 26px;
                      border: 1px solid #e6e8eb;
                      border-radius: 14px;
                      display: flex;
                      flex-direction: column;
                      gap: 16px;
                    `}
                  >
                    <div
                      style={css`
                        display: flex;
                        gap: 12px;
                        align-items: flex-start;
                      `}
                    >
                      <span
                        aria-hidden="true"
                        style={css`
                          width: 28px;
                          height: 28px;
                          flex: none;
                          border-radius: 50%;
                          background: #17191c;
                          color: #fff;
                          display: grid;
                          place-items: center;
                          font-size: 14px;
                          font-weight: 700;
                        `}
                      >
                        3
                      </span>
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
                            font-size: 20px;
                            font-weight: 700;
                            color: #17191c;
                            margin: 0;
                          `}
                        >
                          장면
                        </h2>
                        <span
                          style={css`
                            font-size: 15px;
                            font-weight: 400;
                            color: #5f6670;
                            line-height: 1.5;
                          `}
                        >
                          작품 화면과 장소 화면에 함께 보여요.
                        </span>
                      </div>
                    </div>
                    <div
                      style={css`
                        display: flex;
                        flex-direction: column;
                        gap: 9px;
                        min-width: 0;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        촬영 구분
                      </span>
                      <div
                        role="group"
                        aria-label="촬영 구분"
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                        `}
                      >
                        {list(v.fts).map((o, i) => (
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
                        flex-direction: column;
                        gap: 7px;
                      `}
                    >
                      <div
                        style={css`
                          display: flex;
                          justify-content: space-between;
                        `}
                      >
                        <label
                          htmlFor="sd"
                          style={css`
                            font-size: 15px;
                            font-weight: 600;
                          `}
                        >
                          장면 설명
                        </label>
                        <span
                          style={css`
                            font-size: 14px;
                            color: #5f6670;
                          `}
                        >
                          {v.sdn}
                          {' / 500'}
                        </span>
                      </div>
                      <textarea
                        id="sd"
                        maxLength="500"
                        rows="3"
                        value={v.sd}
                        onChange={v.setSd}
                        placeholder="그 장면에서 무슨 일이 있었는지 우리 말로 짧게 적어요"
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
                          padding: 12px 14px;
                          line-height: 1.5;
                          resize: vertical;
                        `}
                      />
                    </div>
                    {v.tv ? (
                      <div
                        style={css`
                          max-width: 200px;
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
                              htmlFor="ep"
                              style={css`
                                font-size: 15px;
                                font-weight: 600;
                              `}
                            >
                              회차 (선택)
                            </label>
                          </div>
                          <input
                            id="ep"
                            autoComplete="off"
                            maxLength="3"
                            value={v.ep}
                            onChange={v.setEp}
                            placeholder="예: 4"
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
                    ) : null}
                  </section>
                  <section
                    aria-label="확인한 자료"
                    style={css`
                      padding: 24px 26px;
                      border: 1px solid #e6e8eb;
                      border-radius: 14px;
                      display: flex;
                      flex-direction: column;
                      gap: 16px;
                    `}
                  >
                    <div
                      style={css`
                        display: flex;
                        gap: 12px;
                        align-items: flex-start;
                      `}
                    >
                      <span
                        aria-hidden="true"
                        style={css`
                          width: 28px;
                          height: 28px;
                          flex: none;
                          border-radius: 50%;
                          background: #17191c;
                          color: #fff;
                          display: grid;
                          place-items: center;
                          font-size: 14px;
                          font-weight: 700;
                        `}
                      >
                        4
                      </span>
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
                            font-size: 20px;
                            font-weight: 700;
                            color: #17191c;
                            margin: 0;
                          `}
                        >
                          확인한 자료
                        </h2>
                        <span
                          style={css`
                            font-size: 15px;
                            font-weight: 400;
                            color: #5f6670;
                            line-height: 1.5;
                          `}
                        >
                          여기서 촬영했다는 근거를 하나 이상 넣어요.
                        </span>
                      </div>
                    </div>
                    {list(v.srcs).map((x, i) => (
                      <Fragment key={i}>
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            padding: 10px 0;
                            border-bottom: 1px solid #e6e8eb;
                          `}
                        >
                          <span
                            style={css`
                              flex: none;
                              padding: 4px 9px;
                              border-radius: 6px;
                              background: #f5f6f7;
                              font-size: 13px;
                              font-weight: 600;
                            `}
                          >
                            {x.k}
                          </span>
                          <span
                            style={css`
                              flex: 1;
                              min-width: 0;
                              font-size: 15px;
                              overflow-wrap: anywhere;
                            `}
                          >
                            {x.u}
                          </span>
                          <button
                            onClick={x.cut}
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
                            빼기
                          </button>
                        </div>
                      </Fragment>
                    ))}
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
                          htmlFor="su"
                          style={css`
                            font-size: 15px;
                            font-weight: 600;
                          `}
                        >
                          자료의 주소
                        </label>
                      </div>
                      <input
                        id="su"
                        autoComplete="off"
                        maxLength="500"
                        value={v.su}
                        onChange={v.setSu}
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
                        gap: 9px;
                        min-width: 0;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        자료 종류
                      </span>
                      <div
                        role="group"
                        aria-label="자료 종류"
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                        `}
                      >
                        {list(v.sks).map((o, i) => (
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
                    {v.errS ? (
                      <p
                        role="alert"
                        style={css`
                          margin: 0;
                          font-size: 15px;
                          font-weight: 600;
                          color: #b03a1c;
                        `}
                      >
                        {v.errS}
                      </p>
                    ) : null}
                    <div>
                      <button
                        onClick={v.addS}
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
                        자료 더하기
                      </button>
                    </div>
                    <p
                      style={css`
                        margin: 0;
                        font-size: 14px;
                        color: #5f6670;
                        line-height: 1.55;
                      `}
                    >
                      {'지자체나 방송사 같은 공식 자료가 2건 모이면 확인 아이콘이 저절로 붙어요. 지금 '}
                      {v.off}건이에요.
                    </p>
                  </section>
                </div>
                <aside
                  style={css`
                    flex: 1 1 290px;
                    min-width: 0;
                    max-width: 380px;
                    box-sizing: border-box;
                    position: sticky;
                    top: 20px;
                    padding: 22px 24px;
                    border: 1px solid #e6e8eb;
                    border-radius: 14px;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                  `}
                >
                  <h2
                    style={css`
                      font-size: 20px;
                      font-weight: 700;
                      color: #17191c;
                      margin: 0;
                    `}
                  >
                    올리기 전에 확인
                  </h2>
                  <ul
                    style={css`
                      list-style: none;
                      margin: 0;
                      padding: 0;
                    `}
                  >
                    {list(v.todo).map((x, i) => (
                      <Fragment key={i}>
                        <li
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 10px;
                            min-height: 34px;
                            font-size: 15px;
                            color: ${x.c};
                          `}
                        >
                          <i
                            style={css`
                              width: 10px;
                              height: 10px;
                              flex: none;
                              border-radius: 50%;
                              box-sizing: border-box;
                              border: 2px solid ${x.b};
                              background: ${x.f};
                            `}
                          />
                          {x.t}
                          <span
                            style={css`
                              margin-left: auto;
                              font-size: 14px;
                            `}
                          >
                            {x.s}
                          </span>
                        </li>
                      </Fragment>
                    ))}
                  </ul>
                  {v.rqOn ? (
                    <div
                      style={css`
                        padding-top: 16px;
                        border-top: 1px solid #e6e8eb;
                        display: flex;
                        flex-direction: column;
                        gap: 10px;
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
                          기다리는 요청
                        </h3>
                        <span
                          style={css`
                            font-size: 14px;
                            font-weight: 400;
                            color: #5f6670;
                            line-height: 1.5;
                          `}
                        >
                          올리면서 함께 끝낼 요청을 골라 주세요.
                        </span>
                      </div>
                      {list(v.rqs).map((q, i) => (
                        <Fragment key={i}>
                          <button
                            role="checkbox"
                            aria-checked={q.on}
                            onClick={q.flip}
                            style={css`
                              width: 100%;
                              padding: 10px 0;
                              min-height: 48px;
                              border: 0;
                              background: transparent;
                              color: #17191c;
                              text-align: left;
                              font-family: Pretendard, sans-serif;
                              display: flex;
                              gap: 12px;
                            `}
                          >
                            <span
                              style={css`
                                width: 24px;
                                height: 24px;
                                box-sizing: border-box;
                                flex: none;
                                border: 1.5px solid ${q.bd};
                                border-radius: 6px;
                                background: ${q.bg};
                                display: grid;
                                place-items: center;
                              `}
                            >
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#fff"
                                strokeWidth="3"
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
                                display: flex;
                                flex-direction: column;
                                gap: 2px;
                              `}
                            >
                              <span
                                style={css`
                                  font-size: 15px;
                                  font-weight: 600;
                                  line-height: 1.45;
                                `}
                              >
                                {q.t}
                              </span>
                              <span
                                style={css`
                                  font-size: 14px;
                                  color: #5f6670;
                                `}
                              >
                                {q.n}명이 기다려요
                              </span>
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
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
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                    `}
                  >
                    <button
                      onClick={v.go}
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
                      {v.goT}
                    </button>
                  </div>
                  <p
                    style={css`
                      margin: 0;
                      font-size: 14px;
                      color: #5f6670;
                      line-height: 1.55;
                    `}
                  >
                    올리면 작품 화면과 지도에 바로 보여요.
                  </p>
                </aside>
              </div>
            ) : null}
            {v.okOn ? (
              <div
                style={css`
                  padding: 56px 28px;
                  border: 1px solid #e6e8eb;
                  border-radius: 14px;
                  display: flex;
                  flex-direction: column;
                  align-items: center;
                  gap: 10px;
                  text-align: center;
                `}
              >
                <span
                  style={css`
                    width: 52px;
                    height: 52px;
                    border-radius: 50%;
                    background: #e6f3ec;
                    display: grid;
                    place-items: center;
                  `}
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1b7049"
                    strokeWidth="2.4"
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
                <h2
                  style={css`
                    margin: 0;
                    font-size: 24px;
                    letter-spacing: -0.02em;
                  `}
                >
                  {v.okT}
                </h2>
                <p
                  style={css`
                    margin: 0;
                    font-size: 16px;
                    color: #3c424a;
                    line-height: 1.6;
                  `}
                >
                  {v.okB}
                </p>
                <div
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 8px;
                    padding-top: 10px;
                  `}
                >
                  <a
                    onClick={v.toPlace}
                    href="#/place"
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
                    `}
                  >
                    장소 보기
                  </a>
                  <button
                    onClick={v.again}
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
                    하나 더 올리기
                  </button>
                  <a
                    href="#/admin/requests"
                    style={css`
                      min-height: 46px;
                      box-sizing: border-box;
                      padding: 0 22px;
                      border-radius: 10px;
                      background: #fff;
                      color: #17191c;
                      font-size: 15px;
                      font-weight: 600;
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      gap: 8px;
                      border: 1px solid #c4c8ce;
                    `}
                  >
                    찾기 요청으로
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        </main>
      </div>
    );
  }
}
