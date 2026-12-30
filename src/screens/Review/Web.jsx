import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { css, list } from '../../lib/view.js';
import ReviewLogic from './logic.js';

export default class ReviewWeb extends ReviewLogic {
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
        <SiteHeader nav={v.nav} active="records" />
        <main
          style={css`
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            box-sizing: border-box;
            padding: 32px;
            display: flex;
            flex-direction: column;
            gap: 28px;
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
            {v.h}
          </h1>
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
              <section
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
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
                    언제 다녀왔나요?
                  </h2>
                </div>
                <div
                  style={css`
                    max-width: 260px;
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
                      id="rdw"
                      aria-label="방문한 날"
                      type="date"
                      maxLength="200"
                      autoComplete="off"
                      value={v.day}
                      onChange={v.setDay}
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
              </section>
              <section
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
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
                    무엇을 보고 갔나요?
                  </h2>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                  `}
                >
                  {list(v.wks).map((o, i) => (
                    <Fragment key={i}>
                      <button
                        role="checkbox"
                        aria-checked={o.on}
                        onClick={o.go}
                        style={css`
                          letter-spacing: 0;
                          min-height: 46px;
                          padding: 0 16px 0 14px;
                          border: 1px solid ${o.bd};
                          box-shadow: ${o.sh};
                          border-radius: 999px;
                          background: transparent;
                          color: #241f1a;
                          font:
                            500 16px Pretendard,
                            sans-serif;
                          display: inline-flex;
                          align-items: center;
                          gap: 9px;
                        `}
                      >
                        <span
                          style={css`
                            width: 18px;
                            height: 18px;
                            box-sizing: border-box;
                            border: 1.5px solid ${o.kb};
                            border-radius: 6px;
                            background: ${o.kg};
                            display: grid;
                            place-items: center;
                          `}
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f9f3eb"
                            strokeWidth="3.4"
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
                        {o.t}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </section>
              <section
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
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
                    얼마나 좋았나요?
                  </h2>
                </div>
                <div
                  role="group"
                  aria-label="별점"
                  style={css`
                    display: flex;
                    margin-left: -5px;
                  `}
                >
                  {list(v.st).map((o, i) => (
                    <Fragment key={i}>
                      <button
                        aria-label={o.l}
                        onClick={o.go}
                        style={css`
                          width: 46px;
                          height: 46px;
                          padding: 0;
                          border: 0;
                          background: transparent;
                          display: grid;
                          place-items: center;
                        `}
                      >
                        <svg
                          width="34"
                          height="34"
                          viewBox="0 0 24 24"
                          fill={o.f}
                          stroke={o.s}
                          strokeWidth="1.5"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
                        </svg>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </section>
              <section
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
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
                    지금 모습은 어떤가요?
                  </h2>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                  `}
                >
                  {list(v.looks).map((o, i) => (
                    <Fragment key={i}>
                      <button
                        role="radio"
                        aria-checked={o.on}
                        onClick={o.go}
                        style={css`
                          letter-spacing: 0;
                          min-height: 46px;
                          padding: 0 16px 0 14px;
                          border: 1px solid ${o.bd};
                          box-shadow: ${o.sh};
                          border-radius: 999px;
                          background: transparent;
                          color: #241f1a;
                          font:
                            500 16px Pretendard,
                            sans-serif;
                          display: inline-flex;
                          align-items: center;
                          gap: 9px;
                        `}
                      >
                        <i
                          style={css`
                            width: 18px;
                            height: 18px;
                            box-sizing: border-box;
                            border: 1.5px solid ${o.rb};
                            border-radius: 50%;
                            box-shadow: ${o.r};
                          `}
                        />
                        {o.t}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </section>
              <section
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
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
                    어떤 점이 좋았나요?
                  </h2>
                  <span
                    style={css`
                      font-size: 15px;
                      font-weight: 400;
                      color: #51463d;
                    `}
                  >
                    선택
                  </span>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                  `}
                >
                  {list(v.tags).map((o, i) => (
                    <Fragment key={i}>
                      <button
                        role="checkbox"
                        aria-checked={o.on}
                        onClick={o.go}
                        style={css`
                          letter-spacing: 0;
                          min-height: 46px;
                          padding: 0 16px 0 14px;
                          border: 1px solid ${o.bd};
                          box-shadow: ${o.sh};
                          border-radius: 999px;
                          background: transparent;
                          color: #241f1a;
                          font:
                            500 16px Pretendard,
                            sans-serif;
                          display: inline-flex;
                          align-items: center;
                          gap: 9px;
                        `}
                      >
                        <span
                          style={css`
                            width: 18px;
                            height: 18px;
                            box-sizing: border-box;
                            border: 1.5px solid ${o.kb};
                            border-radius: 6px;
                            background: ${o.kg};
                            display: grid;
                            place-items: center;
                          `}
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#f9f3eb"
                            strokeWidth="3.4"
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
                        {o.t}
                      </button>
                    </Fragment>
                  ))}
                </div>
              </section>
              <section
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                `}
              >
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 8px;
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
                    사진과 글
                  </h2>
                  <span
                    style={css`
                      font-size: 15px;
                      font-weight: 400;
                      color: #51463d;
                    `}
                  >
                    선택
                  </span>
                </div>
                <div
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                  `}
                >
                  {list(v.phs).map((x, i) => (
                    <Fragment key={i}>
                      <div
                        style={css`
                          position: relative;
                        `}
                      >
                        <img
                          src={x.u}
                          alt="올릴 사진"
                          style={css`
                            display: block;
                            width: 96px;
                            height: 96px;
                            border-radius: 14px;
                            object-fit: cover;
                          `}
                        />
                        <button
                          aria-label="사진 빼기"
                          onClick={x.x}
                          style={css`
                            position: absolute;
                            right: 0;
                            top: 0;
                            width: 44px;
                            height: 44px;
                            padding: 0;
                            border: 0;
                            background: transparent;
                            display: grid;
                            place-items: center;
                          `}
                        >
                          <span
                            style={css`
                              width: 24px;
                              height: 24px;
                              border-radius: 50%;
                              background: #241f1a;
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
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              style={css`
                                flex: none;
                                display: block;
                              `}
                            >
                              <path d="M18 6 6 18" />
                              <path d="m6 6 12 12" />
                            </svg>
                          </span>
                        </button>
                      </div>
                    </Fragment>
                  ))}
                  {v.full ? (
                    <label
                      style={css`
                        position: relative;
                        width: 96px;
                        height: 96px;
                        box-sizing: border-box;
                        border: 1px dashed #a08f80;
                        border-radius: 14px;
                        font-size: 15px;
                        font-weight: 500;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        gap: 6px;
                        cursor: pointer;
                      `}
                    >
                      <Icon name="camera" size={22} />
                      {v.pn}
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        aria-label="사진 더하기"
                        onChange={v.pick}
                        style={css`
                          position: absolute;
                          inset: 0;
                          opacity: 0;
                          width: 100%;
                          cursor: pointer;
                        `}
                      />
                    </label>
                  ) : null}
                </div>
                <textarea
                  aria-label="글"
                  maxLength="500"
                  value={v.txt}
                  onChange={v.setTxt}
                  placeholder="다음에 갈 사람에게 알려주고 싶은 것을 적어 주세요"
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
                    min-height: 110px;
                    padding: 14px 16px;
                    line-height: 1.6;
                    resize: vertical;
                  `}
                />
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #51463d;
                    line-height: 1.5;
                  `}
                >
                  {v.n}
                </span>
              </section>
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
                <span
                  style={css`
                    position: relative;
                    display: grid;
                    place-items: center;
                    flex: none;
                    width: 100%;
                    height: 190px;
                    border-radius: 18px;
                    overflow: hidden;
                    background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                    color: #5a4e44;
                  `}
                >
                  {v.p?.no ? <Icon name="map-pin" size={34} /> : null}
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
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    min-width: 0;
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
                    <h2
                      style={css`
                        margin: 0;
                        font-size: 21px;
                        font-weight: 600;
                        letter-spacing: 0.01em;
                        line-height: 1.3;
                      `}
                    >
                      {v.t}
                    </h2>
                    <i
                      aria-hidden="true"
                      style={css`
                        flex: 1;
                        min-width: 16px;
                        height: 1px;
                        margin: 0 10px;
                        background: linear-gradient(90deg, #8b7868, rgba(139, 120, 104, 0.12));
                      `}
                    />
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
                      font-size: 16px;
                      font-weight: 400;
                      color: #51463d;
                      line-height: 1.5;
                    `}
                  >
                    {v.ad}
                  </span>
                  <span
                    style={css`
                      font-size: 15px;
                      font-weight: 400;
                      color: #51463d;
                      line-height: 1.5;
                    `}
                  >
                    {v.tr}
                  </span>
                </div>
                <div>
                  <button
                    onClick={v.swGo}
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
                      padding: 0;
                      text-decoration: underline;
                      text-underline-offset: 3px;
                    `}
                  >
                    다른 장소로 바꾸기
                  </button>
                </div>
                {v.sw ? (
                  <div
                    style={css`
                      padding: 14px 16px;
                      border-radius: 18px;
                      background: rgba(190, 170, 150, 0.2);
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
                        htmlFor="sq"
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                        `}
                      >
                        어디에 다녀왔나요?
                      </label>
                      <input
                        id="sq"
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
                    <div
                      style={css`
                        padding-top: 6px;
                      `}
                    >
                      {list(v.swl).map((p, i) => (
                        <Fragment key={i}>
                          <button
                            onClick={p.go}
                            style={css`
                              width: 100%;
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
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </div>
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
                <a
                  href="#/records"
                  onClick={v.send}
                  style={css`
                    letter-spacing: 0;
                    min-height: 54px;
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
                    border-radius: 999px;
                  `}
                >
                  {v.go}
                </a>
                <p
                  style={css`
                    margin: 0;
                    font-size: 15px;
                    color: #51463d;
                    line-height: 1.55;
                  `}
                >
                  실제로 방문하지 않고 작성한 리뷰는 운영정책 위반으로 삭제될 수 있습니다.
                </p>
              </section>
            </aside>
          </div>
        </main>
      </div>
    );
  }
}
