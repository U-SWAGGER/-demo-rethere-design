import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import TabBar from '../../components/TabBar.jsx';
import { css, list } from '../../lib/view.js';
import CommunityLogic from './logic.js';

export default class CommunityApp extends CommunityLogic {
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
          padding-top: 59px;
        `}
      >
        <div
          style={css`
            flex: none;
            padding: 8px 20px 0;
          `}
        >
          <h1
            style={css`
              margin: 0;
              font-size: 28px;
              font-weight: 700;
              letter-spacing: 0.01em;
            `}
          >
            커뮤니티
          </h1>
          <div
            role="tablist"
            style={css`
              display: flex;
              gap: 20px;
              border-bottom: 1px solid #d8cabb;
            `}
          >
            <button
              role="tab"
              aria-selected={v.TG?.on}
              onClick={v.TG?.go}
              style={css`
                min-height: 50px;
                padding: 0;
                border: 0;
                border-bottom: 2.5px solid ${v.TG?.l};
                background: transparent;
                color: ${v.TG?.c};
                font:
                  400 17px Pretendard,
                  sans-serif;
              `}
            >
              오늘의 한 판
            </button>
            <button
              role="tab"
              aria-selected={v.TR?.on}
              onClick={v.TR?.go}
              style={css`
                min-height: 50px;
                padding: 0;
                border: 0;
                border-bottom: 2.5px solid ${v.TR?.l};
                background: transparent;
                color: ${v.TR?.c};
                font:
                  400 17px Pretendard,
                  sans-serif;
              `}
            >
              찾아 주세요
            </button>
            <button
              role="tab"
              aria-selected={v.TP?.on}
              onClick={v.TP?.go}
              style={css`
                min-height: 50px;
                padding: 0;
                border: 0;
                border-bottom: 2.5px solid ${v.TP?.l};
                background: transparent;
                color: ${v.TP?.c};
                font:
                  400 17px Pretendard,
                  sans-serif;
              `}
            >
              이야기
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
              gap: 24px;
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
            {v.isG ? (
              <>
                <section
                  aria-label="오늘의 한 판"
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 10px;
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
                      <span
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                          color: #7f452e;
                          line-height: 1.5;
                        `}
                      >
                        {v.gd}
                      </span>
                      <h2
                        style={css`
                          margin: 0;
                          font-size: 23px;
                          font-weight: 600;
                          letter-spacing: 0.01em;
                          line-height: 1.3;
                          letter-spacing: 0.01em;
                        `}
                      >
                        {v.g?.q}
                      </h2>
                    </div>
                    {v.past ? (
                      <button
                        onClick={v.toToday}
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
                        오늘의 한 판으로
                      </button>
                    ) : null}
                  </div>
                  {v.g?.B ? (
                    <div
                      style={css`
                        position: relative;
                        height: 218px;
                        display: flex;
                        gap: 4px;
                        border-radius: 18px;
                        overflow: hidden;
                      `}
                    >
                      {list(v.g?.o).map((o, i) => (
                        <Fragment key={i}>
                          <button
                            className="half"
                            aria-pressed={o.on}
                            onClick={o.pick}
                            style={css`
                              flex: ${o.w} 1 0;
                              min-width: 0;
                              height: 100%;
                              position: relative;
                              overflow: hidden;
                              padding: 0;
                              border: 0;
                              background: #3a2f28;
                              color: #fbf6ef;
                              font-family: Pretendard, sans-serif;
                            `}
                          >
                            {o.img ? (
                              <img
                                src={o.img}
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
                            <span
                              style={css`
                                position: absolute;
                                inset: 0;
                                background: #1b1511;
                                opacity: ${o.op};
                              `}
                            />
                            <span
                              style={css`
                                position: relative;
                                height: 100%;
                                display: flex;
                                flex-direction: column;
                                align-items: center;
                                justify-content: center;
                                gap: 6px;
                              `}
                            >
                              <b
                                style={css`
                                  font-size: 27px;
                                  font-weight: 700;
                                  letter-spacing: 0;
                                `}
                              >
                                {o.t}
                              </b>
                              {o.did ? (
                                <span
                                  style={css`
                                    font-size: 20px;
                                    font-weight: 700;
                                  `}
                                >
                                  {o.pc}
                                </span>
                              ) : null}
                              {o.on ? (
                                <span
                                  style={css`
                                    padding: 5px 11px;
                                    border-radius: 9px;
                                    background: #f9f3eb;
                                    color: #241f1a;
                                    font-size: 15px;
                                    font-weight: 700;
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
                                    stroke="#241f1a"
                                    strokeWidth="2.6"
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
                                  내 선택
                                </span>
                              ) : null}
                            </span>
                          </button>
                        </Fragment>
                      ))}
                      {v.vs ? (
                        <span
                          aria-hidden="true"
                          style={css`
                            position: absolute;
                            left: 50%;
                            top: 50%;
                            transform: translate(-50%, -50%);
                            width: 58px;
                            height: 58px;
                            border-radius: 50%;
                            background: #f9f3eb;
                            color: #241f1a;
                            display: grid;
                            place-items: center;
                            font-size: 20px;
                            font-weight: 700;
                          `}
                        >
                          vs
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                  {v.g?.Q ? (
                    <div
                      style={css`
                        display: flex;
                        flex-direction: column;
                        gap: 10px;
                      `}
                    >
                      {list(v.g?.o).map((o, i) => (
                        <Fragment key={i}>
                          <button
                            aria-pressed={o.on}
                            onClick={o.pick}
                            style={css`
                              letter-spacing: 0;
                              position: relative;
                              overflow: hidden;
                              min-height: 56px;
                              padding: 0 18px;
                              border: 1.5px solid ${o.bd};
                              border-radius: 999px;
                              background: #f9f3eb;
                              color: #241f1a;
                              font:
                                400 18px Pretendard,
                                sans-serif;
                            `}
                          >
                            <span
                              className="bar"
                              style={css`
                                position: absolute;
                                left: 0;
                                top: 0;
                                bottom: 0;
                                width: ${o.bar};
                                background: ${o.bbg};
                              `}
                            />
                            <span
                              style={css`
                                position: relative;
                                display: flex;
                                align-items: center;
                                gap: 8px;
                              `}
                            >
                              <span
                                style={css`
                                  flex: 1;
                                  text-align: left;
                                `}
                              >
                                {o.t}
                              </span>
                              {o.ok ? (
                                <span
                                  style={css`
                                    color: #3d6146;
                                    display: inline-flex;
                                    gap: 4px;
                                    align-items: center;
                                  `}
                                >
                                  <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#3d6146"
                                    strokeWidth="2.6"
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
                                  정답
                                </span>
                              ) : null}
                              {o.no ? (
                                <span
                                  style={css`
                                    color: #9a3b24;
                                  `}
                                >
                                  내 답
                                </span>
                              ) : null}
                              {o.did ? <span>{o.pc}</span> : null}
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  ) : null}
                  {v.g?.did ? (
                    <p
                      role="status"
                      className="pop"
                      style={css`
                        margin: 0;
                        font-size: 18px;
                        font-weight: 400;
                      `}
                    >
                      {v.g?.res}
                    </p>
                  ) : null}
                  {v.g?.nearOn ? (
                    <div
                      className="pop"
                      style={css`
                        display: flex;
                        flex-direction: column;
                        gap: 12px;
                      `}
                    >
                      <b
                        style={css`
                          font-size: 18px;
                        `}
                      >
                        {v.g?.nearT}
                      </b>
                      <div
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 12px;
                        `}
                      >
                        {list(v.g?.near).map((p, i) => (
                          <Fragment key={i}>
                            <div
                              style={css`
                                flex: 1 1 100%;
                                max-width: none;
                                min-width: 0;
                                display: flex;
                                align-items: center;
                                gap: 4px;
                                padding: 8px 6px 8px 8px;
                                border: 1px solid #d8cabb;
                                border-radius: 18px;
                                background: rgba(255, 251, 245, 0.42);
                              `}
                            >
                              <a
                                href="#/place"
                                onClick={p.open}
                                style={css`
                                  flex: 1;
                                  min-width: 0;
                                  display: flex;
                                  align-items: center;
                                  gap: 12px;
                                `}
                              >
                                <span
                                  style={css`
                                    position: relative;
                                    display: grid;
                                    place-items: center;
                                    flex: none;
                                    width: 62px;
                                    height: 54px;
                                    border-radius: 12px;
                                    overflow: hidden;
                                    background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                                    color: #5a4e44;
                                  `}
                                >
                                  {p.no ? <Icon name="map-pin" size={18} /> : null}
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
                                <div
                                  style={css`
                                    display: flex;
                                    flex-direction: column;
                                    gap: 0px;
                                    min-width: 0;
                                    flex: 1;
                                  `}
                                >
                                  <span
                                    style={css`
                                      font-size: 17px;
                                      font-weight: 700;
                                      color: #241f1a;
                                      line-height: 1.5;
                                      overflow: hidden;
                                      text-overflow: ellipsis;
                                      white-space: nowrap;
                                    `}
                                  >
                                    {p.t}
                                  </span>
                                  <span
                                    style={css`
                                      font-size: 15px;
                                      font-weight: 400;
                                      color: #51463d;
                                      line-height: 1.5;
                                    `}
                                  >
                                    {p.ad}
                                  </span>
                                </div>
                              </a>
                              <button
                                aria-label={p.sl2}
                                onClick={p.save}
                                style={css`
                                  width: 44px;
                                  height: 44px;
                                  flex: none;
                                  padding: 0;
                                  border: 0;
                                  background: transparent;
                                  color: #241f1a;
                                  display: grid;
                                  place-items: center;
                                `}
                              >
                                {p.sv ? (
                                  <svg
                                    width="21"
                                    height="21"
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
                                {p.nsv ? <Icon name="bookmark" size={21} /> : null}
                              </button>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 16px;
                      justify-content: space-between;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 500;
                        color: #51463d;
                        line-height: 1.5;
                      `}
                    >
                      {v.g?.sum}
                    </span>
                    <a
                      href="#/post"
                      onClick={v.g?.open}
                      style={css`
                        min-height: 44px;
                        display: inline-flex;
                        align-items: center;
                        gap: 7px;
                        font-size: 16px;
                        font-weight: 400;
                      `}
                    >
                      <Icon name="message-circle" size={18} />
                      <span>
                        {'댓글 '}
                        {v.g?.cm}개
                      </span>
                    </a>
                  </div>
                </section>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    min-width: 0;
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
                    지난 한 판
                  </h2>
                  <div>
                    {list(v.old).map((x, i) => (
                      <Fragment key={i}>
                        <button
                          onClick={x.go}
                          style={css`
                            width: 100%;
                            min-height: 62px;
                            padding: 8px 0;
                            border: 0;
                            border-bottom: 1px solid #d8cabb;
                            background: transparent;
                            color: #241f1a;
                            text-align: left;
                            font-family: Pretendard, sans-serif;
                            display: flex;
                            align-items: center;
                            gap: 10px;
                          `}
                        >
                          <span
                            style={css`
                              flex: 1;
                              min-width: 0;
                              display: flex;
                              flex-direction: column;
                              gap: 2px;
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
                              {x.q}
                            </span>
                            <span
                              style={css`
                                font-size: 15px;
                                font-weight: 400;
                                color: #51463d;
                                line-height: 1.5;
                              `}
                            >
                              {x.b}
                            </span>
                          </span>
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#8b7c6e"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            style={css`
                              flex: none;
                              display: block;
                            `}
                          >
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </button>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
            {v.isR ? (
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
                    align-items: center;
                    gap: 16px;
                    flex-wrap: wrap;
                    justify-content: space-between;
                  `}
                >
                  <div
                    style={css`
                      flex: 1 1 260px;
                    `}
                  >
                    <p
                      style={css`
                        margin: 0;
                        font-size: 16px;
                        color: #4a3e35;
                        line-height: 1.6;
                      `}
                    >
                      표가 열 개 모이면 운영에서 자료를 찾아 확인하고, 맞으면 지도에 올려요. 올라간 장소에는 찾은 사람의
                      이름이 남아요.
                    </p>
                  </div>
                  {v.nfo ? (
                    <button
                      onClick={v.foGo}
                      style={css`
                        letter-spacing: 0;
                        min-height: 44px;
                        padding: 0 14px;
                        border: 1px solid #bfae9d;
                        border-radius: 999px;
                        background: #241f1a;
                        color: #fbf6ef;
                        font:
                          400 16px Pretendard,
                          sans-serif;
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        gap: 7px;
                        border-color: #241f1a;
                      `}
                    >
                      <Icon name="plus" size={18} />
                      장면 올리기
                    </button>
                  ) : null}
                </div>
                {v.fo ? (
                  <div
                    style={css`
                      padding: 20px;
                      border-radius: 18px;
                      background: rgba(190, 170, 150, 0.2);
                      display: flex;
                      flex-direction: column;
                      gap: 14px;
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
                        htmlFor="caapp"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        어떤 작품인가요?
                      </label>
                      <input
                        id="caapp"
                        type="text"
                        maxLength="200"
                        autoComplete="off"
                        value={v.rt}
                        onChange={v.setRt}
                        placeholder="예: 갯마을 차차차"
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
                        flex-direction: column;
                        gap: 7px;
                        min-width: 0;
                      `}
                    >
                      <label
                        htmlFor="cbapp"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        기억나는 장면
                      </label>
                      <input
                        id="cbapp"
                        type="text"
                        maxLength="200"
                        autoComplete="off"
                        value={v.rs}
                        onChange={v.setRs}
                        placeholder="예: 두 사람이 뛰어가던 터널"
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
                        flex-direction: column;
                        gap: 7px;
                        min-width: 0;
                      `}
                    >
                      <label
                        htmlFor="ccapp"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        몇 화였나요? (선택)
                      </label>
                      <input
                        id="ccapp"
                        type="text"
                        maxLength="200"
                        autoComplete="off"
                        value={v.re}
                        onChange={v.setRe}
                        placeholder="몰라도 돼요"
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
                        onClick={v.send}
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
                        올리기
                      </button>
                      <button
                        onClick={v.foGo}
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
                <div>
                  {list(v.rq).map((r, i) => (
                    <Fragment key={i}>
                      <article
                        style={css`
                          display: flex;
                          gap: 16px;
                          padding: 18px 0 8px;
                          border-bottom: 1px solid #d8cabb;
                        `}
                      >
                        <button
                          aria-pressed={r.on}
                          aria-label={r.vl}
                          onClick={r.vote}
                          style={css`
                            width: 60px;
                            min-height: 66px;
                            flex: none;
                            padding: 0;
                            border: 1px solid ${r.vd};
                            border-radius: 12px;
                            background: ${r.vb};
                            color: ${r.vc};
                            font:
                              400 19px Pretendard,
                              sans-serif;
                            display: flex;
                            flex-direction: column;
                            align-items: center;
                            justify-content: center;
                            gap: 1px;
                          `}
                        >
                          <Icon name="chevron-up" size={20} stroke={2.4} />
                          <span>{r.n}</span>
                        </button>
                        <div
                          style={css`
                            flex: 1;
                            min-width: 0;
                            display: flex;
                            flex-direction: column;
                            gap: 5px;
                          `}
                        >
                          <a
                            href="#/post"
                            onClick={r.open}
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 3px;
                            `}
                          >
                            <span
                              style={css`
                                font-size: 19px;
                                font-weight: 700;
                                color: #241f1a;
                                line-height: 1.5;
                                line-height: 1.4;
                              `}
                            >
                              {r.sc}
                            </span>
                            <span
                              style={css`
                                font-size: 16px;
                                font-weight: 500;
                                color: #4a3e35;
                                line-height: 1.5;
                              `}
                            >
                              {r.t}
                            </span>
                          </a>
                          <div
                            style={css`
                              display: flex;
                              align-items: center;
                              gap: 10px;
                              flex-wrap: wrap;
                            `}
                          >
                            <span
                              style={css`
                                flex: 0 1 150px;
                                height: 6px;
                                border-radius: 3px;
                                background: #d8cabb;
                                overflow: hidden;
                              `}
                            >
                              <i
                                className="bar"
                                style={css`
                                  display: block;
                                  height: 100%;
                                  width: ${r.bar};
                                  background: ${r.bc};
                                `}
                              />
                            </span>
                            <span
                              style={css`
                                font-size: 15px;
                                font-weight: 400;
                                color: ${r.sc2};
                              `}
                            >
                              {r.st}
                            </span>
                          </div>
                          <div
                            style={css`
                              display: flex;
                              align-items: center;
                              gap: 12px;
                              justify-content: space-between;
                            `}
                          >
                            <span
                              style={css`
                                font-size: 15px;
                                font-weight: 400;
                                color: #51463d;
                                line-height: 1.5;
                              `}
                            >
                              {r.w}
                            </span>
                            <a
                              href="#/post"
                              onClick={r.open}
                              style={css`
                                min-height: 44px;
                                display: inline-flex;
                                align-items: center;
                                gap: 7px;
                                font-size: 16px;
                                font-weight: 400;
                              `}
                            >
                              <Icon name="message-circle" size={18} />
                              <span>
                                {'댓글 '}
                                {r.cm}개
                              </span>
                            </a>
                          </div>
                        </div>
                      </article>
                    </Fragment>
                  ))}
                  {v.Prq?.on ? (
                    <div
                      data-pg="rq"
                      role="navigation"
                      aria-label="쪽 넘기기"
                      style={css`
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 4px;
                        padding-top: 14px;
                      `}
                    >
                      <button
                        aria-label="앞 쪽"
                        onClick={v.Prq?.prev}
                        style={css`
                          width: 40px;
                          opacity: ${v.Prq?.po};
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
                      {list(v.Prq?.ps).map((g, i) => (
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
                        onClick={v.Prq?.next}
                        style={css`
                          width: 40px;
                          opacity: ${v.Prq?.no};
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
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    min-width: 0;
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
                    커뮤니티가 찾은 촬영지
                  </h2>
                  <div>
                    {list(v.fd).map((p, i) => (
                      <Fragment key={i}>
                        <a
                          href="#/place"
                          onClick={p.open}
                          style={css`
                            min-height: 74px;
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            border-bottom: 1px solid #d8cabb;
                          `}
                        >
                          <span
                            style={css`
                              position: relative;
                              display: grid;
                              place-items: center;
                              flex: none;
                              width: 56px;
                              height: 56px;
                              border-radius: 12px;
                              overflow: hidden;
                              background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                              color: #5a4e44;
                            `}
                          >
                            {p.no ? <Icon name="map-pin" size={18} /> : null}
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
                          <div
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 1px;
                              min-width: 0;
                              flex: 1;
                            `}
                          >
                            <span
                              style={css`
                                font-size: 17px;
                                font-weight: 700;
                                color: #241f1a;
                                line-height: 1.5;
                              `}
                            >
                              {p.t}
                            </span>
                            <span
                              style={css`
                                font-size: 15px;
                                color: #51463d;
                              `}
                            >
                              <b
                                style={css`
                                  font-weight: 400;
                                  color: #7f452e;
                                `}
                              >
                                {p.by}
                              </b>
                              님이 찾았어요
                            </span>
                          </div>
                        </a>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
            {v.isP ? (
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 6px;
                  min-width: 0;
                `}
              >
                <div
                  style={css`
                    padding: 18px;
                    border-radius: 18px;
                    background: rgba(190, 170, 150, 0.2);
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                  `}
                >
                  <textarea
                    id="ptapp"
                    aria-label="이야기 쓰기"
                    maxLength="500"
                    value={v.px}
                    onChange={v.setPx}
                    placeholder="촬영지에서 있었던 일이나 좋아하는 장면을 나눠 주세요"
                    style={css`
                      width: 100%;
                      box-sizing: border-box;
                      min-height: 84px;
                      padding: 12px 14px;
                      border: 1px solid #bfae9d;
                      border-radius: 14px;
                      resize: vertical;
                      background: transparent;
                      color: #241f1a;
                      font:
                        400 17px/1.55 Pretendard,
                        sans-serif;
                    `}
                  />
                  {v.poOn ? (
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 8px;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                          color: #241f1a;
                          line-height: 1.5;
                        `}
                      >
                        {v.poT}
                      </span>
                      <button
                        onClick={v.poX}
                        style={css`
                          min-width: 44px;
                          min-height: 44px;
                          padding: 0 4px;
                          border: 0;
                          background: transparent;
                          color: #51463d;
                          font:
                            400 16px Pretendard,
                            sans-serif;
                          display: inline-flex;
                          align-items: center;
                          justify-content: center;
                          gap: 6px;
                        `}
                      >
                        빼기
                      </button>
                    </div>
                  ) : null}
                  {v.poS ? (
                    <>
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 7px;
                          min-width: 0;
                        `}
                      >
                        <label
                          htmlFor="pqapp"
                          style={css`
                            font-size: 16px;
                            font-weight: 400;
                          `}
                        >
                          어느 촬영지인가요?
                        </label>
                        <input
                          id="pqapp"
                          type="text"
                          maxLength="200"
                          autoComplete="off"
                          value={v.pq}
                          onChange={v.setPq}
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
                      <div
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                        `}
                      >
                        {list(v.pf).map((o, i) => (
                          <Fragment key={i}>
                            <button
                              onClick={o.pick}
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
                              {o.t}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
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
                      align-items: center;
                      gap: 8px;
                      justify-content: space-between;
                    `}
                  >
                    <button
                      onClick={v.poGo}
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
                      <Icon name="map-pin" size={18} />
                      촬영지 잇기
                    </button>
                    <button
                      onClick={v.sendP}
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
                      올리기
                    </button>
                  </div>
                </div>
                <div>
                  {list(v.ps).map((p, i) => (
                    <Fragment key={i}>
                      <article
                        style={css`
                          padding: 20px 0 8px;
                          border-bottom: 1px solid #d8cabb;
                          display: flex;
                          flex-direction: column;
                          gap: 10px;
                        `}
                      >
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 10px;
                          `}
                        >
                          <span
                            aria-hidden="true"
                            style={css`
                              width: 38px;
                              height: 38px;
                              flex: none;
                              border-radius: 50%;
                              background: ${p.bg};
                              color: ${p.fg};
                              display: grid;
                              place-items: center;
                              font-size: 15px;
                              font-weight: 700;
                            `}
                          >
                            {p.a}
                          </span>
                          <div
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 0px;
                              min-width: 0;
                            `}
                          >
                            <span
                              style={css`
                                font-size: 17px;
                                font-weight: 700;
                                color: #241f1a;
                                line-height: 1.5;
                              `}
                            >
                              {p.w}
                            </span>
                            <span
                              style={css`
                                font-size: 15px;
                                font-weight: 400;
                                color: #51463d;
                                line-height: 1.5;
                              `}
                            >
                              {p.at}
                            </span>
                          </div>
                        </div>
                        <a
                          href="#/post"
                          onClick={p.open}
                          style={css`
                            display: block;
                          `}
                        >
                          <span
                            style={css`
                              font-size: 18px;
                              font-weight: 400;
                              color: #3a2f28;
                              line-height: 1.5;
                              line-height: 1.65;
                            `}
                          >
                            {p.x}
                          </span>
                        </a>
                        {p.ph ? (
                          <img
                            src={p.img}
                            alt={`${p.pt} 사진`}
                            style={css`
                              display: block;
                              width: 100%;
                              max-width: 460px;
                              height: 200px;
                              object-fit: cover;
                              border-radius: 18px;
                            `}
                          />
                        ) : null}
                        {p.pl ? (
                          <a
                            href="#/place"
                            onClick={p.goP}
                            style={css`
                              letter-spacing: 0;
                              align-self: flex-start;
                              min-height: 44px;
                              box-sizing: border-box;
                              padding: 0 14px;
                              border-radius: 999px;
                              background: transparent;
                              border: 1px solid #b7a696;
                              font-size: 16px;
                              font-weight: 400;
                              display: inline-flex;
                              align-items: center;
                              gap: 6px;
                            `}
                          >
                            <Icon name="map-pin" size={16} />
                            {p.pt}
                          </a>
                        ) : null}
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 18px;
                          `}
                        >
                          <button
                            aria-label={p.ll}
                            onClick={p.lk}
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
                              gap: 7px;
                            `}
                          >
                            <svg
                              width="19"
                              height="19"
                              viewBox="0 0 24 24"
                              fill={p.lf}
                              stroke={p.lc}
                              strokeWidth="1.8"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7z" />
                            </svg>
                            {p.like}
                          </button>
                          <a
                            href="#/post"
                            onClick={p.open}
                            style={css`
                              min-height: 44px;
                              display: inline-flex;
                              align-items: center;
                              gap: 7px;
                              font-size: 16px;
                              font-weight: 400;
                            `}
                          >
                            <Icon name="message-circle" size={18} />
                            <span>
                              {'댓글 '}
                              {p.cm}개
                            </span>
                          </a>
                        </div>
                      </article>
                    </Fragment>
                  ))}
                  {v.Pps?.on ? (
                    <div
                      data-pg="ps"
                      role="navigation"
                      aria-label="쪽 넘기기"
                      style={css`
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 4px;
                        padding-top: 14px;
                      `}
                    >
                      <button
                        aria-label="앞 쪽"
                        onClick={v.Pps?.prev}
                        style={css`
                          width: 40px;
                          opacity: ${v.Pps?.po};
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
                      {list(v.Pps?.ps).map((g, i) => (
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
                        onClick={v.Pps?.next}
                        style={css`
                          width: 40px;
                          opacity: ${v.Pps?.no};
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
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <TabBar on={3} />
      </div>
    );
  }
}
