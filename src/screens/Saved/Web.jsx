import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { css, list } from '../../lib/view.js';
import SavedLogic from './logic.js';

export default class SavedWeb extends SavedLogic {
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
        <SiteHeader nav={v.nav} active="saved" />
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
                저장한 곳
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
            <button
              onClick={v.nwGo}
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
                display: inline-flex;
                align-items: center;
                gap: 6px;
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
                <path d="M5 12h14" />
                <path d="M12 5v14" />
              </svg>
              새 목록
            </button>
          </div>
          {v.nw ? (
            <div
              style={css`
                padding: 18px 20px;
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
                  htmlFor="ln"
                  style={css`
                    font-size: 16px;
                    font-weight: 400;
                  `}
                >
                  새 목록 이름
                </label>
                <input
                  id="ln"
                  type="text"
                  maxLength="20"
                  autoComplete="off"
                  value={v.nm}
                  onChange={v.setNm}
                  placeholder="예: 봄에 갈 곳"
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
                  onClick={v.mk}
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
                  만들기
                </button>
                <button
                  onClick={v.nwGo}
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
              display: flex;
              flex-wrap: wrap;
              gap: 14px;
            `}
          >
            {list(v.ls).map((l, i) => (
              <Fragment key={i}>
                <button
                  aria-pressed={l.on}
                  onClick={l.pick}
                  style={css`
                    flex: 1 1 220px;
                    max-width: 390px;
                    min-width: 0;
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    padding: 12px;
                    border: 1px solid ${l.bd};
                    border-radius: 14px;
                    background: #f9f3eb;
                    color: #241f1a;
                    text-align: left;
                    font-family: Pretendard, sans-serif;
                  `}
                >
                  <span
                    style={css`
                      display: grid;
                      grid-template-columns: 1fr 1fr;
                      gap: 2px;
                      width: 68px;
                      height: 68px;
                      border-radius: 12px;
                      overflow: hidden;
                      flex: none;
                    `}
                  >
                    {list(l.im).map((q, k) => (
                      <Fragment key={k}>
                        <i
                          style={css`
                            display: block;
                            background: #dfd2c4;
                          `}
                        >
                          {q.img ? (
                            <img
                              src={q.img}
                              alt=""
                              style={css`
                                display: block;
                                width: 33px;
                                height: 33px;
                                object-fit: cover;
                              `}
                            />
                          ) : null}
                        </i>
                      </Fragment>
                    ))}
                  </span>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 2px;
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
                      {l.n}
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                        line-height: 1.5;
                      `}
                    >
                      {l.c2}
                    </span>
                  </div>
                </button>
              </Fragment>
            ))}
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
          {v.own ? (
            <div
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
              `}
            >
              {v.adOn ? (
                <button
                  onClick={v.adGo}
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
                  <Icon name="plus" size={18} />
                  저장한 곳 넣기
                </button>
              ) : null}
              <button
                onClick={v.del}
                style={css`
                  min-width: 44px;
                  min-height: 44px;
                  padding: 0 4px;
                  border: 0;
                  background: transparent;
                  color: #9a3b24;
                  font:
                    400 16px Pretendard,
                    sans-serif;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  gap: 6px;
                `}
              >
                목록 지우기
              </button>
            </div>
          ) : null}
          {v.add ? (
            <div
              role="group"
              aria-label="넣을 곳"
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
              `}
            >
              {list(v.ads).map((o, i) => (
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
          <div
            style={css`
              display: flex;
              gap: 20px;
              align-items: flex-start;
              flex-wrap: wrap;
            `}
          >
            {list(v.cols).map((c, i) => (
              <Fragment key={i}>
                <div
                  style={css`
                    flex: 1 1 220px;
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                  `}
                >
                  {list(c.it).map((p, k) => (
                    <Fragment key={k}>
                      <div
                        style={css`
                          position: relative;
                          display: flex;
                          flex-direction: column;
                          gap: 8px;
                        `}
                      >
                        <a
                          href="#/place"
                          onClick={p.open}
                          style={css`
                            font-family: Pretendard, sans-serif;
                            letter-spacing: -0.005em;
                            display: flex;
                            flex-direction: column;
                            gap: 8px;
                          `}
                        >
                          <span
                            style={css`
                              position: relative;
                              display: grid;
                              place-items: center;
                              flex: none;
                              width: 100%;
                              height: ${p.hh};
                              border-radius: 18px;
                              overflow: hidden;
                              background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                              color: #5a4e44;
                            `}
                          >
                            {p.no ? <Icon name="map-pin" size={30} /> : null}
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
                              gap: 2px;
                              min-width: 0;
                              padding: 0 2px 6px;
                            `}
                          >
                            <div
                              style={css`
                                display: flex;
                                align-items: center;
                                gap: 6px;
                                justify-content: space-between;
                                align-items: flex-start;
                              `}
                            >
                              <span
                                style={css`
                                  font-size: 17px;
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
                            <span
                              style={css`
                                font-size: 15px;
                                font-weight: 400;
                                color: #51463d;
                                line-height: 1.5;
                              `}
                            >
                              {p.wk}
                            </span>
                          </div>
                        </a>
                        <div
                          style={css`
                            position: absolute;
                            right: 8px;
                            top: 8px;
                          `}
                        >
                          <button
                            aria-label="저장 풀기"
                            onClick={p.un}
                            style={css`
                              width: 44px;
                              height: 44px;
                              flex: none;
                              padding: 0;
                              border: 0;
                              border-radius: 50%;
                              background: #f9f3eb;
                              color: #241f1a;
                              display: grid;
                              place-items: center;
                            `}
                          >
                            <svg
                              width="19"
                              height="19"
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
                          </button>
                        </div>
                      </div>
                    </Fragment>
                  ))}
                </div>
              </Fragment>
            ))}
          </div>
          {v.Ppl?.on ? (
            <div
              data-pg="pl"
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
                onClick={v.Ppl?.prev}
                style={css`
                  width: 40px;
                  opacity: ${v.Ppl?.po};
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
              {list(v.Ppl?.ps).map((g, i) => (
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
                onClick={v.Ppl?.next}
                style={css`
                  width: 40px;
                  opacity: ${v.Ppl?.no};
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
          {v.swo ? (
            <section
              style={css`
                display: flex;
                flex-direction: column;
                gap: 14px;
                margin-top: 10px;
              `}
            >
              <h2
                style={css`
                  margin: 0;
                  font-size: 22px;
                  font-weight: 600;
                  letter-spacing: -0.015em;
                `}
              >
                저장한 작품
              </h2>
              <div
                style={css`
                  display: grid;
                  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
                  gap: 14px;
                `}
              >
                {list(v.sw).map((w, i) => (
                  <Fragment key={i}>
                    <article
                      style={css`
                        position: relative;
                        border-radius: 18px;
                        overflow: hidden;
                        background: #f7eee5;
                        box-shadow:
                          0 0 0 1px rgba(183, 166, 150, 0.28),
                          0 2px 7px rgba(60, 42, 28, 0.1);
                      `}
                    >
                      <a
                        href="#/work"
                        onClick={w.open}
                        style={css`
                          display: flex;
                          align-items: center;
                          gap: 14px;
                          padding: 0 48px 0 0;
                          color: #241f1a;
                        `}
                      >
                        <span
                          style={css`
                            position: relative;
                            width: 130px;
                            height: 88px;
                            flex: none;
                            background: #e6dacd;
                          `}
                        >
                          {w.img ? (
                            <img
                              src={w.img}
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
                        </span>
                        <span
                          style={css`
                            min-width: 0;
                            display: flex;
                            flex-direction: column;
                            gap: 4px;
                          `}
                        >
                          <b
                            style={css`
                              font-size: 18px;
                              line-height: 1.35;
                            `}
                          >
                            {w.t}
                          </b>
                          <span
                            style={css`
                              font-size: 15px;
                              color: #51463d;
                            `}
                          >
                            {w.s}
                          </span>
                        </span>
                      </a>
                      <button
                        aria-label={`${w.t} 저장 풀기`}
                        onClick={w.un}
                        style={css`
                          position: absolute;
                          right: 2px;
                          top: 2px;
                          width: 44px;
                          height: 44px;
                          padding: 0;
                          border: 0;
                          background: transparent;
                          color: #3a2f28;
                          display: grid;
                          place-items: center;
                        `}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="#3a2f28"
                          aria-hidden="true"
                          style={css`
                            display: block;
                          `}
                        >
                          <path d="M6 3.500h12v17l-6-4.500-6 4.500z" />
                        </svg>
                      </button>
                    </article>
                  </Fragment>
                ))}
                {v.Psw?.on ? (
                  <div
                    data-pg="sw"
                    role="navigation"
                    aria-label="쪽 넘기기"
                    style={css`
                      display: flex;
                      align-items: center;
                      justify-content: center;
                      gap: 4px;
                      grid-column: 1 / -1;
                    `}
                  >
                    <button
                      aria-label="앞 쪽"
                      onClick={v.Psw?.prev}
                      style={css`
                        width: 40px;
                        opacity: ${v.Psw?.po};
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
                    {list(v.Psw?.ps).map((g, i) => (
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
                      onClick={v.Psw?.next}
                      style={css`
                        width: 40px;
                        opacity: ${v.Psw?.no};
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
            </section>
          ) : null}
          {v.empty ? (
            <div
              style={css`
                padding: 48px 20px;
                border: 1px solid #d8cabb;
                border-radius: 18px;
                text-align: center;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 8px;
              `}
            >
              <b
                style={css`
                  font-size: 20px;
                `}
              >
                아직 저장한 곳이 없어요
              </b>
              <span
                style={css`
                  font-size: 16px;
                  color: #51463d;
                `}
              >
                가고 싶은 촬영지에서 저장을 눌러 주세요.
              </span>
              <a
                href="#/map"
                style={css`
                  letter-spacing: 0;
                  min-height: 46px;
                  box-sizing: border-box;
                  padding: 0 22px;
                  border-radius: 999px;
                  background: #241f1a;
                  color: #fbf6ef;
                  font-size: 16px;
                  font-weight: 400;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  gap: 8px;
                  margin-top: 6px;
                `}
              >
                촬영지 둘러보기
              </a>
            </div>
          ) : null}
        </main>
      </div>
    );
  }
}
