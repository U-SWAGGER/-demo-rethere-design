import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { css, list } from '../../lib/view.js';
import PlaceLogic from './logic.js';

export default class PlaceWeb extends PlaceLogic {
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
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 5px;
                min-width: 0;
              `}
            >
              <div
                style={css`
                  display: flex;
                  align-items: center;
                  gap: 12px;
                  flex-wrap: wrap;
                `}
              >
                <h1
                  style={css`
                    margin: 0;
                    font-size: 36px;
                    font-weight: 700;
                    letter-spacing: 0.01em;
                    line-height: 1.3;
                  `}
                >
                  {v.t}
                </h1>
                {v.ok ? (
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="#3d6146"
                    stroke="#f9f3eb"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={css`
                      flex: none;
                      display: block;
                    `}
                  >
                    <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
                    <path d="m16 9-5.5 5.5L8 12" />
                  </svg>
                ) : null}
                <span
                  style={css`
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    flex: none;
                    color: ${v.p?.sk};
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
                      background: ${v.p?.sk};
                    `}
                  />
                  {v.p?.sl}
                </span>
              </div>
              <span
                style={css`
                  font-size: 17px;
                  font-weight: 400;
                  color: #51463d;
                  line-height: 1.5;
                  display: flex;
                  align-items: center;
                  gap: 26px;
                `}
              >
                {v.a}
                <i
                  aria-hidden="true"
                  style={css`
                    width: 260px;
                    height: 1px;
                    background: #d3c4b4;
                  `}
                />
              </span>
            </div>
            <div
              style={css`
                display: flex;
                align-items: center;
                gap: 6px;
              `}
            >
              <button
                onClick={v.rpGo}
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
                <Icon name="flag" size={18} />
                고칠 점 알리기
              </button>
              <button
                className={v.pc}
                onClick={v.save}
                style={css`
                  position: relative;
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
                `}
              >
                {v.sv ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="#241f1a"
                    stroke="#241f1a"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={css`
                      flex: none;
                      display: block;
                    `}
                  >
                    <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
                  </svg>
                ) : null}
                {v.nsv ? <Icon name="bookmark" size={18} /> : null}
                {v.svt}
                {v.sp ? (
                  <span
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      left: 10px;
                      top: 50%;
                      width: 26px;
                      height: 26px;
                      margin-top: -13px;
                      pointer-events: none;
                    `}
                  >
                    <svg
                      className="sk"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={css`
                        position: absolute;
                        right: -5px;
                        top: -6px;
                        opacity: 0;
                        animation-delay: 0s;
                      `}
                    >
                      <path
                        d="M12 0c.7 7.6 3.4 11 12 12-8.6 1-11.3 4.4-12 12-.7-7.6-3.4-11-12-12 8.600-1 11.300-4.400 12-12z"
                        fill="#8a4b32"
                      />
                    </svg>
                    <svg
                      className="sk"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={css`
                        position: absolute;
                        left: -1px;
                        top: 1px;
                        opacity: 0;
                        animation-delay: 0.12s;
                      `}
                    >
                      <path
                        d="M12 0c.7 7.6 3.4 11 12 12-8.6 1-11.3 4.4-12 12-.7-7.6-3.4-11-12-12 8.600-1 11.300-4.400 12-12z"
                        fill="#8a4b32"
                      />
                    </svg>
                    <svg
                      className="sk"
                      width="9"
                      height="9"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={css`
                        position: absolute;
                        right: 1px;
                        bottom: 0;
                        opacity: 0;
                        animation-delay: 0.2s;
                      `}
                    >
                      <path
                        d="M12 0c.7 7.6 3.4 11 12 12-8.6 1-11.3 4.4-12 12-.7-7.6-3.4-11-12-12 8.600-1 11.300-4.400 12-12z"
                        fill="#8a4b32"
                      />
                    </svg>
                  </span>
                ) : null}
              </button>
            </div>
          </div>
          {v.p?.by ? (
            <a
              href="#/community"
              onClick={v.toR}
              style={css`
                letter-spacing: 0;
                align-self: flex-start;
                min-height: 44px;
                box-sizing: border-box;
                padding: 0 14px;
                border-radius: 999px;
                background: #e4d6c6;
                color: #7f452e;
                font-size: 16px;
                font-weight: 500;
                display: inline-flex;
                align-items: center;
                gap: 8px;
              `}
            >
              <Icon name="party-popper" size={18} />
              <span>
                {'커뮤니티에서 '}
                <b
                  style={css`
                    font-weight: 700;
                  `}
                >
                  {v.p?.by}
                </b>
                님이 찾았어요
              </span>
            </a>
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
          {v.rpOn ? (
            <div
              style={css`
                padding: 18px 20px;
                border: 1px solid #d8cabb;
                border-radius: 18px;
                display: flex;
                flex-direction: column;
                gap: 14px;
              `}
            >
              <b
                style={css`
                  font-size: 19px;
                `}
              >
                무엇이 다른가요?
              </b>
              <div
                role="group"
                aria-label="다른 점"
                style={css`
                  display: flex;
                  flex-wrap: wrap;
                  gap: 8px;
                `}
              >
                {list(v.rps).map((o, i) => (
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
                  flex-direction: column;
                  gap: 7px;
                  min-width: 0;
                `}
              >
                <label
                  htmlFor="rpn"
                  style={css`
                    font-size: 16px;
                    font-weight: 400;
                  `}
                >
                  적어 주세요 (선택)
                </label>
                <input
                  id="rpn"
                  type="text"
                  maxLength="200"
                  autoComplete="off"
                  value={v.rpt}
                  onChange={v.setRpt}
                  placeholder="예: 월요일에 갔더니 닫혀 있었어요"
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
                  onClick={v.rpSend}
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
                  보내기
                </button>
                <button
                  onClick={v.rpX}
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
          <div
            style={css`
              position: relative;
            `}
          >
            <span
              style={css`
                position: relative;
                display: grid;
                place-items: center;
                flex: none;
                width: 100%;
                height: ${v.phh};
                border-radius: 18px;
                overflow: hidden;
                background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                color: #5a4e44;
              `}
            >
              {v.p?.no ? <Icon name="map-pin" size={44} /> : null}
              {v.p?.img ? (
                <img
                  src={v.p?.img}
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
                position: absolute;
                left: 16px;
                bottom: 16px;
                padding: 7px 12px;
                border-radius: 9px;
                background: rgba(36, 31, 26, 0.62);
                color: #fbf6ef;
                font-size: 15px;
                font-weight: 500;
              `}
            >
              {v.cap}
            </span>
          </div>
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
                flex: 999 1 540px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 28px;
              `}
            >
              {v.notice ? (
                <p
                  style={css`
                    margin: 0;
                    padding: 14px 18px;
                    border-radius: 18px;
                    background: #eadfc4;
                    color: #6b4f1d;
                    font-size: 16px;
                    font-weight: 500;
                    line-height: 1.55;
                  `}
                >
                  {v.notice}
                </p>
              ) : null}
              <div
                style={css`
                  display: grid;
                  grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr));
                  gap: 0;
                  padding: 6px 0 28px;
                  border-bottom: 1px solid #d3c4b4;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    align-items: flex-start;
                  `}
                >
                  <svg
                    width="21"
                    height="21"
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
                    <path d="M16 2v3" />
                    <path d="m2 2 20 20" />
                    <path d="M21 9h-5.5" />
                    <path d="M3 9h6" />
                    <path d="M3.586 3.586A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.414-.586" />
                    <path d="M8.656 3H19a2 2 0 0 1 2 2v10.344" />
                  </svg>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 1px;
                      min-width: 0;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      쉬는 날
                    </span>
                    <span
                      style={css`
                        font-size: 17px;
                        font-weight: 400;
                        color: #241f1a;
                        line-height: 1.5;
                      `}
                    >
                      {v.cd}
                    </span>
                  </div>
                </div>
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    align-items: flex-start;
                    padding-left: 26px;
                    border-left: 1px solid #d3c4b4;
                  `}
                >
                  <svg
                    width="21"
                    height="21"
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 1px;
                      min-width: 0;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      확인한 때
                    </span>
                    <span
                      style={css`
                        font-size: 17px;
                        font-weight: 400;
                        color: #241f1a;
                        line-height: 1.5;
                      `}
                    >
                      {v.cm}
                    </span>
                  </div>
                </div>
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    align-items: flex-start;
                    padding-left: 26px;
                    border-left: 1px solid #d3c4b4;
                  `}
                >
                  <svg
                    width="21"
                    height="21"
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
                    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 1px;
                      min-width: 0;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      마지막 방문
                    </span>
                    <span
                      style={css`
                        font-size: 17px;
                        font-weight: 400;
                        color: #241f1a;
                        line-height: 1.5;
                      `}
                    >
                      {v.last}
                    </span>
                  </div>
                </div>
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    align-items: flex-start;
                    padding-left: 26px;
                    border-left: 1px solid #d3c4b4;
                  `}
                >
                  <svg
                    width="21"
                    height="21"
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
                    <path d="M10 21H2" />
                    <path d="M10 3H7a2 2 0 0 0-2 2v16" />
                    <path d="M14 12h.01" />
                    <path d="M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z" />
                    <path d="M22 21h-3" />
                  </svg>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 1px;
                      min-width: 0;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      출입
                    </span>
                    <span
                      style={css`
                        font-size: 17px;
                        font-weight: 400;
                        color: #241f1a;
                        line-height: 1.5;
                      `}
                    >
                      {v.dr}
                    </span>
                  </div>
                </div>
              </div>
              <section
                aria-label="이곳에서 찍은 작품"
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 20px;
                  min-width: 0;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 14px;
                  `}
                >
                  <h2
                    style={css`
                      font-size: 21px;
                      font-weight: 600;
                      color: #241f1a;
                      margin: 0;
                      flex: none;
                      letter-spacing: -0.015em;
                    `}
                  >
                    이곳에서 찍은 작품
                  </h2>
                  <i
                    aria-hidden="true"
                    style={css`
                      flex: 1;
                      min-width: 20px;
                      height: 1px;
                      background: #d3c4b4;
                    `}
                  />
                  <span
                    style={css`
                      flex: none;
                      font-size: 18px;
                      color: #241f1a;
                    `}
                  >
                    {v.wn}편
                  </span>
                </div>
                <div
                  role="group"
                  aria-label="작품 고르기"
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                  `}
                >
                  {list(v.wks).map((x, i) => (
                    <Fragment key={i}>
                      <button
                        aria-pressed={x.on}
                        onClick={x.pick}
                        style={css`
                          min-height: 44px;
                          padding: 0 17px;
                          border: 1px solid ${x.bd};
                          border-radius: 999px;
                          background: ${x.bg};
                          color: ${x.c};
                          font:
                            400 16px Pretendard,
                            sans-serif;
                        `}
                      >
                        {x.t}
                      </button>
                    </Fragment>
                  ))}
                  {v.more ? (
                    <span
                      style={css`
                        position: relative;
                        display: inline-flex;
                        max-width: 100%;
                      `}
                    >
                      <select
                        aria-label="다른 작품 고르기"
                        value={v.sv2}
                        onChange={v.pickS}
                        style={css`
                          appearance: none;
                          -webkit-appearance: none;
                          min-height: 44px;
                          max-width: 300px;
                          padding: 0 40px 0 17px;
                          border: 1px solid ${v.sb?.bd};
                          border-radius: 999px;
                          background: ${v.sb?.bg};
                          color: ${v.sb?.c};
                          font:
                            400 16px Pretendard,
                            sans-serif;
                          text-overflow: ellipsis;
                          cursor: pointer;
                        `}
                      >
                        <option value="">{v.moreT}</option>
                        {list(v.opts).map((o, i) => (
                          <Fragment key={i}>
                            <option
                              value={o.v}
                              style={css`
                                background: #f9f3eb;
                                color: #241f1a;
                              `}
                            >
                              {o.t}
                            </option>
                          </Fragment>
                        ))}
                      </select>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={v.sb?.c}
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          position: absolute;
                          right: 15px;
                          top: 14px;
                          pointer-events: none;
                        `}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  ) : null}
                </div>
                <div
                  aria-live="polite"
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 18px;
                    padding-top: 6px;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: flex-start;
                      justify-content: space-between;
                      gap: 32px;
                    `}
                  >
                    <div
                      style={css`
                        min-width: 0;
                        flex: 1;
                        display: flex;
                        flex-direction: column;
                        align-items: flex-start;
                      `}
                    >
                      {v.y?.y ? (
                        <span
                          style={css`
                            font-family: Pretendard, sans-serif;
                            font-size: 84px;
                            font-weight: 700;
                            line-height: 1;
                            letter-spacing: 0.02em;
                            color: transparent;
                            -webkit-text-stroke: 1px #4a3e35;
                            margin-left: -3px;
                          `}
                        >
                          {v.y?.y}
                        </span>
                      ) : null}
                      {v.y?.ny ? (
                        <span
                          style={css`
                            font-size: 30px;
                            line-height: 84px;
                            color: #6a5c50;
                          `}
                        >
                          연도 확인 중
                        </span>
                      ) : null}
                      <b
                        style={css`
                          margin-top: 14px;
                          font-size: 21px;
                          line-height: 1.4;
                          color: #241f1a;
                        `}
                      >
                        {v.y?.t}
                      </b>
                      <p
                        style={css`
                          margin: 6px 0 0;
                          font-size: 17px;
                          line-height: 1.7;
                          color: #3f362f;
                        `}
                      >
                        {v.y?.a}
                      </p>
                      <div
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          align-items: center;
                          gap: 10px 18px;
                          margin-top: 16px;
                        `}
                      >
                        <a
                          href="#/work"
                          onClick={v.y?.open}
                          style={css`
                            min-height: 50px;
                            box-sizing: border-box;
                            padding: 0 26px;
                            border: 1px solid #bfae9d;
                            border-radius: 999px;
                            display: inline-flex;
                            align-items: center;
                            gap: 12px;
                            font-size: 16px;
                            color: #241f1a;
                          `}
                        >
                          작품 자세히 보기
                          <Icon name="arrow-right" size={17} stroke={1.6} />
                        </a>
                        {v.y?.has ? (
                          <button
                            aria-expanded={v.y?.ex}
                            onClick={v.y?.go}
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
                            어떤 장면일까요?
                            <span
                              style={css`
                                display: block;
                                transform: rotate(${v.y?.rt});
                                transition: transform 0.2s;
                              `}
                            >
                              <Icon name="chevron-down" size={16} stroke={1.6} />
                            </span>
                          </button>
                        ) : null}
                      </div>
                      {v.y?.on ? (
                        <p
                          style={css`
                            margin: 14px 0 0;
                            padding: 2px 0 2px 14px;
                            border-left: 2px solid #bfae9d;
                            font-size: 17px;
                            line-height: 1.65;
                            color: #3a2f28;
                          `}
                        >
                          {v.y?.sc}
                        </p>
                      ) : null}
                      {v.y?.ns ? (
                        <p
                          style={css`
                            margin: 12px 0 0;
                            font-size: 16px;
                            line-height: 1.6;
                            color: #51463d;
                          `}
                        >
                          어떤 장면인지 아직 확인하고 있어요.
                        </p>
                      ) : null}
                    </div>
                    <figure
                      style={css`
                        margin: 0;
                        width: 310px;
                        flex: none;
                      `}
                    >
                      <a
                        href="#/work"
                        onClick={v.y?.open}
                        aria-label={`${v.y?.t} 작품 보기`}
                        style={css`
                          position: relative;
                          height: 188px;
                          border-radius: 18px;
                          overflow: hidden;
                          background: #e2d5c7;
                          color: #51463d;
                          display: flex;
                          flex-direction: column;
                          align-items: center;
                          justify-content: center;
                          gap: 10px;
                        `}
                      >
                        {v.y?.img ? (
                          <img
                            src={v.y?.img}
                            alt=""
                            style={css`
                              position: absolute;
                              inset: 0;
                              width: 100%;
                              height: 100%;
                              object-fit: cover;
                              object-position: 10% 40%;
                            `}
                          />
                        ) : null}
                        {v.y?.no ? (
                          <>
                            <svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={css`
                                display: block;
                              `}
                            >
                              <path
                                d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                                fill="#b09c89"
                              />
                            </svg>
                            <span
                              style={css`
                                font-size: 15px;
                              `}
                            >
                              작품 사진 준비 중
                            </span>
                          </>
                        ) : null}
                        {v.y?.y ? (
                          <b
                            style={css`
                              position: absolute;
                              left: 10px;
                              top: 10px;
                              padding: 3px 10px;
                              border-radius: 9px;
                              background: #f9f3eb;
                              color: #241f1a;
                              font-size: 16px;
                              font-family: Pretendard, sans-serif;
                              letter-spacing: 0.02em;
                              line-height: 1.5;
                            `}
                          >
                            {v.y?.y}
                          </b>
                        ) : null}
                      </a>
                      <figcaption
                        style={css`
                          margin-top: 8px;
                          font-size: 15px;
                          color: #51463d;
                        `}
                      >
                        {v.y?.k}
                      </figcaption>
                    </figure>
                  </div>
                </div>
              </section>
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                  min-width: 0;
                  margin-top: 22px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 14px;
                  `}
                >
                  <h2
                    style={css`
                      font-size: 21px;
                      font-weight: 600;
                      color: #241f1a;
                      margin: 0;
                      flex: none;
                      letter-spacing: -0.015em;
                    `}
                  >
                    {'방문 리뷰 '}
                    <span
                      style={css`
                        margin-left: 4px;
                      `}
                    >
                      {v.rvn}
                    </span>
                  </h2>
                  <i
                    aria-hidden="true"
                    style={css`
                      flex: 1;
                      min-width: 20px;
                      height: 1px;
                      background: #d3c4b4;
                    `}
                  />
                  {v.rvm ? (
                    <button
                      onClick={v.rvGo}
                      style={css`
                        flex: none;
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
                      {v.rvl}
                      <Icon name="chevron-right-wide" size={16} stroke={1.6} />
                    </button>
                  ) : null}
                </div>
                {list(v.rv).map((r, i) => (
                  <Fragment key={i}>
                    <article
                      style={css`
                        padding: 22px 0;
                        border-bottom: 1px solid #d3c4b4;
                        display: flex;
                        gap: 26px;
                        align-items: flex-start;
                      `}
                    >
                      {r.im ? (
                        <img
                          src={r.im}
                          alt="리뷰 사진 자리에 임시로 넣은 바다 사진"
                          style={css`
                            display: block;
                            width: 160px;
                            height: 114px;
                            flex: none;
                            border-radius: 14px;
                            object-fit: cover;
                          `}
                        />
                      ) : null}
                      <div
                        style={css`
                          flex: 1;
                          min-width: 0;
                          display: flex;
                          flex-direction: column;
                          gap: 9px;
                        `}
                      >
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 12px;
                          `}
                        >
                          <span
                            aria-hidden="true"
                            style={css`
                              width: 40px;
                              height: 40px;
                              border-radius: 50%;
                              background: #d9cabb;
                              color: #f7eee5;
                              display: grid;
                              place-items: center;
                              flex: none;
                              overflow: hidden;
                            `}
                          >
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              style={css`
                                display: block;
                              `}
                            >
                              <circle cx="12" cy="8.500" r="4" />
                              <path d="M4 21c0-4.600 3.400-7 8-7s8 2.400 8 7z" />
                            </svg>
                          </span>
                          <div
                            style={css`
                              min-width: 0;
                              flex: 1;
                              display: flex;
                              flex-direction: column;
                              gap: 1px;
                            `}
                          >
                            <span
                              style={css`
                                font-size: 17px;
                                color: #241f1a;
                                line-height: 1.5;
                              `}
                            >
                              {r.who}
                            </span>
                            <span
                              style={css`
                                font-size: 15px;
                                color: #51463d;
                                line-height: 1.5;
                              `}
                            >
                              {r.d}
                            </span>
                          </div>
                          <span
                            role="img"
                            aria-label={`별점 ${r.star}점`}
                            style={css`
                              display: inline-flex;
                              gap: 2px;
                            `}
                          >
                            {list(r.stars).map((q, k) => (
                              <Fragment key={k}>
                                <svg
                                  width="16"
                                  height="16"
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
                        </div>
                        {r.txt ? (
                          <p
                            style={css`
                              margin: 0;
                              font-size: 17px;
                              line-height: 1.65;
                              color: #3a2f28;
                              text-wrap: pretty;
                            `}
                          >
                            {r.txt}
                          </p>
                        ) : null}
                        <span
                          style={css`
                            font-size: 15px;
                            color: #5a4e44;
                            display: flex;
                            flex-wrap: wrap;
                            gap: 0 14px;
                          `}
                        >
                          {list(r.tg).map((x, k) => (
                            <Fragment key={k}>
                              <span>{x.t}</span>
                            </Fragment>
                          ))}
                        </span>
                      </div>
                    </article>
                  </Fragment>
                ))}
                {v.Prv?.on ? (
                  <div
                    data-pg="rv"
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
                      onClick={v.Prv?.prev}
                      style={css`
                        width: 40px;
                        opacity: ${v.Prv?.po};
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
                    {list(v.Prv?.ps).map((g, i) => (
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
                      onClick={v.Prv?.next}
                      style={css`
                        width: 40px;
                        opacity: ${v.Prv?.no};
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
                {v.norv ? (
                  <span
                    style={css`
                      font-size: 17px;
                      font-weight: 400;
                      color: #51463d;
                    `}
                  >
                    첫 리뷰를 남겨 주세요.
                  </span>
                ) : null}
              </div>
            </div>
            <aside
              style={css`
                flex: 1 1 330px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 20px;
              `}
            >
              <section
                style={css`
                  box-sizing: border-box;
                  min-width: 0;
                  padding: 22px 24px;
                  border: 1px solid #d8cabb;
                  border-radius: 18px;
                  background: rgba(255, 251, 245, 0.32);
                  display: flex;
                  flex-direction: column;
                  gap: 10px;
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
                  이곳에 가려면
                </h2>
                <button
                  onClick={v.tpGo}
                  style={css`
                    letter-spacing: 0;
                    min-height: 52px;
                    padding: 0 18px;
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
                    gap: 8px;
                  `}
                >
                  <Icon name="calendar-plus" size={19} />내 여행에 담기
                </button>
                {v.tpOn ? (
                  <div
                    style={css`
                      padding: 14px 16px;
                      border-radius: 18px;
                      background: rgba(190, 170, 150, 0.2);
                      display: flex;
                      flex-direction: column;
                      gap: 4px;
                    `}
                  >
                    <b
                      style={css`
                        font-size: 17px;
                        padding-bottom: 4px;
                      `}
                    >
                      어느 여행에 담을까요?
                    </b>
                    {list(v.tps).map((q, i) => (
                      <Fragment key={i}>
                        <button
                          onClick={q.go}
                          style={css`
                            width: 100%;
                            min-height: 52px;
                            padding: 6px 0;
                            border: 0;
                            border-top: 1px solid #dfd2c4;
                            background: transparent;
                            color: #241f1a;
                            text-align: left;
                            font-family: Pretendard, sans-serif;
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            gap: 10px;
                          `}
                        >
                          <span
                            style={css`
                              font-size: 17px;
                              font-weight: 400;
                            `}
                          >
                            {q.t}
                          </span>
                          <span
                            style={css`
                              font-size: 15px;
                              color: #51463d;
                              flex: none;
                            `}
                          >
                            {q.d}
                          </span>
                        </button>
                      </Fragment>
                    ))}
                    <button
                      onClick={v.tpNew}
                      style={css`
                        min-height: 48px;
                        padding: 0;
                        border: 0;
                        border-top: 1px solid #dfd2c4;
                        background: transparent;
                        color: #241f1a;
                        text-align: left;
                        font:
                          400 17px Pretendard,
                          sans-serif;
                      `}
                    >
                      새 여행을 만들어 담기
                    </button>
                  </div>
                ) : null}
                <a
                  href={v.way}
                  target="_blank"
                  rel="noopener"
                  style={css`
                    letter-spacing: 0;
                    min-height: 52px;
                    box-sizing: border-box;
                    padding: 0 18px;
                    border: 1px solid #bfae9d;
                    border-radius: 999px;
                    font-size: 17px;
                    font-weight: 400;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                  `}
                >
                  <Icon name="map-pin" size={18} />
                  지도 앱에서 길찾기
                </a>
                <a
                  href="#/review"
                  onClick={v.write}
                  style={css`
                    letter-spacing: 0;
                    min-height: 52px;
                    box-sizing: border-box;
                    padding: 0 20px;
                    border-radius: 999px;
                    background: transparent;
                    color: #241f1a;
                    font-size: 17px;
                    font-weight: 400;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    border: 1px solid #bfae9d;
                  `}
                >
                  <Icon name="pencil" size={18} />
                  다녀왔어요, 리뷰 쓰기
                </a>
              </section>
              {v.nrOn ? (
                <section
                  style={css`
                    box-sizing: border-box;
                    min-width: 0;
                    padding: 22px 24px;
                    border: 1px solid #d8cabb;
                    border-radius: 18px;
                    background: rgba(255, 251, 245, 0.32);
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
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
                    가까운 촬영지
                  </h2>
                  {list(v.nr).map((x, i) => (
                    <Fragment key={i}>
                      <a
                        href="#/place"
                        onClick={x.go}
                        style={css`
                          font-family: Pretendard, sans-serif;
                          letter-spacing: -0.005em;
                          display: flex;
                          align-items: center;
                          gap: 14px;
                          color: #241f1a;
                        `}
                      >
                        <span
                          style={css`
                            position: relative;
                            width: 62px;
                            height: 62px;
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
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            style={css`
                              display: block;
                            `}
                          >
                            <path d="M12 21.500S19 15.200 19 9.800a7 7 0 0 0-14 0c0 5.400 7 11.700 7 11.700z" />
                            <circle cx="12" cy="9.800" r="2.300" />
                          </svg>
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
                        <span
                          style={css`
                            flex: 1;
                            min-width: 0;
                            display: flex;
                            flex-direction: column;
                            line-height: 1.5;
                          `}
                        >
                          <span
                            style={css`
                              font-size: 17px;
                            `}
                          >
                            {x.t}
                          </span>
                          <span
                            style={css`
                              font-size: 15px;
                              color: #51463d;
                            `}
                          >
                            {x.a}
                          </span>
                          <span
                            style={css`
                              font-size: 15px;
                              color: #51463d;
                            `}
                          >
                            {x.d}
                          </span>
                        </span>
                        <Icon name="chevron-right-wide" size={18} stroke={1.6} />
                      </a>
                    </Fragment>
                  ))}
                </section>
              ) : null}
              {v.pk ? (
                <section
                  style={css`
                    box-sizing: border-box;
                    min-width: 0;
                    padding: 22px 24px;
                    border: 1px solid #d8cabb;
                    border-radius: 18px;
                    background: rgba(255, 251, 245, 0.32);
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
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
                    가까운 공영주차장
                  </h2>
                  {list(v.pks).map((x, i) => (
                    <Fragment key={i}>
                      <div
                        style={css`
                          display: flex;
                          align-items: center;
                          gap: 12px;
                        `}
                      >
                        <svg
                          width="22"
                          height="22"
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
                          <path d="M9 12h4a2 2 0 0 0 0-4H9.5a.5.5 0 0 0-.5.5V16" />
                          <rect width="18" height="18" x="3" y="3" rx="2" />
                        </svg>
                        <div
                          style={css`
                            display: flex;
                            flex-direction: column;
                            gap: 1px;
                            min-width: 0;
                          `}
                        >
                          <span
                            style={css`
                              font-size: 17px;
                              font-weight: 400;
                              color: #241f1a;
                              line-height: 1.5;
                            `}
                          >
                            {x.t}
                          </span>
                          <span
                            style={css`
                              font-size: 15px;
                              font-weight: 400;
                              color: #51463d;
                              line-height: 1.5;
                            `}
                          >
                            {x.d}
                          </span>
                        </div>
                      </div>
                    </Fragment>
                  ))}
                </section>
              ) : null}
              {v.ok ? (
                <section
                  style={css`
                    box-sizing: border-box;
                    min-width: 0;
                    padding: 22px 24px;
                    border: 1px solid #d8cabb;
                    border-radius: 18px;
                    background: rgba(255, 251, 245, 0.32);
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                    `}
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="#3d6146"
                      stroke="#f9f3eb"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      style={css`
                        flex: none;
                        display: block;
                      `}
                    >
                      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
                      <path d="m16 9-5.5 5.5L8 12" />
                    </svg>
                    <span
                      style={css`
                        font-size: 17px;
                        font-weight: 400;
                        color: #241f1a;
                      `}
                    >
                      공식 자료로 확인한 촬영지예요
                    </span>
                  </div>
                  <p
                    style={css`
                      font-size: 16px;
                      font-weight: 400;
                      color: #51463d;
                      margin: 0;
                      line-height: 1.6;
                    `}
                  >
                    지자체 발표 같은 공식 자료로 확인했어요.
                  </p>
                  <button
                    onClick={v.soGo}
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
                    `}
                  >
                    {v.soT}
                  </button>
                  {v.so ? (
                    <ul
                      style={css`
                        margin: 0;
                        padding: 0;
                        list-style: none;
                      `}
                    >
                      {list(v.sos).map((x, i) => (
                        <Fragment key={i}>
                          <li
                            style={css`
                              padding: 10px 0;
                              border-top: 1px solid #d8cabb;
                            `}
                          >
                            <a
                              href={x.u}
                              target="_blank"
                              rel="noopener"
                              style={css`
                                font-size: 16px;
                                line-height: 1.5;
                                overflow-wrap: anywhere;
                                text-decoration: underline;
                                text-underline-offset: 3px;
                              `}
                            >
                              {x.h}
                            </a>{' '}
                            <span
                              style={css`
                                font-size: 15px;
                                color: #51463d;
                              `}
                            >
                              {x.k}
                              {' 자료'}
                            </span>
                          </li>
                        </Fragment>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ) : null}
            </aside>
          </div>
          <div
            aria-hidden="true"
            style={css`
              display: flex;
              align-items: center;
              gap: 34px;
              margin: 34px 0 26px;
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
        </main>
      </div>
    );
  }
}
