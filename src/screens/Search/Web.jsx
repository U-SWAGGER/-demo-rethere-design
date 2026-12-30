import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import { css, list } from '../../lib/view.js';
import SearchLogic from './logic.js';

export default class SearchWeb extends SearchLogic {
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
        <SiteHeader nav={v.nav} />
        <main
          style={css`
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            box-sizing: border-box;
            padding: 32px;
            display: flex;
            flex-direction: column;
            gap: 34px;
            padding-top: 40px;
          `}
        >
          <div
            style={css`
              display: flex;
              align-items: center;
              gap: 12px;
              padding: 0 8px 0 20px;
              border: 2px solid #241f1a;
              border-radius: 999px;
            `}
          >
            <Icon name="search" size={22} />
            <input
              aria-label="찾는 말"
              value={v.q}
              onChange={v.setQ}
              placeholder="작품, 장소, 지역을 찾아보세요"
              style={css`
                flex: 1;
                min-width: 0;
                min-height: 60px;
                border: 0;
                background: transparent;
                font:
                  400 20px Pretendard,
                  sans-serif;
                color: #241f1a;
              `}
            />
            {v.cx ? (
              <button
                aria-label="지우기"
                onClick={v.clr}
                style={css`
                  width: 44px;
                  height: 44px;
                  flex: none;
                  padding: 0;
                  border: 0;
                  border-radius: 50%;
                  background: transparent;
                  color: #241f1a;
                  display: grid;
                  place-items: center;
                `}
              >
                <Icon name="x" size={20} />
              </button>
            ) : null}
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
              {v.wsOn ? (
                <section>
                  <h2
                    style={css`
                      margin: 0;
                      font-size: 20px;
                      font-weight: 600;
                      letter-spacing: 0.01em;
                      line-height: 1.3;
                    `}
                  >
                    {v.wn}
                  </h2>
                  {list(v.ws).map((w, i) => (
                    <Fragment key={i}>
                      <a
                        href="#/work"
                        onClick={w.open}
                        style={css`
                          display: flex;
                          align-items: center;
                          gap: 14px;
                          padding: 10px 0;
                          border-bottom: 1px solid #d8cabb;
                        `}
                      >
                        <span
                          style={css`
                            position: relative;
                            width: 92px;
                            height: 64px;
                            flex: none;
                            border-radius: 14px;
                            overflow: hidden;
                            background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                            color: #5a4e44;
                            display: grid;
                            place-items: center;
                          `}
                        >
                          {w.no ? <Icon name="tv" size={22} /> : null}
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
                              font-size: 18px;
                              font-weight: 700;
                              color: #241f1a;
                              line-height: 1.5;
                            `}
                          >
                            {w.t}
                          </span>
                          <span
                            style={css`
                              font-size: 15px;
                              font-weight: 400;
                              color: #51463d;
                              line-height: 1.5;
                            `}
                          >
                            {w.s}
                          </span>
                        </div>
                        <span
                          style={css`
                            font-size: 16px;
                            font-weight: 400;
                            color: #241f1a;
                            line-height: 1.5;
                          `}
                        >
                          {w.n}
                        </span>
                      </a>
                    </Fragment>
                  ))}
                  {v.Pws?.on ? (
                    <div
                      data-pg="ws"
                      role="navigation"
                      aria-label="쪽 넘기기"
                      style={css`
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 4px;
                        padding-top: 10px;
                      `}
                    >
                      <button
                        aria-label="앞 쪽"
                        onClick={v.Pws?.prev}
                        style={css`
                          width: 40px;
                          opacity: ${v.Pws?.po};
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
                      {list(v.Pws?.ps).map((g, i) => (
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
                        onClick={v.Pws?.next}
                        style={css`
                          width: 40px;
                          opacity: ${v.Pws?.no};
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
                </section>
              ) : null}
              {v.psOn ? (
                <section>
                  <h2
                    style={css`
                      margin: 0;
                      font-size: 20px;
                      font-weight: 600;
                      letter-spacing: 0.01em;
                      line-height: 1.3;
                    `}
                  >
                    {v.pn}
                  </h2>
                  {list(v.ps).map((p, i) => (
                    <Fragment key={i}>
                      <a
                        href="#/place"
                        onClick={p.open}
                        style={css`
                          font-family: Pretendard, sans-serif;
                          letter-spacing: -0.005em;
                          display: flex;
                          align-items: center;
                          gap: 14px;
                          padding: 12px 0;
                          border-bottom: 1px solid #d8cabb;
                        `}
                      >
                        <span
                          style={css`
                            position: relative;
                            display: grid;
                            place-items: center;
                            flex: none;
                            width: 84px;
                            height: 72px;
                            border-radius: 14px;
                            overflow: hidden;
                            background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                            color: #5a4e44;
                          `}
                        >
                          {p.no ? <Icon name="map-pin" size={20} /> : null}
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
                            flex: 1;
                          `}
                        >
                          <div
                            style={css`
                              display: flex;
                              align-items: center;
                              gap: 8px;
                              justify-content: space-between;
                              align-items: flex-start;
                            `}
                          >
                            <span
                              style={css`
                                font-size: 18px;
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
                          {p.sc ? (
                            <span
                              style={css`
                                font-size: 16px;
                                font-weight: 400;
                                color: #4a3e35;
                                line-height: 1.5;
                              `}
                            >
                              {p.sc}
                            </span>
                          ) : null}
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
                        padding-top: 10px;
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
                </section>
              ) : null}
              {v.more ? (
                <button
                  onClick={v.goAll}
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
                  결과 모두 보기
                </button>
              ) : null}
              {v.miss ? (
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    min-width: 0;
                  `}
                >
                  <h1
                    style={css`
                      margin: 0;
                      font-size: 26px;
                      font-weight: 700;
                      letter-spacing: 0.01em;
                      line-height: 1.3;
                    `}
                  >
                    {v.missT}
                  </h1>
                  <p
                    style={css`
                      font-size: 17px;
                      font-weight: 400;
                      color: #51463d;
                      margin: 0;
                      line-height: 1.6;
                    `}
                  >
                    기억나는 장면을 알려주시면 찾아보고, 지도에 올리면 알림을 보내드릴게요.
                  </p>
                </div>
              ) : null}
              {v.idle ? (
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                    min-width: 0;
                  `}
                >
                  <h1
                    style={css`
                      font-size: 26px;
                      font-weight: 700;
                      color: #241f1a;
                      margin: 0;
                      letter-spacing: -0.015em;
                    `}
                  >
                    무엇을 찾으세요?
                  </h1>
                  <div
                    role="group"
                    aria-label="찾아보기 좋은 말"
                    style={css`
                      display: flex;
                      flex-wrap: wrap;
                      gap: 8px;
                    `}
                  >
                    {list(v.tries).map((o, i) => (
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
              {v.form ? (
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
                    찾아 주세요에 올리기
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
                      htmlFor="r1web"
                      style={css`
                        font-size: 16px;
                        font-weight: 400;
                      `}
                    >
                      작품 이름
                    </label>
                    <input
                      id="r1web"
                      type="text"
                      maxLength="200"
                      autoComplete="off"
                      value={v.rt}
                      onChange={v.setRt}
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
                      htmlFor="r2web"
                      style={css`
                        font-size: 16px;
                        font-weight: 400;
                      `}
                    >
                      기억나는 장면
                    </label>
                    <input
                      id="r2web"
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
                      htmlFor="r3web"
                      style={css`
                        font-size: 16px;
                        font-weight: 400;
                      `}
                    >
                      몇 화였나요? (선택)
                    </label>
                    <input
                      id="r3web"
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
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 7px;
                      min-width: 0;
                    `}
                  >
                    <label
                      htmlFor="r4web"
                      style={css`
                        font-size: 16px;
                        font-weight: 400;
                      `}
                    >
                      참고할 링크 (선택)
                    </label>
                    <input
                      id="r4web"
                      type="text"
                      maxLength="200"
                      autoComplete="off"
                      value={v.rl}
                      onChange={v.setRl}
                      placeholder="관리자에게만 보여요"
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
                      align-items: center;
                      gap: 8px;
                      justify-content: space-between;
                      flex-wrap: wrap;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      하루에 10번까지 보낼 수 있어요.
                    </span>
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
                  </div>
                </section>
              ) : null}
              {v.ask ? (
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    padding: 18px 20px;
                    border-radius: 18px;
                    background: rgba(190, 170, 150, 0.2);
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
                        font-size: 18px;
                        font-weight: 700;
                        color: #241f1a;
                      `}
                    >
                      찾는 장면이 없나요?
                    </span>
                    <span
                      style={css`
                        font-size: 16px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      기억나는 장면만 적어도 찾아볼게요.
                    </span>
                  </div>
                  <button
                    onClick={v.goAsk}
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
                    찾아 주세요에 올리기
                  </button>
                </div>
              ) : null}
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
                    font-size: 20px;
                    font-weight: 600;
                    color: #241f1a;
                    margin: 0;
                    letter-spacing: -0.015em;
                  `}
                >
                  지금 찾고 있는 장면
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
                <a
                  href="#/community"
                  onClick={v.toR}
                  style={css`
                    min-height: 44px;
                    display: inline-flex;
                    align-items: center;
                    gap: 2px;
                    font-size: 16px;
                    font-weight: 400;
                  `}
                >
                  모두 보기
                  <Icon name="chevron-right" size={17} />
                </a>
              </div>
              <div>
                {list(v.wait).map((x, i) => (
                  <Fragment key={i}>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 12px;
                        padding: 15px 0;
                        border-bottom: 1px solid #d8cabb;
                      `}
                    >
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
                            font-size: 18px;
                            font-weight: 700;
                            color: #241f1a;
                            line-height: 1.5;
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
                          {x.sc}
                        </span>
                        <span
                          style={css`
                            font-size: 15px;
                            font-weight: 500;
                            color: #51463d;
                            line-height: 1.5;
                          `}
                        >
                          {x.n}
                        </span>
                      </div>
                      <button
                        aria-pressed={x.on}
                        onClick={x.go}
                        style={css`
                          letter-spacing: 0;
                          min-height: 44px;
                          flex: none;
                          padding: 0 14px;
                          border: 1px solid ${x.bd};
                          border-radius: 999px;
                          background: ${x.bg};
                          color: #241f1a;
                          font:
                            400 16px Pretendard,
                            sans-serif;
                        `}
                      >
                        {x.b}
                      </button>
                    </div>
                  </Fragment>
                ))}
              </div>
            </aside>
          </div>
        </main>
      </div>
    );
  }
}
