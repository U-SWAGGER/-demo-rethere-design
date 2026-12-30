import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { css, list } from '../../lib/view.js';
import TripsLogic from './logic.js';

export default class TripsWeb extends TripsLogic {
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
            padding: 32px;
            display: flex;
            flex-direction: column;
            gap: 24px;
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
            내 여행
          </h1>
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
          {v.hOn ? (
            <section
              style={css`
                position: relative;
                border-radius: 18px;
                overflow: hidden;
                flex: none;
                height: 330px;
                background: #4a3e35;
              `}
            >
              {v.h?.img ? (
                <img
                  src={v.h?.img}
                  alt=""
                  style={css`
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: 50% 60%;
                  `}
                />
              ) : null}
              <div
                style={css`
                  position: absolute;
                  inset: 0;
                  background: linear-gradient(90deg, rgba(0, 0, 0, 0.66), rgba(0, 0, 0, 0.14) 80%);
                `}
              />
              <div
                style={css`
                  position: absolute;
                  left: 40px;
                  right: 40px;
                  bottom: 34px;
                  display: flex;
                  flex-wrap: wrap;
                  justify-content: space-between;
                  align-items: flex-end;
                  gap: 14px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                    color: #fbf6ef;
                  `}
                >
                  <span
                    style={css`
                      font-size: 17px;
                      font-weight: 400;
                    `}
                  >
                    {v.hg}
                  </span>
                  <h2
                    style={css`
                      margin: 0;
                      font-size: 42px;
                      font-weight: 600;
                      letter-spacing: 0.01em;
                      line-height: 1.25;
                    `}
                  >
                    {v.h?.t}
                  </h2>
                  <span
                    style={css`
                      font-size: 17px;
                      font-weight: 500;
                    `}
                  >
                    {v.hd}
                  </span>
                </div>
                <a
                  href="#/trip"
                  onClick={v.h?.open}
                  style={css`
                    letter-spacing: 0;
                    min-height: 48px;
                    box-sizing: border-box;
                    padding: 0 20px;
                    border-radius: 999px;
                    background: #f9f3eb;
                    color: #241f1a;
                    font-size: 17px;
                    font-weight: 400;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                  `}
                >
                  일정 열기
                </a>
              </div>
            </section>
          ) : null}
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
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 8px;
                  min-width: 0;
                `}
              >
                <h2
                  style={css`
                    font-size: 22px;
                    font-weight: 600;
                    color: #241f1a;
                    margin: 0;
                    letter-spacing: -0.015em;
                  `}
                >
                  모든 여행
                </h2>
                <div>
                  {list(v.list).map((x, i) => (
                    <Fragment key={i}>
                      <div
                        style={css`
                          display: flex;
                          align-items: center;
                          border-bottom: 1px solid #d8cabb;
                        `}
                      >
                        {x.plan ? (
                          <a
                            href="#/trip"
                            onClick={x.open}
                            style={css`
                              flex: 1 1 200px;
                              min-width: 0;
                              display: flex;
                              gap: 16px;
                              align-items: center;
                              padding: 14px 0;
                            `}
                          >
                            <span
                              style={css`
                                position: relative;
                                display: grid;
                                place-items: center;
                                flex: none;
                                width: 116px;
                                height: 84px;
                                border-radius: 14px;
                                overflow: hidden;
                                background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                                color: #5a4e44;
                              `}
                            >
                              {x.no ? <Icon name="map-pin" size={24} /> : null}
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
                            <div
                              style={css`
                                display: flex;
                                flex-direction: column;
                                gap: 2px;
                                min-width: 0;
                                flex: 1;
                              `}
                            >
                              <span
                                style={css`
                                  font-size: 19px;
                                  font-weight: 700;
                                  color: #241f1a;
                                  line-height: 1.5;
                                  line-height: 1.35;
                                `}
                              >
                                {x.t}
                              </span>
                              <span
                                style={css`
                                  font-size: 16px;
                                  font-weight: 400;
                                  color: #4a3e35;
                                  line-height: 1.5;
                                `}
                              >
                                {x.d}
                              </span>
                              <span
                                style={css`
                                  font-size: 15px;
                                  font-weight: 400;
                                  color: #51463d;
                                  line-height: 1.5;
                                `}
                              >
                                {x.n}
                              </span>
                              {x.sh ? (
                                <span
                                  style={css`
                                    font-size: 15px;
                                    font-weight: 400;
                                    color: #51463d;
                                    line-height: 1.5;
                                  `}
                                >
                                  {x.sh}
                                </span>
                              ) : null}
                            </div>
                          </a>
                        ) : null}
                        {x.past ? (
                          <a
                            href="#/log"
                            onClick={x.open}
                            style={css`
                              flex: 1 1 200px;
                              min-width: 0;
                              display: flex;
                              gap: 16px;
                              align-items: center;
                              padding: 14px 0;
                            `}
                          >
                            <span
                              style={css`
                                position: relative;
                                display: grid;
                                place-items: center;
                                flex: none;
                                width: 116px;
                                height: 84px;
                                border-radius: 14px;
                                overflow: hidden;
                                background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                                color: #5a4e44;
                              `}
                            >
                              {x.no ? <Icon name="map-pin" size={24} /> : null}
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
                            <div
                              style={css`
                                display: flex;
                                flex-direction: column;
                                gap: 2px;
                                min-width: 0;
                                flex: 1;
                              `}
                            >
                              <span
                                style={css`
                                  font-size: 19px;
                                  font-weight: 700;
                                  color: #241f1a;
                                  line-height: 1.5;
                                  line-height: 1.35;
                                `}
                              >
                                {x.t}
                              </span>
                              <span
                                style={css`
                                  font-size: 16px;
                                  font-weight: 400;
                                  color: #4a3e35;
                                  line-height: 1.5;
                                `}
                              >
                                {x.d}
                              </span>
                              <span
                                style={css`
                                  font-size: 15px;
                                  font-weight: 400;
                                  color: #51463d;
                                  line-height: 1.5;
                                `}
                              >
                                {x.n}
                              </span>
                              {x.sh ? (
                                <span
                                  style={css`
                                    font-size: 15px;
                                    font-weight: 400;
                                    color: #51463d;
                                    line-height: 1.5;
                                  `}
                                >
                                  {x.sh}
                                </span>
                              ) : null}
                            </div>
                          </a>
                        ) : null}
                        <button
                          aria-label={`${x.t} 지우기`}
                          onClick={x.del}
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
                            width="18"
                            height="18"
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
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                            <path d="M3 6h18" />
                            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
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
                        padding-top: 16px;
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
                </div>
                {v.trOn ? (
                  <div>
                    <button
                      onClick={v.binGo}
                      aria-expanded={v.bin}
                      style={css`
                        min-height: 44px;
                        padding: 0;
                        border: 0;
                        background: transparent;
                        color: #51463d;
                        font:
                          500 16px Pretendard,
                          sans-serif;
                        display: inline-flex;
                        align-items: center;
                        gap: 8px;
                      `}
                    >
                      <Icon name="trash" size={18} />
                      {v.trT}
                      <Icon name="chevron-down" size={16} />
                    </button>
                    {v.bin ? (
                      <>
                        {list(v.tr).map((x, i) => (
                          <Fragment key={i}>
                            <div
                              style={css`
                                display: flex;
                                align-items: center;
                                gap: 10px;
                                min-height: 64px;
                                border-top: 1px solid #d8cabb;
                              `}
                            >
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
                              <button
                                onClick={x.back}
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
                                되살리기
                              </button>
                            </div>
                          </Fragment>
                        ))}
                      </>
                    ) : null}
                  </div>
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
                  background: rgba(255, 251, 245, 0.42);
                  display: flex;
                  flex-direction: column;
                  gap: 14px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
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
                    새 여행 만들기
                  </h2>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 7px;
                      min-width: 0;
                    `}
                  >
                    <label
                      htmlFor="n1web"
                      style={css`
                        font-size: 16px;
                        font-weight: 400;
                      `}
                    >
                      여행 이름
                    </label>
                    <input
                      id="n1web"
                      type="text"
                      maxLength="20"
                      autoComplete="off"
                      value={v.t}
                      onChange={v.setT}
                      placeholder="예: 도깨비 따라 강원"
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
                      display: grid;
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
                        htmlFor="n2web"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        시작하는 날
                      </label>
                      <input
                        id="n2web"
                        type="date"
                        maxLength="200"
                        autoComplete="off"
                        value={v.a}
                        onChange={v.setA}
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
                        flex-direction: column;
                        gap: 7px;
                        min-width: 0;
                      `}
                    >
                      <label
                        htmlFor="n3web"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        끝나는 날
                      </label>
                      <input
                        id="n3web"
                        type="date"
                        maxLength="200"
                        autoComplete="off"
                        value={v.b}
                        onChange={v.setB}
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
                  <a
                    href="#/trip"
                    onClick={v.make}
                    style={css`
                      letter-spacing: 0;
                      min-height: 52px;
                      box-sizing: border-box;
                      padding: 0 20px;
                      border-radius: 999px;
                      background: #241f1a;
                      color: #fbf6ef;
                      font-size: 17px;
                      font-weight: 400;
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      gap: 8px;
                    `}
                  >
                    만들기
                  </a>
                </div>
              </section>
            </aside>
          </div>
        </main>
      </div>
    );
  }
}
