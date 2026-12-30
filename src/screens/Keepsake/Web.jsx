import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import * as img from '../../data/images.js';
import { FILM_HOLES, JOURNAL_CARD, JOURNAL_COVER, LOGO, LOGO_KEEPSAKE } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import KeepsakeLogic from './logic.js';

export default class KeepsakeWeb extends KeepsakeLogic {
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
        <SiteHeader nav={v.nav} active="trips" />
        <main
          style={css`
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            box-sizing: border-box;
            padding: 34px 32px 60px;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 36px 48px;
              align-items: flex-start;
            `}
          >
            <section
              style={css`
                flex: 1 1 290px;
                max-width: 330px;
                display: flex;
                flex-direction: column;
                gap: 22px;
              `}
            >
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 6px;
                `}
              >
                <a
                  href="#/trip"
                  style={css`
                    min-height: 40px;
                    align-self: flex-start;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 16px;
                  `}
                >
                  <Icon name="chevron-left" size={17} />
                  여행 일정
                </a>
                <h1
                  style={css`
                    margin: 0;
                    font-size: 34px;
                    font-weight: 700;
                    line-height: 1.3;
                    letter-spacing: -0.015em;
                  `}
                >
                  팜플렛과 엽서
                </h1>
                <p
                  style={css`
                    margin: 0;
                    font-size: 17px;
                    line-height: 1.6;
                    color: #51463d;
                  `}
                >
                  짜 둔 일정을 종이로 뽑아 가져가세요.
                </p>
              </div>
              <div
                role="group"
                aria-label="만들 것"
                style={css`
                  display: flex;
                  gap: 8px;
                `}
              >
                {list(v.ks).map((o, i) => (
                  <Fragment key={i}>
                    <button
                      aria-pressed={o.on}
                      onClick={o.pick}
                      style={css`
                        min-height: 46px;
                        padding: 0 24px;
                        border: 1px solid ${o.bd};
                        border-radius: 999px;
                        background: ${o.bg};
                        color: ${o.c};
                        font:
                          400 17px Pretendard,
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
                  gap: 8px;
                  min-width: 0;
                `}
              >
                <label
                  htmlFor="trw"
                  style={css`
                    font-size: 16px;
                  `}
                >
                  어느 여행으로 만들까요?
                </label>
                <select
                  id="trw"
                  value={v.tid}
                  onChange={v.setT}
                  style={css`
                    width: 100%;
                    box-sizing: border-box;
                    min-height: 48px;
                    padding: 11px 14px;
                    border: 1px solid #bfae9d;
                    border-radius: 14px;
                    background: rgba(255, 251, 245, 0.5);
                    color: #241f1a;
                    font:
                      400 17px/1.5 Pretendard,
                      sans-serif;
                  `}
                >
                  {list(v.trips).map((x, i) => (
                    <Fragment key={i}>
                      <option value={x.v}>{x.t}</option>
                    </Fragment>
                  ))}
                </select>
              </div>
              {v.isC ? (
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 18px;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 8px;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                      `}
                    >
                      앞면 사진
                    </span>
                    <div
                      role="group"
                      aria-label="앞면 사진"
                      style={css`
                        display: flex;
                        flex-wrap: wrap;
                        gap: 8px;
                      `}
                    >
                      {list(v.phs).map((x, i) => (
                        <Fragment key={i}>
                          <button
                            aria-label={x.t}
                            aria-pressed={x.on}
                            onClick={x.go}
                            style={css`
                              width: 60px;
                              height: 68px;
                              padding: 3px;
                              border: 2px solid ${x.bd};
                              border-radius: 12px;
                              background: transparent;
                            `}
                          >
                            <img
                              src={x.img}
                              alt=""
                              style={css`
                                display: block;
                                width: 100%;
                                height: 100%;
                                object-fit: cover;
                                border-radius: 8px;
                              `}
                            />
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 8px;
                      min-width: 0;
                    `}
                  >
                    <label
                      htmlFor="paw"
                      style={css`
                        font-size: 16px;
                      `}
                    >
                      앞면 문구
                    </label>
                    <textarea
                      id="paw"
                      rows="2"
                      maxLength="32"
                      value={v.pc?.a}
                      onChange={v.setA}
                      style={css`
                        width: 100%;
                        box-sizing: border-box;
                        min-height: 48px;
                        padding: 11px 14px;
                        border: 1px solid #bfae9d;
                        border-radius: 14px;
                        background: rgba(255, 251, 245, 0.5);
                        color: #241f1a;
                        font:
                          400 17px/1.5 Pretendard,
                          sans-serif;
                        resize: none;
                      `}
                    />
                  </div>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 8px;
                      min-width: 0;
                    `}
                  >
                    <label
                      htmlFor="pow"
                      style={css`
                        font-size: 16px;
                      `}
                    >
                      받는 사람 (비워 두면 손으로 쓸 수 있어요)
                    </label>
                    <input
                      id="pow"
                      type="text"
                      maxLength="12"
                      value={v.pc?.to}
                      onChange={v.setTo}
                      style={css`
                        width: 100%;
                        box-sizing: border-box;
                        min-height: 48px;
                        padding: 11px 14px;
                        border: 1px solid #bfae9d;
                        border-radius: 14px;
                        background: rgba(255, 251, 245, 0.5);
                        color: #241f1a;
                        font:
                          400 17px/1.5 Pretendard,
                          sans-serif;
                      `}
                    />
                  </div>
                </div>
              ) : null}
              {v.isP ? (
                <p
                  style={css`
                    margin: 0;
                    font-size: 16px;
                    line-height: 1.7;
                    color: #51463d;
                    text-wrap: pretty;
                  `}
                >
                  여행을 고르면 안쪽 면의 추천 장소, 이동 순서, 지도가 그 일정으로 채워져요.
                </p>
              ) : null}
              <p
                style={css`
                  margin: 0;
                  padding: 14px 16px;
                  border-radius: 18px;
                  background: rgba(190, 170, 150, 0.2);
                  font-size: 15.5px;
                  line-height: 1.65;
                  color: #4a3e35;
                  text-wrap: pretty;
                `}
              >
                {v.tip}
              </p>
              <button
                onClick={v.print}
                style={css`
                  min-height: 52px;
                  padding: 0 24px;
                  border: 0;
                  border-radius: 999px;
                  background: #241f1a;
                  color: #fbf6ef;
                  font:
                    400 17px Pretendard,
                    sans-serif;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  gap: 9px;
                `}
              >
                <Icon name="printer" size={19} stroke={1.6} />
                인쇄하기
              </button>
              {v.msg ? (
                <div
                  role="status"
                  style={css`
                    padding: 13px 16px;
                    border-radius: 18px;
                    background: #dfe5d6;
                    color: #3d6146;
                    font-size: 16px;
                    line-height: 1.45;
                  `}
                >
                  {v.msg}
                </div>
              ) : null}
            </section>
            <section
              aria-label="미리 보기"
              style={css`
                flex: 999 1 640px;
                min-width: 0;
                min-height: 640px;
                box-sizing: border-box;
                padding: 32px 20px 26px;
                border-radius: 18px;
                background: #e6d8c9;
              `}
            >
              {v.isP ? (
                <div
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 26px;
                  `}
                >
                  <figure
                    style={css`
                      margin: 0;
                      display: flex;
                      flex-direction: column;
                      gap: 10px;
                      align-items: center;
                    `}
                  >
                    <div
                      style={css`
                        position: relative;
                        width: 696.3px;
                        height: 492.3px;
                        flex: none;
                        overflow: hidden;
                        box-shadow:
                          0 0 0 1px rgba(139, 120, 104, 0.22),
                          0 5px 18px rgba(60, 42, 28, 0.16);
                      `}
                    >
                      <div
                        style={css`
                          width: 1123px;
                          height: 794px;
                          transform: scale(0.62);
                          transform-origin: 0 0;
                        `}
                      >
                        <div
                          style={css`
                            position: relative;
                            width: 1123px;
                            height: 794px;
                            overflow: hidden;
                            background: #f7ede3;
                            color: #3f3530;
                            font-family: Pretendard, sans-serif;
                          `}
                        >
                          <section
                            style={css`
                              position: absolute;
                              left: 0px;
                              top: 0;
                              width: 367px;
                              height: 794px;
                              overflow: hidden;
                            `}
                          >
                            <svg
                              width="367"
                              height="794"
                              viewBox="0 0 367 794"
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                left: 0;
                                top: 0;
                                display: block;
                              `}
                            >
                              <path
                                d="M367 420C330 440 318 480 280 500C262 548 214 560 196 610C160 640 140 700 90 720L60 794H367Z"
                                fill="#efe3d8"
                              />
                              <path
                                transform="translate(-24 706) scale(0.95)"
                                d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
                                fill="#e9dcd0"
                              />
                            </svg>
                            <div
                              style={css`
                                position: absolute;
                                left: 33px;
                                top: 44px;
                                width: 250px;
                              `}
                            >
                              <h2
                                style={css`
                                  margin: 0;
                                  padding-bottom: 9px;
                                  border-bottom: 1px solid #c6b5a5;
                                  display: flex;
                                  align-items: center;
                                  gap: 12px;
                                  font:
                                    700 22px/1.25 Pretendard,
                                    sans-serif;
                                  letter-spacing: 0.01em;
                                  color: #3f3530;
                                `}
                              >
                                MEMO
                                <svg
                                  width="15"
                                  height="15"
                                  viewBox="0 0 24 24"
                                  aria-hidden="true"
                                  style={css`
                                    flex: none;
                                    display: block;
                                  `}
                                >
                                  <path
                                    d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                                    fill="#4a3e35"
                                  />
                                </svg>
                              </h2>
                              <p
                                style={css`
                                  margin: 9px 0 0;
                                  font:
                                    400 15px/1.45 Pretendard,
                                    sans-serif;
                                  color: #5a4e46;
                                `}
                              >
                                여행 중, 꼭 기억해요.
                              </p>
                            </div>
                            <svg
                              width="25"
                              height="25"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={css`
                                flex: none;
                                display: block;
                                position: absolute;
                                left: 309px;
                                top: 38px;
                              `}
                            >
                              <path
                                d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                                fill="#4a3e35"
                              />
                            </svg>
                            <div
                              style={css`
                                position: absolute;
                                left: 33px;
                                top: 136px;
                                z-index: 1;
                                width: 301px;
                                height: 306px;
                                box-sizing: border-box;
                                border: 1px solid #d5c6b8;
                                border-radius: 18px;
                                background: #fbf4ec;
                                box-shadow: 0 1px 4px rgba(90, 70, 55, 0.18);
                              `}
                            >
                              <i
                                aria-hidden="true"
                                style={css`
                                  position: absolute;
                                  left: 18px;
                                  top: 44px;
                                  right: 18px;
                                  height: 1px;
                                  background: #d9ccbf;
                                `}
                              />
                              <i
                                aria-hidden="true"
                                style={css`
                                  position: absolute;
                                  left: 18px;
                                  top: 87px;
                                  right: 18px;
                                  height: 1px;
                                  background: #d9ccbf;
                                `}
                              />
                              <i
                                aria-hidden="true"
                                style={css`
                                  position: absolute;
                                  left: 18px;
                                  top: 130px;
                                  right: 18px;
                                  height: 1px;
                                  background: #d9ccbf;
                                `}
                              />
                              <i
                                aria-hidden="true"
                                style={css`
                                  position: absolute;
                                  left: 18px;
                                  top: 173px;
                                  right: 18px;
                                  height: 1px;
                                  background: #d9ccbf;
                                `}
                              />
                              <i
                                aria-hidden="true"
                                style={css`
                                  position: absolute;
                                  left: 18px;
                                  top: 216px;
                                  right: 18px;
                                  height: 1px;
                                  background: #d9ccbf;
                                `}
                              />
                              <i
                                aria-hidden="true"
                                style={css`
                                  position: absolute;
                                  left: 18px;
                                  top: 259px;
                                  right: 18px;
                                  height: 1px;
                                  background: #d9ccbf;
                                `}
                              />
                            </div>
                            <img
                              src={img.leafPale}
                              alt=""
                              style={css`
                                position: absolute;
                                left: 0px;
                                top: 268px;
                                width: 84px;
                                display: block;
                              `}
                            />
                            <div
                              style={css`
                                position: absolute;
                                left: 33px;
                                top: 472px;
                                width: 301px;
                              `}
                            >
                              <h2
                                style={css`
                                  margin: 0;
                                  padding-bottom: 10px;
                                  border-bottom: 1px solid #a3948a;
                                  display: flex;
                                  align-items: center;
                                  gap: 10px;
                                  font:
                                    600 19px/1.3 Pretendard,
                                    sans-serif;
                                `}
                              >
                                여행 비상 연락처
                                <svg
                                  width="18"
                                  height="18"
                                  viewBox="0 0 24 24"
                                  aria-hidden="true"
                                  style={css`
                                    flex: none;
                                    display: block;
                                  `}
                                >
                                  <path
                                    d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                                    fill="#4a3e35"
                                  />
                                </svg>
                              </h2>
                              <div
                                style={css`
                                  padding: 0 2px 0 12px;
                                `}
                              >
                                <div
                                  style={css`
                                    display: flex;
                                    align-items: flex-end;
                                    gap: 14px;
                                    height: 36px;
                                  `}
                                >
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
                                      d="M6.600 2.500 9.700 2 11.600 7 9.300 9.100C10.400 11.700 12.300 13.600 14.900 14.700L17 12.400 22 14.300 21.500 17.400C21.200 19.900 19.300 21.500 17 21.200 9.300 20.200 3.800 14.700 2.800 7 2.500 4.700 4.100 2.800 6.600 2.500Z"
                                      fill="#3f3530"
                                      fillRule="evenodd"
                                    />
                                  </svg>
                                  <span
                                    style={css`
                                      width: 84px;
                                      font-size: 15px;
                                      line-height: 20px;
                                    `}
                                  >
                                    긴급 연락처
                                  </span>
                                  <i
                                    aria-hidden="true"
                                    style={css`
                                      flex: 1;
                                      height: 1px;
                                      background: #a3948a;
                                    `}
                                  />
                                </div>
                                <div
                                  style={css`
                                    display: flex;
                                    align-items: flex-end;
                                    gap: 14px;
                                    height: 36px;
                                  `}
                                >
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
                                      d="M8.500 2.500h7v6h6v7h-6v6h-7v-6h-6v-7h6z"
                                      fill="#3f3530"
                                      fillRule="evenodd"
                                    />
                                  </svg>
                                  <span
                                    style={css`
                                      width: 84px;
                                      font-size: 15px;
                                      line-height: 20px;
                                    `}
                                  >
                                    병원
                                  </span>
                                  <i
                                    aria-hidden="true"
                                    style={css`
                                      flex: 1;
                                      height: 1px;
                                      background: #a3948a;
                                    `}
                                  />
                                </div>
                                <div
                                  style={css`
                                    display: flex;
                                    align-items: flex-end;
                                    gap: 14px;
                                    height: 36px;
                                  `}
                                >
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
                                      d="M12 1.800 20.500 4.800V11.500C20.500 16.800 16.900 20.600 12 22.400 7.100 20.600 3.500 16.800 3.500 11.500V4.800ZM12 8.200A2.200 2.200 0 0 0 10.900 12.300L10.300 15.800H13.700L13.100 12.300A2.200 2.200 0 0 0 12 8.200Z"
                                      fill="#3f3530"
                                      fillRule="evenodd"
                                    />
                                  </svg>
                                  <span
                                    style={css`
                                      width: 84px;
                                      font-size: 15px;
                                      line-height: 20px;
                                    `}
                                  >
                                    경찰서
                                  </span>
                                  <i
                                    aria-hidden="true"
                                    style={css`
                                      flex: 1;
                                      height: 1px;
                                      background: #a3948a;
                                    `}
                                  />
                                </div>
                                <div
                                  style={css`
                                    display: flex;
                                    align-items: flex-end;
                                    gap: 14px;
                                    height: 36px;
                                  `}
                                >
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
                                      d="M21.600 2.400C20.600 1.400 18.900 1.700 17.700 2.900L14.300 6.300 4.900 3.900 3.100 5.700 10.900 9.700 7.300 13.300 4 12.800 2.600 14.200 6.700 17.300 9.800 21.400 11.200 20 10.700 16.700 14.300 13.100 18.300 20.900 20.100 19.100 17.700 9.700 21.100 6.300C22.300 5.100 22.600 3.400 21.600 2.400Z"
                                      fill="#3f3530"
                                      fillRule="evenodd"
                                    />
                                  </svg>
                                  <span
                                    style={css`
                                      width: 84px;
                                      font-size: 15px;
                                      line-height: 20px;
                                    `}
                                  >
                                    여행자 보험
                                  </span>
                                  <i
                                    aria-hidden="true"
                                    style={css`
                                      flex: 1;
                                      height: 1px;
                                      background: #a3948a;
                                    `}
                                  />
                                </div>
                              </div>
                            </div>
                            <div
                              style={css`
                                position: absolute;
                                left: 66px;
                                top: 694px;
                                transform: rotate(-6deg);
                                transform-origin: 0 50%;
                                font:
                                  400 21px/1.5 Pretendard,
                                  sans-serif;
                                white-space: nowrap;
                                color: #3f3530;
                              `}
                            >
                              안전하고 즐거운 여행 되세요!
                            </div>
                            <svg
                              width="180"
                              height="24"
                              viewBox="0 0 180 24"
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                left: 98px;
                                top: 722px;
                                display: block;
                              `}
                            >
                              <path
                                d="M2 22C50 6 110 2 178 4C112 5 52 9 2 22Z"
                                fill="#3f3530"
                                stroke="#3f3530"
                                strokeWidth="1"
                              />
                            </svg>
                            <svg
                              width="54"
                              height="60"
                              viewBox="0 0 54 60"
                              role="img"
                              aria-label="꽃 우표"
                              style={css`
                                position: absolute;
                                left: 290px;
                                top: 706px;
                                display: block;
                              `}
                            >
                              <rect x="1" y="1" width="52" height="58" fill="#fdf7ef" />
                              <g fill="#ebdfd3">
                                <circle cx="4.0" cy="1" r="2" />
                                <circle cx="4.0" cy="59" r="2" />
                                <circle cx="9.75" cy="1" r="2" />
                                <circle cx="9.75" cy="59" r="2" />
                                <circle cx="15.5" cy="1" r="2" />
                                <circle cx="15.5" cy="59" r="2" />
                                <circle cx="21.25" cy="1" r="2" />
                                <circle cx="21.25" cy="59" r="2" />
                                <circle cx="27.0" cy="1" r="2" />
                                <circle cx="27.0" cy="59" r="2" />
                                <circle cx="32.75" cy="1" r="2" />
                                <circle cx="32.75" cy="59" r="2" />
                                <circle cx="38.5" cy="1" r="2" />
                                <circle cx="38.5" cy="59" r="2" />
                                <circle cx="44.25" cy="1" r="2" />
                                <circle cx="44.25" cy="59" r="2" />
                                <circle cx="50.0" cy="1" r="2" />
                                <circle cx="50.0" cy="59" r="2" />
                                <circle cx="1" cy="5.0" r="2" />
                                <circle cx="53" cy="5.0" r="2" />
                                <circle cx="1" cy="11.25" r="2" />
                                <circle cx="53" cy="11.25" r="2" />
                                <circle cx="1" cy="17.5" r="2" />
                                <circle cx="53" cy="17.5" r="2" />
                                <circle cx="1" cy="23.75" r="2" />
                                <circle cx="53" cy="23.75" r="2" />
                                <circle cx="1" cy="30.0" r="2" />
                                <circle cx="53" cy="30.0" r="2" />
                                <circle cx="1" cy="36.25" r="2" />
                                <circle cx="53" cy="36.25" r="2" />
                                <circle cx="1" cy="42.5" r="2" />
                                <circle cx="53" cy="42.5" r="2" />
                                <circle cx="1" cy="48.75" r="2" />
                                <circle cx="53" cy="48.75" r="2" />
                                <circle cx="1" cy="55.0" r="2" />
                                <circle cx="53" cy="55.0" r="2" />
                              </g>
                              <rect x="8" y="8" width="38" height="44" rx="3" fill="#cfc1b4" />
                              <path
                                d="M27 30C20 31 15 27 16.500 22.500C17.500 19.500 20 18.800 21.500 19.300C21 15.500 24 13.500 27 13.500S33 15.500 32.500 19.300C34 18.800 36.500 19.500 37.500 22.500C39 27 34 31 27 30ZM27 19.500 23.700 23 27 26.500 30.300 23Z"
                                fill="#5d4f46"
                                fillRule="evenodd"
                              />
                              <path
                                d="M27 29V46M15.500 33.500C15.500 40 20 43 27 46C34 43 38.500 40 38.500 33.500"
                                fill="none"
                                stroke="#5d4f46"
                                strokeWidth="2.600"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </section>
                          <section
                            style={css`
                              position: absolute;
                              left: 367px;
                              top: 0;
                              width: 378px;
                              height: 794px;
                              overflow: hidden;
                            `}
                          >
                            <svg
                              width="378"
                              height="794"
                              viewBox="0 0 378 794"
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                left: 0;
                                top: 0;
                                display: block;
                              `}
                            >
                              <path d="M0 0H146C134 60 132 120 88 158C60 184 16 190 0 230Z" fill="#f0e4d9" />
                              <path
                                transform="translate(296 494) scale(0.8)"
                                d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
                                fill="#e9dcd0"
                              />
                            </svg>
                            <img
                              src={img.citySketch}
                              alt=""
                              style={css`
                                position: absolute;
                                left: -52px;
                                top: 543px;
                                width: 466px;
                                height: 251px;
                                display: block;
                              `}
                            />
                            <svg
                              width="218"
                              height="53.7"
                              viewBox="6 -2 650 160"
                              role="img"
                              aria-label="RE:THERE"
                              style={css`
                                display: block;
                                position: absolute;
                                left: 80px;
                                top: 244px;
                              `}
                            >
                              <path d={LOGO_KEEPSAKE} fill="#3f3530" />
                              <path d="M160 104C262 44 374 -4 592 23.500C374 -.500 266 48 160 104Z" fill="#a8968a" />
                            </svg>
                            <i
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                left: 82px;
                                top: 336px;
                                width: 214px;
                                height: 1px;
                                background: #a3948a;
                              `}
                            />
                            <p
                              style={css`
                                position: absolute;
                                left: 0px;
                                top: 366px;
                                width: 378px;
                                margin: 0;
                                text-align: center;
                                font:
                                  400 18px/1.85 Pretendard,
                                  sans-serif;
                                color: #3f3530;
                              `}
                            >
                              다시, 여기.
                              <br />
                              그리고, 너와 함께.
                            </p>
                          </section>
                          <section
                            style={css`
                              position: absolute;
                              left: 745px;
                              top: 0;
                              width: 378px;
                              height: 794px;
                              overflow: hidden;
                            `}
                          >
                            <svg
                              width="378"
                              height="794"
                              viewBox="0 0 378 794"
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                left: 0;
                                top: 0;
                                display: block;
                              `}
                            >
                              <path
                                d="M378 0V190C330 210 300 190 262 214C236 232 232 262 190 268C170 180 210 150 250 120C286 92 340 70 352 0Z"
                                fill="#f2e7dc"
                              />
                              <path d="M0 590C60 560 90 600 140 640C200 690 290 700 378 760V794H0Z" fill="#ecdfd3" />
                              <path
                                transform="translate(20 552) scale(0.85)"
                                d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
                                fill="#e9dcd0"
                              />
                              <path
                                transform="translate(-60 590) scale(1)"
                                d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
                                fill="#ecdfd3"
                              />
                              <g transform="translate(-10 112) rotate(-18) translate(0 -132)">
                                <path fillRule="evenodd" d={FILM_HOLES} fill="#95877c" />
                              </g>
                              <g transform="translate(118 812) rotate(-18) translate(0 0)">
                                <path fillRule="evenodd" d={FILM_HOLES} fill="#95877c" />
                              </g>
                            </svg>
                            <svg
                              width="284"
                              height="69.9"
                              viewBox="6 -2 650 160"
                              role="img"
                              aria-label="RE:THERE"
                              style={css`
                                display: block;
                                position: absolute;
                                left: 47px;
                                top: 122px;
                              `}
                            >
                              <path d={LOGO_KEEPSAKE} fill="#3f3530" />
                              <path d="M160 104C262 44 374 -4 592 23.500C374 -.500 266 48 160 104Z" fill="#a8968a" />
                            </svg>
                            <div
                              lang="en"
                              style={css`
                                position: absolute;
                                left: 0px;
                                top: 204px;
                                width: 378px;
                                text-align: center;
                                font:
                                  700 13.5px/1.4 Pretendard,
                                  sans-serif;
                                letter-spacing: 0.2em;
                                text-indent: 0.2em;
                                white-space: nowrap;
                              `}
                            >
                              TRAVEL · FILM · MEMORY
                            </div>
                            <svg
                              width="258"
                              height="103"
                              viewBox="0 0 416 166"
                              role="img"
                              aria-label="Travel Journal"
                              style={css`
                                position: absolute;
                                left: 36px;
                                top: 244px;
                                display: block;
                              `}
                            >
                              <path d={JOURNAL_COVER} fill="#3f3530" fillRule="evenodd" />
                            </svg>
                            <p
                              style={css`
                                position: absolute;
                                left: 38px;
                                top: 384px;
                                margin: 0;
                                font:
                                  400 18px/1.6 Pretendard,
                                  sans-serif;
                              `}
                            >
                              그때, 그 장소를
                              <br />
                              다시 한 번.
                            </p>
                            <svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={css`
                                flex: none;
                                display: block;
                                position: absolute;
                                left: 104px;
                                top: 672px;
                              `}
                            >
                              <path
                                d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                                fill="#4a3e35"
                              />
                            </svg>
                            <div
                              style={css`
                                position: absolute;
                                left: 142px;
                                top: 428px;
                                width: 196px;
                                height: 262px;
                                box-sizing: border-box;
                                padding: 11px 11px 38px;
                                background: #fdf9f3;
                                box-shadow:
                                  0 0 0 1px rgba(120, 100, 85, 0.18),
                                  0 4px 12px rgba(60, 42, 28, 0.24);
                                transform: rotate(12deg);
                              `}
                            >
                              <img
                                src={img.towerDusk}
                                alt="해 질 녘 남산타워"
                                style={css`
                                  display: block;
                                  width: 100%;
                                  height: 100%;
                                  object-fit: cover;
                                  object-position: 62% 50%;
                                `}
                              />
                            </div>
                          </section>
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 367px;
                              top: 0;
                              bottom: 0;
                              width: 0;
                              border-left: 1px dashed #a08f82;
                            `}
                          />
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 745px;
                              top: 0;
                              bottom: 0;
                              width: 0;
                              border-left: 1px dashed #a08f82;
                            `}
                          />
                        </div>
                      </div>
                    </div>
                    <figcaption
                      style={css`
                        font-size: 15px;
                        color: #51463d;
                      `}
                    >
                      앞면
                    </figcaption>
                  </figure>
                  <figure
                    style={css`
                      margin: 0;
                      display: flex;
                      flex-direction: column;
                      gap: 10px;
                      align-items: center;
                    `}
                  >
                    <div
                      style={css`
                        position: relative;
                        width: 696.3px;
                        height: 492.3px;
                        flex: none;
                        overflow: hidden;
                        box-shadow:
                          0 0 0 1px rgba(139, 120, 104, 0.22),
                          0 5px 18px rgba(60, 42, 28, 0.16);
                      `}
                    >
                      <div
                        style={css`
                          width: 1123px;
                          height: 794px;
                          transform: scale(0.62);
                          transform-origin: 0 0;
                        `}
                      >
                        <div
                          style={css`
                            position: relative;
                            width: 1123px;
                            height: 794px;
                            overflow: hidden;
                            background: #f7ede3;
                            color: #3f3530;
                            font-family: Pretendard, sans-serif;
                          `}
                        >
                          <section
                            style={css`
                              position: absolute;
                              left: 0px;
                              top: 0;
                              width: 378px;
                              height: 794px;
                              overflow: hidden;
                            `}
                          >
                            <svg
                              width="378"
                              height="794"
                              viewBox="0 0 378 794"
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                left: 0;
                                top: 0;
                                display: block;
                              `}
                            >
                              <path d="M0 700C70 660 130 690 190 712C250 734 310 700 378 730V794H0Z" fill="#eee2d7" />
                              <path
                                transform="translate(262 664) scale(0.95)"
                                d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
                                fill="#ebded2"
                              />
                              <path d="M260 794C300 740 340 760 378 742V794Z" fill="#e9dcd0" />
                            </svg>
                            <div
                              style={css`
                                position: absolute;
                                left: 33px;
                                top: 44px;
                                width: 268px;
                              `}
                            >
                              <h2
                                style={css`
                                  margin: 0;
                                  padding-bottom: 9px;
                                  border-bottom: 1px solid #c6b5a5;
                                  display: flex;
                                  align-items: center;
                                  gap: 12px;
                                  font:
                                    700 22px/1.25 Pretendard,
                                    sans-serif;
                                  letter-spacing: 0.01em;
                                  color: #3f3530;
                                `}
                              >
                                <span
                                  style={css`
                                    display: flex;
                                    align-items: center;
                                    gap: 8px;
                                  `}
                                >
                                  <svg
                                    width="119.1"
                                    height="17"
                                    viewBox="8.4 69.0 636.6 90.9"
                                    role="img"
                                    aria-label="RE:THERE"
                                    style={css`
                                      flex: none;
                                      display: block;
                                    `}
                                  >
                                    <path d={LOGO} fill="#3f3530" />
                                  </svg>
                                  PICK
                                </span>
                                <svg
                                  width="15"
                                  height="15"
                                  viewBox="0 0 24 24"
                                  aria-hidden="true"
                                  style={css`
                                    flex: none;
                                    display: block;
                                  `}
                                >
                                  <path
                                    d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                                    fill="#4a3e35"
                                  />
                                </svg>
                              </h2>
                              <p
                                style={css`
                                  margin: 9px 0 0;
                                  font:
                                    400 15px/1.45 Pretendard,
                                    sans-serif;
                                  color: #5a4e46;
                                `}
                              >
                                지금, 이 순간을 더 특별하게.
                              </p>
                            </div>
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={css`
                                flex: none;
                                display: block;
                                position: absolute;
                                left: 334px;
                                top: 58px;
                              `}
                            >
                              <path
                                d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                                fill="#4a3e35"
                              />
                            </svg>
                            <img
                              src={img.leafLeft}
                              alt=""
                              style={css`
                                position: absolute;
                                left: 0px;
                                top: 560px;
                                width: 158px;
                                display: block;
                              `}
                            />
                            <div
                              style={css`
                                position: absolute;
                                left: 33px;
                                top: 142px;
                                width: 330px;
                                display: flex;
                                flex-direction: column;
                                gap: 42px;
                              `}
                            >
                              {list(v.pf?.pick).map((x, i) => (
                                <Fragment key={i}>
                                  <div
                                    style={css`
                                      display: flex;
                                      align-items: center;
                                      gap: 18px;
                                      height: 128px;
                                    `}
                                  >
                                    <span
                                      style={css`
                                        position: relative;
                                        width: 146px;
                                        height: 124px;
                                        flex: none;
                                        box-sizing: border-box;
                                        border: 4px solid #fdf8f1;
                                        border-radius: 20px;
                                        overflow: hidden;
                                        background: #ddcfc1;
                                        box-shadow:
                                          0 0 0 1px rgba(150, 128, 110, 0.3),
                                          0 2px 6px rgba(60, 42, 28, 0.18);
                                        display: grid;
                                        place-items: center;
                                      `}
                                    >
                                      <svg
                                        width="28"
                                        height="28"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                        style={css`
                                          flex: none;
                                          display: block;
                                        `}
                                      >
                                        <path
                                          d="M12 23C9.500 18.500 4 14.500 4 9A8 8 0 0 1 20 9C20 14.500 14.500 18.500 12 23ZM12 5.800A3.200 3.200 0 1 0 12 12.200 3.200 3.200 0 0 0 12 5.800Z"
                                          fill="#3f3530"
                                          fillRule="evenodd"
                                        />
                                        <circle cx="12" cy="9" r="3.400" fill="#fbf4ec" />
                                      </svg>
                                      {x.img ? (
                                        <img
                                          src={x.img}
                                          alt=""
                                          style={css`
                                            position: absolute;
                                            inset: -3%;
                                            width: 106%;
                                            height: 106%;
                                            object-fit: cover;
                                          `}
                                        />
                                      ) : null}
                                    </span>
                                    <span
                                      style={css`
                                        flex: 1;
                                        min-width: 0;
                                        display: flex;
                                        flex-direction: column;
                                        gap: 7px;
                                      `}
                                    >
                                      <b
                                        style={css`
                                          font:
                                            600 17.5px/1.35 Pretendard,
                                            sans-serif;
                                          word-break: keep-all;
                                        `}
                                      >
                                        {x.t}
                                      </b>
                                      <span
                                        style={css`
                                          font-size: 13.5px;
                                          line-height: 1.6;
                                          color: #5a4e46;
                                          white-space: pre-line;
                                          word-break: keep-all;
                                          display: -webkit-box;
                                          -webkit-line-clamp: 3;
                                          -webkit-box-orient: vertical;
                                          overflow: hidden;
                                        `}
                                      >
                                        {x.s}
                                      </span>
                                    </span>
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                          </section>
                          <section
                            style={css`
                              position: absolute;
                              left: 378px;
                              top: 0;
                              width: 378px;
                              height: 794px;
                              overflow: hidden;
                            `}
                          >
                            <svg
                              width="378"
                              height="794"
                              viewBox="0 0 378 794"
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                left: 0;
                                top: 0;
                                display: block;
                              `}
                            >
                              <path
                                transform="translate(296 268) scale(0.8)"
                                d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
                                fill="#e9dcd0"
                              />
                              <path
                                transform="translate(300 392) scale(0.9)"
                                d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
                                fill="#e9dcd0"
                              />
                              <path
                                transform="translate(270 520) scale(1)"
                                d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
                                fill="#e9dcd0"
                              />
                              <path d="M378 0V210C340 200 340 150 300 130C270 110 250 60 262 0Z" fill="#f1e6db" />
                              <g transform="translate(112 812) rotate(-18) translate(0 0)">
                                <path fillRule="evenodd" d={FILM_HOLES} fill="#95877c" />
                              </g>
                            </svg>
                            <div
                              style={css`
                                position: absolute;
                                left: 33px;
                                top: 44px;
                                width: 290px;
                              `}
                            >
                              <h2
                                style={css`
                                  margin: 0;
                                  padding-bottom: 9px;
                                  border-bottom: 1px solid #c6b5a5;
                                  display: flex;
                                  align-items: center;
                                  gap: 12px;
                                  font:
                                    700 22px/1.25 Pretendard,
                                    sans-serif;
                                  letter-spacing: 0.01em;
                                  color: #3f3530;
                                `}
                              >
                                TRIP ROUTE
                                <svg
                                  width="15"
                                  height="15"
                                  viewBox="0 0 24 24"
                                  aria-hidden="true"
                                  style={css`
                                    flex: none;
                                    display: block;
                                  `}
                                >
                                  <path
                                    d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                                    fill="#4a3e35"
                                  />
                                </svg>
                              </h2>
                              <p
                                style={css`
                                  margin: 9px 0 0;
                                  font:
                                    400 15px/1.45 Pretendard,
                                    sans-serif;
                                  color: #5a4e46;
                                `}
                              >
                                작품 속 그 장면을, 직접 걸어보세요.
                              </p>
                            </div>
                            <div
                              style={css`
                                position: absolute;
                                left: 74px;
                                top: 138px;
                                width: 290px;
                              `}
                            >
                              {list(v.pf?.route).map((x, i) => (
                                <Fragment key={i}>
                                  <div
                                    style={css`
                                      position: relative;
                                      height: 71px;
                                      display: flex;
                                      align-items: center;
                                      gap: 28px;
                                    `}
                                  >
                                    <i
                                      aria-hidden="true"
                                      style={css`
                                        position: absolute;
                                        left: 14px;
                                        top: ${x.a};
                                        bottom: ${x.b};
                                        width: 2px;
                                        background: #3f3530;
                                      `}
                                    />
                                    <span
                                      style={css`
                                        position: relative;
                                        width: 30px;
                                        height: 30px;
                                        flex: none;
                                        border-radius: 50%;
                                        background: #4f433c;
                                        color: #fbf4ec;
                                        display: grid;
                                        place-items: center;
                                        font:
                                          600 13px/1 Pretendard,
                                          sans-serif;
                                      `}
                                    >
                                      {x.n}
                                    </span>
                                    <span
                                      style={css`
                                        min-width: 0;
                                        display: flex;
                                        flex-direction: column;
                                      `}
                                    >
                                      <b
                                        style={css`
                                          font:
                                            600 16.5px/1.35 Pretendard,
                                            sans-serif;
                                          white-space: pre-line;
                                          word-break: keep-all;
                                        `}
                                      >
                                        {x.t}
                                      </b>
                                      {x.x ? (
                                        <span
                                          style={css`
                                            font-size: 14px;
                                            line-height: 1.45;
                                            color: #5a4e46;
                                            white-space: nowrap;
                                            overflow: hidden;
                                            text-overflow: ellipsis;
                                            max-width: 226px;
                                          `}
                                        >
                                          {x.x}
                                        </span>
                                      ) : null}
                                    </span>
                                  </div>
                                </Fragment>
                              ))}
                            </div>
                          </section>
                          <section
                            style={css`
                              position: absolute;
                              left: 756px;
                              top: 0;
                              width: 367px;
                              height: 794px;
                              overflow: hidden;
                            `}
                          >
                            <svg
                              width="367"
                              height="794"
                              viewBox="0 0 367 794"
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                left: 0;
                                top: 0;
                                display: block;
                              `}
                            >
                              <path d="M200 0H367V110C300 90 280 110 240 80C214 60 220 30 200 0Z" fill="#f0e4d9" />
                              <path d="M0 134C50 118 90 112 130 120C190 132 240 104 367 92V794H0Z" fill="#e8dccf" />
                              <g stroke="#f4e9dd" fill="none">
                                <path d="M-7.4 347.3L374.4 645.8" strokeWidth="6" />
                                <path d="M100.1 116.7L374.4 331.1" strokeWidth="6" />
                                <path d="M100.1 347.3L374.4 559.0" strokeWidth="4" />
                                <path d="M207.6 116.7L374.4 246.9" strokeWidth="3" />
                                <path d="M122.3 255.1L374.4 450.5" strokeWidth="2.5" />
                                <path d="M-7.4 542.7L259.5 803.2" strokeWidth="4" />
                                <path d="M111.2 488.4L374.4 700.1" strokeWidth="2.5" />
                                <path d="M-7.4 659.4L155.7 803.2" strokeWidth="2.5" />
                                <path d="M-7.4 803.2L374.4 157.4" strokeWidth="6" />
                                <path d="M237.3 116.7L92.7 347.3" strokeWidth="4" />
                                <path d="M318.8 116.7L122.3 412.5" strokeWidth="2.5" />
                                <path d="M374.4 282.2L122.3 705.5" strokeWidth="3.5" />
                                <path d="M374.4 434.2L155.7 803.2" strokeWidth="5" />
                                <path d="M374.4 586.1L259.5 803.2" strokeWidth="2.5" />
                                <path d="M-7.4 488.4L44.5 401.6" strokeWidth="3" />
                                <path d="M-7.4 282.2L25.9 227.9" strokeWidth="3" />
                              </g>
                              <g fill="none">
                                <path
                                  d="M-22.2 157.4C-14.8 160.6 7.7 165.5 22.2 176.4C36.8 187.2 53.9 203.1 64.9 222.5C75.9 242.0 86.4 268.6 88.2 293.1C90.1 317.5 83.0 345.5 76.0 369.0C69.0 392.6 52.8 413.4 46.3 434.2C39.9 455.0 35.5 474.4 37.1 493.9C38.6 513.3 45.1 534.1 55.6 550.9C66.1 567.6 82.8 582.5 100.1 594.3C117.4 606.0 137.8 613.3 159.4 621.4C181.0 629.6 205.7 635.9 229.8 643.1C253.9 650.4 276.8 655.3 304.0 664.8C331.2 674.3 378.1 694.2 392.9 700.1"
                                  stroke="#dccdbf"
                                  strokeWidth="50"
                                />
                                <path
                                  d="M-22.2 157.4C-14.8 160.6 7.7 165.5 22.2 176.4C36.8 187.2 53.9 203.1 64.9 222.5C75.9 242.0 86.4 268.6 88.2 293.1C90.1 317.5 83.0 345.5 76.0 369.0C69.0 392.6 52.8 413.4 46.3 434.2C39.9 455.0 35.5 474.4 37.1 493.9C38.6 513.3 45.1 534.1 55.6 550.9C66.1 567.6 82.8 582.5 100.1 594.3C117.4 606.0 137.8 613.3 159.4 621.4C181.0 629.6 205.7 635.9 229.8 643.1C253.9 650.4 276.8 655.3 304.0 664.8C331.2 674.3 378.1 694.2 392.9 700.1"
                                  stroke="#f6ece1"
                                  strokeWidth="47"
                                />
                                <path
                                  d="M-22.2 157.4C-14.8 160.6 7.7 165.5 22.2 176.4C36.8 187.2 53.9 203.1 64.9 222.5C75.9 242.0 86.4 268.6 88.2 293.1C90.1 317.5 83.0 345.5 76.0 369.0C69.0 392.6 52.8 413.4 46.3 434.2C39.9 455.0 35.5 474.4 37.1 493.9C38.6 513.3 45.1 534.1 55.6 550.9C66.1 567.6 82.8 582.5 100.1 594.3C117.4 606.0 137.8 613.3 159.4 621.4C181.0 629.6 205.7 635.9 229.8 643.1C253.9 650.4 276.8 655.3 304.0 664.8C331.2 674.3 378.1 694.2 392.9 700.1"
                                  stroke="#e3d5c7"
                                  strokeWidth="31"
                                />
                                <path
                                  d="M-22.2 157.4C-14.8 160.6 7.7 165.5 22.2 176.4C36.8 187.2 53.9 203.1 64.9 222.5C75.9 242.0 86.4 268.6 88.2 293.1C90.1 317.5 83.0 345.5 76.0 369.0C69.0 392.6 52.8 413.4 46.3 434.2C39.9 455.0 35.5 474.4 37.1 493.9C38.6 513.3 45.1 534.1 55.6 550.9C66.1 567.6 82.8 582.5 100.1 594.3C117.4 606.0 137.8 613.3 159.4 621.4C181.0 629.6 205.7 635.9 229.8 643.1C253.9 650.4 276.8 655.3 304.0 664.8C331.2 674.3 378.1 694.2 392.9 700.1"
                                  stroke="#c9d5e2"
                                  strokeWidth="20"
                                />
                              </g>
                              <g stroke="#f6ece1" fill="none">
                                <path d="M22.2 370.7L111.2 440.1" strokeWidth="6" />
                              </g>
                              <g transform="translate(269.9 181.8)">
                                <path
                                  d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                                  fill="#bcc0a0"
                                />
                                <path
                                  d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                                  fill="none"
                                  stroke="#7f8463"
                                  strokeWidth="1.300"
                                  strokeLinecap="round"
                                />
                              </g>
                              <g transform="translate(167.9 283.3)">
                                <path
                                  d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                                  fill="#bcc0a0"
                                />
                                <path
                                  d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                                  fill="none"
                                  stroke="#7f8463"
                                  strokeWidth="1.300"
                                  strokeLinecap="round"
                                />
                              </g>
                              <g transform="translate(38.6 333.8)">
                                <path
                                  d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                                  fill="#bcc0a0"
                                />
                                <path
                                  d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                                  fill="none"
                                  stroke="#7f8463"
                                  strokeWidth="1.300"
                                  strokeLinecap="round"
                                />
                              </g>
                              <g transform="translate(346.6 352.8)">
                                <path
                                  d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                                  fill="#bcc0a0"
                                />
                                <path
                                  d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                                  fill="none"
                                  stroke="#7f8463"
                                  strokeWidth="1.300"
                                  strokeLinecap="round"
                                />
                              </g>
                              <g transform="translate(342.9 496.6)">
                                <path
                                  d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                                  fill="#bcc0a0"
                                />
                                <path
                                  d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                                  fill="none"
                                  stroke="#7f8463"
                                  strokeWidth="1.300"
                                  strokeLinecap="round"
                                />
                              </g>
                              <g transform="translate(47.8 667.5)">
                                <path
                                  d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                                  fill="#bcc0a0"
                                />
                                <path
                                  d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                                  fill="none"
                                  stroke="#7f8463"
                                  strokeWidth="1.300"
                                  strokeLinecap="round"
                                />
                              </g>
                              <circle cx="322" cy="122" r="18" fill="none" stroke="#3f3530" strokeWidth="1.800" />
                              <path d="M322 122L325.7 122.0L333.3 110.7Z" fill="#4a3e36" />
                              <path d="M322 122L322.0 118.3L333.3 110.7Z" fill="#a08c7d" />
                              <path d="M322 122L322.0 125.7L333.3 133.3Z" fill="#4a3e36" />
                              <path d="M322 122L325.7 122.0L333.3 133.3Z" fill="#a08c7d" />
                              <path d="M322 122L318.3 122.0L310.7 133.3Z" fill="#4a3e36" />
                              <path d="M322 122L322.0 125.7L310.7 133.3Z" fill="#a08c7d" />
                              <path d="M322 122L322.0 118.3L310.7 110.7Z" fill="#4a3e36" />
                              <path d="M322 122L318.3 122.0L310.7 110.7Z" fill="#a08c7d" />
                              <path d="M322 122L325.6 118.4L322.0 96.0Z" fill="#4a3e36" />
                              <path d="M322 122L318.4 118.4L322.0 96.0Z" fill="#a08c7d" />
                              <path d="M322 122L325.6 125.6L348.0 122.0Z" fill="#4a3e36" />
                              <path d="M322 122L325.6 118.4L348.0 122.0Z" fill="#a08c7d" />
                              <path d="M322 122L318.4 125.6L322.0 148.0Z" fill="#4a3e36" />
                              <path d="M322 122L325.6 125.6L322.0 148.0Z" fill="#a08c7d" />
                              <path d="M322 122L318.4 118.4L296.0 122.0Z" fill="#4a3e36" />
                              <path d="M322 122L318.4 125.6L296.0 122.0Z" fill="#a08c7d" />
                              <circle cx="322" cy="122" r="2" fill="#fbf4ec" />
                              <path
                                d={v.pf?.line}
                                fill="none"
                                stroke="#3f3530"
                                strokeWidth="1.300"
                                strokeLinecap="round"
                              />
                            </svg>
                            <div
                              style={css`
                                position: absolute;
                                left: 30px;
                                top: 44px;
                                width: 252px;
                              `}
                            >
                              <h2
                                style={css`
                                  margin: 0;
                                  padding-bottom: 9px;
                                  border-bottom: 1px solid #c6b5a5;
                                  display: flex;
                                  align-items: center;
                                  gap: 12px;
                                  font:
                                    700 22px/1.25 Pretendard,
                                    sans-serif;
                                  letter-spacing: 0.01em;
                                  color: #3f3530;
                                `}
                              >
                                ROUTE MAP
                                <svg
                                  width="15"
                                  height="15"
                                  viewBox="0 0 24 24"
                                  aria-hidden="true"
                                  style={css`
                                    flex: none;
                                    display: block;
                                  `}
                                >
                                  <path
                                    d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                                    fill="#4a3e35"
                                  />
                                </svg>
                              </h2>
                              <p
                                style={css`
                                  margin: 9px 0 0;
                                  font:
                                    400 15px/1.45 Pretendard,
                                    sans-serif;
                                  color: #5a4e46;
                                `}
                              >
                                지도를 따라, 여행을 떠나보세요.
                              </p>
                            </div>
                            <span
                              lang="en"
                              style={css`
                                position: absolute;
                                left: 312px;
                                top: 76px;
                                width: 20px;
                                text-align: center;
                                font:
                                  600 13px/1.2 Pretendard,
                                  sans-serif;
                              `}
                            >
                              N
                            </span>
                            {list(v.pf?.map).map((x, i) => (
                              <Fragment key={i}>
                                <div
                                  style={css`
                                    position: absolute;
                                    left: ${x.l};
                                    top: ${x.y};
                                    height: 40px;
                                    display: flex;
                                    align-items: center;
                                    gap: 2px;
                                  `}
                                >
                                  <svg
                                    width="30"
                                    height="30"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                    style={css`
                                      flex: none;
                                      display: block;
                                    `}
                                  >
                                    <path
                                      d="M12 23C9.500 18.500 4 14.500 4 9A8 8 0 0 1 20 9C20 14.500 14.500 18.500 12 23ZM12 5.800A3.200 3.200 0 1 0 12 12.200 3.200 3.200 0 0 0 12 5.800Z"
                                      fill="#3f3530"
                                      fillRule="evenodd"
                                    />
                                    <circle cx="12" cy="9" r="3.400" fill="#fbf4ec" />
                                  </svg>
                                  <span
                                    style={css`
                                      max-width: ${x.w};
                                      box-sizing: border-box;
                                      padding: 6px 12px;
                                      border-radius: 19px;
                                      background: #fbf4ec;
                                      box-shadow:
                                        0 0 0 1px rgba(150, 128, 110, 0.25),
                                        0 1px 4px rgba(60, 42, 28, 0.16);
                                      font:
                                        600 12px/1.3 Pretendard,
                                        sans-serif;
                                      white-space: pre;
                                      overflow: hidden;
                                      text-overflow: ellipsis;
                                    `}
                                  >
                                    {x.t}
                                  </span>
                                </div>
                              </Fragment>
                            ))}
                            <img
                              src={img.leafRight}
                              alt=""
                              style={css`
                                position: absolute;
                                left: 273px;
                                top: 639px;
                                width: 94px;
                                display: block;
                              `}
                            />
                            <div
                              style={css`
                                position: absolute;
                                left: 56px;
                                top: 704px;
                                max-width: 226px;
                                box-sizing: border-box;
                                min-height: 46px;
                                padding: 8px 16px 8px 13px;
                                border-radius: 14px;
                                background: #fbf4ec;
                                box-shadow:
                                  0 0 0 1px rgba(150, 128, 110, 0.25),
                                  0 1px 4px rgba(60, 42, 28, 0.16);
                                display: flex;
                                align-items: center;
                                gap: 7px;
                                font:
                                  400 12.5px/1.4 Pretendard,
                                  sans-serif;
                                word-break: keep-all;
                              `}
                            >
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
                                  d="M12 23C9.500 18.500 4 14.500 4 9A8 8 0 0 1 20 9C20 14.500 14.500 18.500 12 23ZM12 5.800A3.200 3.200 0 1 0 12 12.200 3.200 3.200 0 0 0 12 5.800Z"
                                  fill="#3f3530"
                                  fillRule="evenodd"
                                />
                                <circle cx="12" cy="9" r="3.400" fill="#fbf4ec" />
                              </svg>
                              <span>{v.pf?.adr}</span>
                            </div>
                          </section>
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 378px;
                              top: 0;
                              bottom: 0;
                              width: 0;
                              border-left: 1px dashed #a08f82;
                            `}
                          />
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 756px;
                              top: 0;
                              bottom: 0;
                              width: 0;
                              border-left: 1px dashed #a08f82;
                            `}
                          />
                        </div>
                      </div>
                    </div>
                    <figcaption
                      style={css`
                        font-size: 15px;
                        color: #51463d;
                      `}
                    >
                      뒷면
                    </figcaption>
                  </figure>
                </div>
              ) : null}
              {v.isC ? (
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 18px;
                  `}
                >
                  <figure
                    style={css`
                      margin: 0;
                      display: flex;
                      flex-direction: column;
                      gap: 10px;
                      align-items: center;
                    `}
                  >
                    <div
                      style={css`
                        position: relative;
                        width: 447.2px;
                        height: 302.4px;
                        flex: none;
                        overflow: hidden;
                        box-shadow:
                          0 0 0 1px rgba(139, 120, 104, 0.22),
                          0 5px 18px rgba(60, 42, 28, 0.16);
                      `}
                    >
                      <div
                        style={css`
                          width: 559px;
                          height: 378px;
                          transform: scale(0.8);
                          transform-origin: 0 0;
                        `}
                      >
                        <div
                          style={css`
                            position: relative;
                            width: 559px;
                            height: 378px;
                            box-sizing: border-box;
                            overflow: hidden;
                            background: #f6ede3;
                            color: #3a2f28;
                            font-family: Pretendard, sans-serif;
                          `}
                        >
                          <img
                            src={img.filmSepia}
                            alt=""
                            style={css`
                              position: absolute;
                              left: 8px;
                              bottom: 8px;
                              width: 543px;
                              height: 187px;
                              display: block;
                            `}
                          />
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              inset: 8px;
                              border: 1px solid #a08c7a;
                            `}
                          />
                          <div
                            style={css`
                              position: absolute;
                              left: 40px;
                              top: 46px;
                              color: #3a2f28;
                            `}
                          >
                            <svg
                              width="218"
                              height="31.1"
                              viewBox="8.4 69.0 636.6 90.9"
                              aria-hidden="true"
                              style={css`
                                flex: none;
                                display: block;
                              `}
                            >
                              <path d={LOGO} fill="#3a2f28" />
                            </svg>
                            <div
                              lang="en"
                              style={css`
                                margin-top: 14px;
                                width: 226px;
                                font-size: 12px;
                                letter-spacing: 0.17em;
                                white-space: nowrap;
                              `}
                            >
                              TRAVEL • FILM • MEMORY
                            </div>
                          </div>
                          <svg
                            width="256"
                            height="102"
                            viewBox="0 0 416 166"
                            role="img"
                            aria-label="Travel Journal"
                            style={css`
                              position: absolute;
                              left: 33px;
                              top: 126px;
                              display: block;
                            `}
                          >
                            <path d={JOURNAL_CARD} fill="#4a3e35" fillRule="evenodd" />
                          </svg>
                          <div
                            style={css`
                              position: absolute;
                              left: 82px;
                              top: 238px;
                              width: 210px;
                              font-size: 16.5px;
                              line-height: 1.5;
                              white-space: pre-line;
                            `}
                          >
                            {v.pc?.a}
                          </div>
                          <div
                            style={css`
                              position: absolute;
                              left: 40px;
                              top: 299px;
                              display: flex;
                              align-items: center;
                              gap: 9px;
                            `}
                          >
                            <i
                              style={css`
                                width: 74px;
                                height: 1px;
                                background: #a08c7a;
                              `}
                            />
                            <svg
                              width="17"
                              height="17"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={css`
                                flex: none;
                                display: block;
                              `}
                            >
                              <path
                                d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                                fill="#4a3e35"
                              />
                            </svg>
                          </div>
                          <div
                            style={css`
                              position: absolute;
                              left: 316px;
                              top: 46px;
                              width: 226px;
                              height: 259px;
                              box-sizing: border-box;
                              padding: 11px 11px 13px;
                              background: #fbf5ec;
                              box-shadow: 0 2px 8px rgba(60, 42, 28, 0.28);
                              transform: rotate(7.9deg);
                            `}
                          >
                            <img
                              src={v.pc?.img}
                              alt={v.pc?.alt}
                              style={css`
                                display: block;
                                width: 100%;
                                height: 100%;
                                object-fit: cover;
                              `}
                            />
                          </div>
                          <svg
                            width="94"
                            height="40"
                            viewBox="0 0 96 40"
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 409px;
                              top: 27px;
                              transform: rotate(23deg);
                            `}
                          >
                            <path
                              d="M3 17 91 1l1.500 6-1 4 2 5-1 5L6 38l-2-6 1.500-4-2.500-5z"
                              fill="#d2c3b3"
                              fillOpacity=".92"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <figcaption
                      style={css`
                        font-size: 15px;
                        color: #51463d;
                      `}
                    >
                      앞면
                    </figcaption>
                  </figure>
                  <figure
                    style={css`
                      margin: 0;
                      display: flex;
                      flex-direction: column;
                      gap: 10px;
                      align-items: center;
                    `}
                  >
                    <div
                      style={css`
                        position: relative;
                        width: 447.2px;
                        height: 302.4px;
                        flex: none;
                        overflow: hidden;
                        box-shadow:
                          0 0 0 1px rgba(139, 120, 104, 0.22),
                          0 5px 18px rgba(60, 42, 28, 0.16);
                      `}
                    >
                      <div
                        style={css`
                          width: 559px;
                          height: 378px;
                          transform: scale(0.8);
                          transform-origin: 0 0;
                        `}
                      >
                        <div
                          style={css`
                            position: relative;
                            width: 559px;
                            height: 378px;
                            box-sizing: border-box;
                            overflow: hidden;
                            background: #f6ede3;
                            color: #3a2f28;
                            font-family: Pretendard, sans-serif;
                          `}
                        >
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              inset: 8px;
                              border: 1px solid #a08c7a;
                            `}
                          />
                          <div
                            style={css`
                              position: absolute;
                              left: 40px;
                              top: 38px;
                              width: 201px;
                              display: flex;
                              align-items: flex-end;
                              gap: 8px;
                              height: 23px;
                              font-size: 14px;
                            `}
                          >
                            <span
                              lang="en"
                              style={css`
                                font-size: 19px;
                                line-height: 1.2;
                              `}
                            >
                              To.
                            </span>
                            <span
                              style={css`
                                flex: 1;
                                min-width: 0;
                                min-height: 27px;
                                border-bottom: 1px solid #8b7868;
                                font-family: Pretendard, sans-serif;
                                font-size: 17px;
                                line-height: 1.5;
                                white-space: nowrap;
                                overflow: hidden;
                              `}
                            >
                              {v.pc?.to}
                            </span>
                          </div>
                          <div
                            style={css`
                              position: absolute;
                              left: 40px;
                              bottom: 34px;
                            `}
                          >
                            <svg
                              width="88"
                              height="12.6"
                              viewBox="8.4 69.0 636.6 90.9"
                              aria-hidden="true"
                              style={css`
                                flex: none;
                                display: block;
                              `}
                            >
                              <path d={LOGO} fill="#3a2f28" />
                            </svg>
                          </div>
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 297px;
                              top: 27px;
                              bottom: 27px;
                              width: 1px;
                              background: #6b5a4c;
                            `}
                          />
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 340px;
                              right: 40px;
                              top: 178px;
                              height: 1px;
                              background: #8b7868;
                            `}
                          />
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 340px;
                              right: 40px;
                              top: 209px;
                              height: 1px;
                              background: #8b7868;
                            `}
                          />
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 340px;
                              right: 40px;
                              top: 240px;
                              height: 1px;
                              background: #8b7868;
                            `}
                          />
                          <i
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              left: 340px;
                              right: 40px;
                              top: 271px;
                              height: 1px;
                              background: #8b7868;
                            `}
                          />
                        </div>
                      </div>
                    </div>
                    <figcaption
                      style={css`
                        font-size: 15px;
                        color: #51463d;
                      `}
                    >
                      뒷면
                    </figcaption>
                  </figure>
                </div>
              ) : null}
            </section>
          </div>
        </main>
      </div>
    );
  }
}
