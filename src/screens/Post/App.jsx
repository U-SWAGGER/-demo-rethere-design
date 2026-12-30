import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import { css, list } from '../../lib/view.js';
import PostLogic from './logic.js';

export default class PostApp extends PostLogic {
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
            href="#/community"
            onClick={v.back}
            aria-label="뒤로"
            style={css`
              width: 44px;
              height: 44px;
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
            {v.ttl}
          </h1>
          <div
            style={css`
              min-width: 44px;
              display: flex;
              justify-content: flex-end;
            `}
          />
        </div>
        <div
          style={css`
            flex: 1 0 auto;
            padding: 20px 20px 24px;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-direction: column;
              gap: 20px;
            `}
          >
            {v.G ? (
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
            ) : null}
            {v.Rq ? (
              <>
                <section
                  style={css`
                    display: flex;
                    gap: 18px;
                  `}
                >
                  <button
                    aria-pressed={v.r?.on}
                    aria-label={v.r?.vl}
                    onClick={v.r?.vote}
                    style={css`
                      width: 60px;
                      min-height: 66px;
                      flex: none;
                      padding: 0;
                      border: 1px solid ${v.r?.vd};
                      border-radius: 12px;
                      background: ${v.r?.vb};
                      color: ${v.r?.vc};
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
                    <span>{v.r?.n}</span>
                  </button>
                  <div
                    style={css`
                      flex: 1;
                      min-width: 0;
                      display: flex;
                      flex-direction: column;
                      gap: 8px;
                    `}
                  >
                    <h1
                      style={css`
                        margin: 0;
                        font-size: 22px;
                        font-weight: 700;
                        letter-spacing: 0.01em;
                        line-height: 1.3;
                      `}
                    >
                      {v.r?.sc}
                    </h1>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        flex-wrap: wrap;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 17px;
                          font-weight: 400;
                          color: #4a3e35;
                          line-height: 1.5;
                        `}
                      >
                        {v.r?.t}
                      </span>
                      {v.r?.ep ? (
                        <span
                          style={css`
                            font-size: 16px;
                            font-weight: 400;
                            color: #51463d;
                            line-height: 1.5;
                          `}
                        >
                          {v.r?.ep}
                        </span>
                      ) : null}
                      <span
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                          color: #51463d;
                          line-height: 1.5;
                        `}
                      >
                        {v.r?.w}
                      </span>
                    </div>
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
                            width: ${v.r?.bar};
                            background: ${v.r?.bc};
                          `}
                        />
                      </span>
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 400;
                          color: ${v.r?.sc2};
                        `}
                      >
                        {v.r?.st}
                      </span>
                    </div>
                  </div>
                </section>
                <div
                  style={css`
                    padding: 16px 18px;
                    border-radius: 18px;
                    background: rgba(190, 170, 150, 0.2);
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
              </>
            ) : null}
            {v.Po ? (
              <section
                style={css`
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
                        width: 44px;
                        height: 44px;
                        flex: none;
                        border-radius: 50%;
                        background: ${v.p?.bg};
                        color: ${v.p?.fg};
                        display: grid;
                        place-items: center;
                        font-size: 17px;
                        font-weight: 700;
                      `}
                    >
                      {v.p?.a}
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
                          font-size: 18px;
                          font-weight: 700;
                          color: #241f1a;
                          line-height: 1.5;
                        `}
                      >
                        {v.p?.w}
                      </span>
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 400;
                          color: #51463d;
                          line-height: 1.5;
                        `}
                      >
                        {v.p?.at}
                      </span>
                    </div>
                  </div>
                  <button
                    aria-label="지우기나 신고"
                    onClick={v.p?.mnGo}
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
                    <svg
                      width="20"
                      height="20"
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
                      <circle cx="12" cy="12" r="1" />
                      <circle cx="19" cy="12" r="1" />
                      <circle cx="5" cy="12" r="1" />
                    </svg>
                  </button>
                </div>
                {v.p?.mineOn ? (
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 8px;
                    `}
                  >
                    <button
                      onClick={v.p?.del}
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
                    <button
                      onClick={v.p?.mnGo}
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
                      취소
                    </button>
                  </div>
                ) : null}
                {v.p?.othOn ? (
                  <div
                    style={css`
                      display: flex;
                      flex-wrap: wrap;
                      align-items: center;
                      gap: 8px;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 400;
                        color: #241f1a;
                      `}
                    >
                      신고하는 까닭
                    </span>
                    {list(v.p?.rs).map((q, i) => (
                      <Fragment key={i}>
                        <button
                          onClick={q.go}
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
                          {q.t}
                        </button>
                      </Fragment>
                    ))}
                    <button
                      onClick={v.p?.mnGo}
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
                        border-color: transparent;
                      `}
                    >
                      취소
                    </button>
                  </div>
                ) : null}
                <span
                  style={css`
                    font-size: 19px;
                    font-weight: 400;
                    color: #3a2f28;
                    line-height: 1.5;
                    line-height: 1.7;
                  `}
                >
                  {v.p?.x}
                </span>
                {v.p?.ph ? (
                  <img
                    src={v.p?.img}
                    alt={`${v.p?.pt} 사진`}
                    style={css`
                      display: block;
                      width: 100%;
                      height: 230px;
                      object-fit: cover;
                      border-radius: 18px;
                    `}
                  />
                ) : null}
                {v.p?.pl ? (
                  <a
                    href="#/place"
                    onClick={v.p?.goP}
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
                    {v.p?.pt}
                  </a>
                ) : null}
                <div>
                  <button
                    aria-label={v.p?.ll}
                    onClick={v.p?.lk}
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
                      fill={v.p?.lf}
                      stroke={v.p?.lc}
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.500 3c-1.800 0-3 .5-4.500 2-1.500-1.500-2.700-2-4.500-2A5.500 5.500 0 0 0 2 8.500c0 2.300 1.500 4 3 5.500l7 7z" />
                    </svg>
                    {v.p?.like}
                  </button>
                </div>
              </section>
            ) : null}
            {v.gone ? (
              <p
                style={css`
                  margin: 0;
                  padding: 40px 0;
                  text-align: center;
                  font-size: 18px;
                `}
              >
                지워졌거나 이미 처리된 글이에요.
              </p>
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
            {v.live ? (
              <section
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 18px;
                  border-top: 1px solid #d8cabb;
                  padding-top: 20px;
                `}
              >
                <h2
                  style={css`
                    margin: 0;
                    font-size: 19px;
                    font-weight: 600;
                    letter-spacing: 0.01em;
                    line-height: 1.3;
                  `}
                >
                  {v.ct}
                </h2>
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
                    flex-direction: column;
                    gap: 22px;
                  `}
                >
                  {list(v.cs).map((c, i) => (
                    <Fragment key={i}>
                      <div
                        style={css`
                          display: flex;
                          gap: 12px;
                        `}
                      >
                        <span
                          aria-hidden="true"
                          style={css`
                            width: 38px;
                            height: 38px;
                            flex: none;
                            border-radius: 50%;
                            background: ${c.bg};
                            color: ${c.fg};
                            display: grid;
                            place-items: center;
                            font-size: 15px;
                            font-weight: 700;
                          `}
                        >
                          {c.a}
                        </span>
                        <div
                          style={css`
                            flex: 1;
                            min-width: 0;
                            display: flex;
                            flex-direction: column;
                            gap: 3px;
                          `}
                        >
                          <div
                            style={css`
                              display: flex;
                              align-items: center;
                              gap: 8px;
                              justify-content: space-between;
                              margin: -10px 0;
                            `}
                          >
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
                                  font-weight: 700;
                                  color: #241f1a;
                                  line-height: 1.5;
                                `}
                              >
                                {c.w}
                              </span>
                              <span
                                style={css`
                                  font-size: 15px;
                                  font-weight: 400;
                                  color: #51463d;
                                  line-height: 1.5;
                                `}
                              >
                                {c.at}
                              </span>
                            </div>
                            <button
                              aria-label="지우기나 신고"
                              onClick={c.mnGo}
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
                                <circle cx="12" cy="12" r="1" />
                                <circle cx="19" cy="12" r="1" />
                                <circle cx="5" cy="12" r="1" />
                              </svg>
                            </button>
                          </div>
                          <span
                            style={css`
                              font-size: 17px;
                              font-weight: 400;
                              color: #3a2f28;
                              line-height: 1.5;
                              line-height: 1.6;
                              overflow-wrap: anywhere;
                            `}
                          >
                            {c.x}
                          </span>
                          {c.mineOn ? (
                            <div
                              style={css`
                                display: flex;
                                align-items: center;
                                gap: 8px;
                              `}
                            >
                              <button
                                onClick={c.del}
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
                              <button
                                onClick={c.mnGo}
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
                                취소
                              </button>
                            </div>
                          ) : null}
                          {c.othOn ? (
                            <div
                              style={css`
                                display: flex;
                                flex-wrap: wrap;
                                align-items: center;
                                gap: 8px;
                              `}
                            >
                              <span
                                style={css`
                                  font-size: 16px;
                                  font-weight: 400;
                                  color: #241f1a;
                                `}
                              >
                                신고하는 까닭
                              </span>
                              {list(c.rs).map((q, k) => (
                                <Fragment key={k}>
                                  <button
                                    onClick={q.go}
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
                                    {q.t}
                                  </button>
                                </Fragment>
                              ))}
                              <button
                                onClick={c.mnGo}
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
                                  border-color: transparent;
                                `}
                              >
                                취소
                              </button>
                            </div>
                          ) : null}
                          <div
                            style={css`
                              display: flex;
                              align-items: center;
                              gap: 14px;
                            `}
                          >
                            <button
                              onClick={c.rpGo}
                              style={css`
                                min-width: 44px;
                                min-height: 44px;
                                padding: 0 4px;
                                border: 0;
                                background: transparent;
                                color: #4a3e35;
                                font:
                                  400 16px Pretendard,
                                  sans-serif;
                                display: inline-flex;
                                align-items: center;
                                justify-content: center;
                                gap: 6px;
                                padding: 0;
                              `}
                            >
                              답글 쓰기
                            </button>
                            {c.th ? (
                              <button
                                onClick={c.thGo}
                                style={css`
                                  min-width: 44px;
                                  min-height: 44px;
                                  padding: 0 4px;
                                  border: 0;
                                  background: transparent;
                                  color: #7f452e;
                                  font:
                                    400 16px Pretendard,
                                    sans-serif;
                                  display: inline-flex;
                                  align-items: center;
                                  justify-content: center;
                                  gap: 6px;
                                `}
                              >
                                {c.thT}
                              </button>
                            ) : null}
                          </div>
                          <div
                            style={css`
                              display: flex;
                              flex-direction: column;
                              gap: 16px;
                              padding-left: 16px;
                              border-left: 2px solid #d8cabb;
                            `}
                          >
                            {list(c.rl).map((r, k) => (
                              <Fragment key={k}>
                                <div
                                  style={css`
                                    display: flex;
                                    gap: 12px;
                                  `}
                                >
                                  <span
                                    aria-hidden="true"
                                    style={css`
                                      width: 32px;
                                      height: 32px;
                                      flex: none;
                                      border-radius: 50%;
                                      background: ${r.bg};
                                      color: ${r.fg};
                                      display: grid;
                                      place-items: center;
                                      font-size: 13px;
                                      font-weight: 700;
                                    `}
                                  >
                                    {r.a}
                                  </span>
                                  <div
                                    style={css`
                                      flex: 1;
                                      min-width: 0;
                                      display: flex;
                                      flex-direction: column;
                                      gap: 3px;
                                    `}
                                  >
                                    <div
                                      style={css`
                                        display: flex;
                                        align-items: center;
                                        gap: 8px;
                                        justify-content: space-between;
                                        margin: -10px 0;
                                      `}
                                    >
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
                                            font-weight: 700;
                                            color: #241f1a;
                                            line-height: 1.5;
                                          `}
                                        >
                                          {r.w}
                                        </span>
                                        <span
                                          style={css`
                                            font-size: 15px;
                                            font-weight: 400;
                                            color: #51463d;
                                            line-height: 1.5;
                                          `}
                                        >
                                          {r.at}
                                        </span>
                                      </div>
                                      <button
                                        aria-label="지우기나 신고"
                                        onClick={r.mnGo}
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
                                          <circle cx="12" cy="12" r="1" />
                                          <circle cx="19" cy="12" r="1" />
                                          <circle cx="5" cy="12" r="1" />
                                        </svg>
                                      </button>
                                    </div>
                                    <span
                                      style={css`
                                        font-size: 17px;
                                        font-weight: 400;
                                        color: #3a2f28;
                                        line-height: 1.5;
                                        line-height: 1.6;
                                        overflow-wrap: anywhere;
                                      `}
                                    >
                                      {r.x}
                                    </span>
                                    {r.mineOn ? (
                                      <div
                                        style={css`
                                          display: flex;
                                          align-items: center;
                                          gap: 8px;
                                        `}
                                      >
                                        <button
                                          onClick={r.del}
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
                                        <button
                                          onClick={r.mnGo}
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
                                          취소
                                        </button>
                                      </div>
                                    ) : null}
                                    {r.othOn ? (
                                      <div
                                        style={css`
                                          display: flex;
                                          flex-wrap: wrap;
                                          align-items: center;
                                          gap: 8px;
                                        `}
                                      >
                                        <span
                                          style={css`
                                            font-size: 16px;
                                            font-weight: 400;
                                            color: #241f1a;
                                          `}
                                        >
                                          신고하는 까닭
                                        </span>
                                        {list(r.rs).map((q, n) => (
                                          <Fragment key={n}>
                                            <button
                                              onClick={q.go}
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
                                              {q.t}
                                            </button>
                                          </Fragment>
                                        ))}
                                        <button
                                          onClick={r.mnGo}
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
                                            border-color: transparent;
                                          `}
                                        >
                                          취소
                                        </button>
                                      </div>
                                    ) : null}
                                  </div>
                                </div>
                              </Fragment>
                            ))}
                          </div>
                          {c.rpOn ? (
                            <form
                              onSubmit={c.sendR}
                              style={css`
                                display: flex;
                                gap: 8px;
                                margin: 10px 0 0;
                              `}
                            >
                              <input
                                id="rxa"
                                aria-label="답글"
                                maxLength="300"
                                autoComplete="off"
                                value={v.rx}
                                onChange={v.setRx}
                                placeholder="답글 쓰기"
                                style={css`
                                  flex: 1;
                                  min-width: 0;
                                  min-height: 48px;
                                  box-sizing: border-box;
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
                              <button
                                type="submit"
                                style={css`
                                  letter-spacing: 0;
                                  min-height: 48px;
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
                                등록
                              </button>
                            </form>
                          ) : null}
                        </div>
                      </div>
                    </Fragment>
                  ))}
                  {v.Pcs?.on ? (
                    <div
                      data-pg="cs"
                      role="navigation"
                      aria-label="쪽 넘기기"
                      style={css`
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 4px;
                      `}
                    >
                      <button
                        aria-label="앞 쪽"
                        onClick={v.Pcs?.prev}
                        style={css`
                          width: 40px;
                          opacity: ${v.Pcs?.po};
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
                      {list(v.Pcs?.ps).map((g, i) => (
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
                        onClick={v.Pcs?.next}
                        style={css`
                          width: 40px;
                          opacity: ${v.Pcs?.no};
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
                        padding: 26px 0;
                        text-align: center;
                        font-size: 17px;
                        color: #51463d;
                      `}
                    >
                      아직 댓글이 없어요. 첫 댓글을 남겨 주세요.
                    </p>
                  ) : null}
                </div>
              </section>
            ) : null}
          </div>
        </div>
        <div
          style={css`
            position: sticky;
            bottom: 0;
            z-index: 10;
            flex: none;
            padding: 10px 16px 24px;
            border-top: 1px solid #d8cabb;
            background: #f5ede4;
          `}
        >
          <form
            onSubmit={v.sendC}
            style={css`
              display: flex;
              gap: 8px;
              margin: 0;
            `}
          >
            <input
              id="cxa"
              aria-label="댓글"
              maxLength="300"
              autoComplete="off"
              value={v.cx}
              onChange={v.setCx}
              placeholder="댓글 쓰기"
              style={css`
                flex: 1;
                min-width: 0;
                min-height: 48px;
                box-sizing: border-box;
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
            <button
              type="submit"
              style={css`
                letter-spacing: 0;
                min-height: 48px;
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
              등록
            </button>
          </form>
        </div>
      </div>
    );
  }
}
