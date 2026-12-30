import { Fragment } from 'react';
import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import Icon from '../../components/Icon.jsx';
import { css, list } from '../../lib/view.js';
import AdminCommunityLogic from './AdminCommunity.logic.js';

export default class AdminCommunity extends AdminCommunityLogic {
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
          <AdminSidebar counts={v.sb} active="community" />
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
                  커뮤니티
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                    line-height: 1.5;
                  `}
                >
                  신고된 글을 확인하고, 매일 하나씩 올라갈 한 판을 미리 준비해요.
                </span>
              </div>
            </div>
            <div
              style={css`
                display: flex;
                gap: 8px;
                flex-wrap: wrap;
              `}
            >
              <div
                role="group"
                aria-label="보기"
                style={css`
                  display: flex;
                  flex-wrap: wrap;
                  gap: 8px;
                `}
              >
                {list(v.tabs).map((o, i) => (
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
            {v.isR ? (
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
                      gap: 2px;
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
                  {v.none ? (
                    <div
                      style={css`
                        padding: 56px 24px;
                        border: 1px solid #e6e8eb;
                        border-radius: 14px;
                        text-align: center;
                        display: flex;
                        flex-direction: column;
                        gap: 6px;
                      `}
                    >
                      <b
                        style={css`
                          font-size: 19px;
                        `}
                      >
                        모두 확인했어요
                      </b>
                      <span
                        style={css`
                          font-size: 15px;
                          color: #5f6670;
                        `}
                      >
                        새로 들어오면 여기에 모여요.
                      </span>
                    </div>
                  ) : null}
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
                      <dl
                        style={css`
                          margin: 0;
                          display: flex;
                          flex-direction: column;
                        `}
                      >
                        {list(v.facts).map((f, i) => (
                          <Fragment key={i}>
                            <div
                              style={css`
                                display: flex;
                                gap: 16px;
                                padding: 11px 0;
                                border-bottom: 1px solid #e6e8eb;
                              `}
                            >
                              <dt
                                style={css`
                                  flex: 0 0 108px;
                                  font-size: 15px;
                                  color: #5f6670;
                                `}
                              >
                                {f.k}
                              </dt>
                              <dd
                                style={css`
                                  margin: 0;
                                  flex: 1;
                                  min-width: 0;
                                  font-size: 16px;
                                  line-height: 1.5;
                                  overflow-wrap: anywhere;
                                `}
                              >
                                {f.v}
                              </dd>
                            </div>
                          </Fragment>
                        ))}
                      </dl>
                      <p
                        style={css`
                          margin: 0;
                          padding: 16px 18px;
                          border-radius: 12px;
                          background: #f5f6f7;
                          font-size: 16px;
                          line-height: 1.6;
                        `}
                      >
                        {v.cur?.x}
                      </p>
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
                        <div
                          style={css`
                            display: flex;
                            flex-wrap: wrap;
                            gap: 8px;
                          `}
                        >
                          <button
                            onClick={v.del}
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
                            지우기
                          </button>
                          <button
                            onClick={v.keep}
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
                            그대로 두기
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </section>
              </div>
            ) : null}
            {v.isG ? (
              <>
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
                <div
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    gap: 24px;
                    align-items: flex-start;
                  `}
                >
                  <section
                    style={css`
                      flex: 999 1 460px;
                      min-width: 0;
                      box-sizing: border-box;
                      padding: 24px 26px;
                      border: 1px solid #e6e8eb;
                      border-radius: 14px;
                      display: flex;
                      flex-direction: column;
                      gap: 18px;
                    `}
                  >
                    <h2
                      style={css`
                        margin: 0;
                        font-size: 21px;
                      `}
                    >
                      새 한 판 준비하기
                    </h2>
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
                          htmlFor="gq"
                          style={css`
                            font-size: 15px;
                            font-weight: 600;
                          `}
                        >
                          질문
                        </label>
                      </div>
                      <input
                        id="gq"
                        autoComplete="off"
                        maxLength="40"
                        value={v.gq}
                        onChange={v.setGq}
                        placeholder="예: 여름이라면 산과 바다 중 어디?"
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
                        flex-wrap: wrap;
                        gap: 20px;
                      `}
                    >
                      <div
                        style={css`
                          flex: 1 1 220px;
                          min-width: 0;
                        `}
                      >
                        <div
                          style={css`
                            display: flex;
                            flex-direction: column;
                            gap: 10px;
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
                                htmlFor="ga0"
                                style={css`
                                  font-size: 15px;
                                  font-weight: 600;
                                `}
                              >
                                {v.l0}
                              </label>
                            </div>
                            <input
                              id="ga0"
                              autoComplete="off"
                              maxLength="20"
                              value={v.a0}
                              onChange={v.setA0}
                              placeholder={v.e0}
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
                          {v.isB ? (
                            <>
                              <div
                                style={css`
                                  display: flex;
                                  align-items: center;
                                  gap: 8px;
                                  flex-wrap: wrap;
                                `}
                              >
                                <span
                                  style={css`
                                    font-size: 14px;
                                    font-weight: 500;
                                    color: #5f6670;
                                  `}
                                >
                                  이어 줄 촬영지
                                </span>
                                <span
                                  style={css`
                                    font-size: 14px;
                                    font-weight: 600;
                                    color: #17191c;
                                    line-height: 1.5;
                                  `}
                                >
                                  {v.p0T}
                                </span>
                              </div>
                              <div
                                style={css`
                                  display: flex;
                                  flex-direction: column;
                                  gap: 7px;
                                  min-width: 0;
                                `}
                              >
                                <input
                                  id="gs0"
                                  aria-label="이어 줄 촬영지 찾기"
                                  autoComplete="off"
                                  maxLength="300"
                                  value={v.s0}
                                  onChange={v.setS0}
                                  placeholder="장소 이름으로 찾기"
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
                                  flex-wrap: wrap;
                                  gap: 8px;
                                `}
                              >
                                {list(v.f0).map((o, i) => (
                                  <Fragment key={i}>
                                    <button
                                      onClick={o.pick}
                                      style={css`
                                        min-height: 44px;
                                        padding: 0 14px;
                                        border: 1px solid #c4c8ce;
                                        border-radius: 10px;
                                        background: #fff;
                                        color: #17191c;
                                        font:
                                          600 15px Pretendard,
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
                        </div>
                      </div>
                      <div
                        style={css`
                          flex: 1 1 220px;
                          min-width: 0;
                        `}
                      >
                        <div
                          style={css`
                            display: flex;
                            flex-direction: column;
                            gap: 10px;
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
                                htmlFor="ga1"
                                style={css`
                                  font-size: 15px;
                                  font-weight: 600;
                                `}
                              >
                                {v.l1}
                              </label>
                            </div>
                            <input
                              id="ga1"
                              autoComplete="off"
                              maxLength="20"
                              value={v.a1}
                              onChange={v.setA1}
                              placeholder={v.e1}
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
                          {v.isB ? (
                            <>
                              <div
                                style={css`
                                  display: flex;
                                  align-items: center;
                                  gap: 8px;
                                  flex-wrap: wrap;
                                `}
                              >
                                <span
                                  style={css`
                                    font-size: 14px;
                                    font-weight: 500;
                                    color: #5f6670;
                                  `}
                                >
                                  이어 줄 촬영지
                                </span>
                                <span
                                  style={css`
                                    font-size: 14px;
                                    font-weight: 600;
                                    color: #17191c;
                                    line-height: 1.5;
                                  `}
                                >
                                  {v.p1T}
                                </span>
                              </div>
                              <div
                                style={css`
                                  display: flex;
                                  flex-direction: column;
                                  gap: 7px;
                                  min-width: 0;
                                `}
                              >
                                <input
                                  id="gs1"
                                  aria-label="이어 줄 촬영지 찾기"
                                  autoComplete="off"
                                  maxLength="300"
                                  value={v.s1}
                                  onChange={v.setS1}
                                  placeholder="장소 이름으로 찾기"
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
                                  flex-wrap: wrap;
                                  gap: 8px;
                                `}
                              >
                                {list(v.f1).map((o, i) => (
                                  <Fragment key={i}>
                                    <button
                                      onClick={o.pick}
                                      style={css`
                                        min-height: 44px;
                                        padding: 0 14px;
                                        border: 1px solid #c4c8ce;
                                        border-radius: 10px;
                                        background: #fff;
                                        color: #17191c;
                                        font:
                                          600 15px Pretendard,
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
                        </div>
                      </div>
                    </div>
                    {v.isQ ? (
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 8px;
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
                          정답
                        </span>
                        <div
                          role="group"
                          aria-label="정답"
                          style={css`
                            display: flex;
                            flex-wrap: wrap;
                            gap: 8px;
                          `}
                        >
                          {list(v.ans).map((o, i) => (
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
                    ) : null}
                    <div
                      style={css`
                        display: flex;
                        flex-direction: column;
                        gap: 7px;
                        min-width: 0;
                      `}
                    >
                      <label
                        htmlFor="gdy"
                        style={css`
                          font-size: 15px;
                          font-weight: 600;
                        `}
                      >
                        올리는 날
                      </label>
                      <input
                        id="gdy"
                        type="date"
                        maxLength="200"
                        autoComplete="off"
                        value={v.gdy}
                        onChange={v.setDy}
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
                        onClick={v.add}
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
                        준비해 두기
                      </button>
                    </div>
                  </section>
                  <section
                    style={css`
                      flex: 1 1 340px;
                      min-width: 0;
                      display: flex;
                      flex-direction: column;
                      gap: 4px;
                    `}
                  >
                    <h2
                      style={css`
                        margin: 0 0 6px;
                        font-size: 19px;
                      `}
                    >
                      준비한 한 판
                    </h2>
                    {list(v.gl).map((x, i) => (
                      <Fragment key={i}>
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            min-height: 68px;
                            border-bottom: 1px solid #e6e8eb;
                          `}
                        >
                          <div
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
                                font-size: 16px;
                                font-weight: 600;
                                color: #17191c;
                                line-height: 1.5;
                              `}
                            >
                              {x.q}
                            </span>
                            <span
                              style={css`
                                font-size: 14px;
                                font-weight: 400;
                                color: #5f6670;
                                line-height: 1.5;
                              `}
                            >
                              {x.b}
                            </span>
                          </div>
                          <span
                            style={css`
                              flex: none;
                              padding: 4px 10px;
                              border-radius: 6px;
                              background: ${x.sb};
                              color: ${x.sk};
                              font-size: 13px;
                              font-weight: 600;
                            `}
                          >
                            {x.st}
                          </span>
                          {x.can ? (
                            <button
                              aria-label="이 한 판 지우기"
                              onClick={x.del}
                              style={css`
                                min-width: 44px;
                                min-height: 44px;
                                padding: 0 4px;
                                border: 0;
                                background: transparent;
                                color: #17191c;
                                font:
                                  600 15px Pretendard,
                                  sans-serif;
                                display: inline-flex;
                                align-items: center;
                                justify-content: center;
                                gap: 6px;
                              `}
                            >
                              <Icon name="trash" size={18} />
                            </button>
                          ) : null}
                        </div>
                      </Fragment>
                    ))}
                  </section>
                </div>
              </>
            ) : null}
          </div>
        </main>
      </div>
    );
  }
}
