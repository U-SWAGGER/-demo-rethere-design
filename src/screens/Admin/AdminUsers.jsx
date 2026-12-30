import { Fragment } from 'react';
import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import { css, list } from '../../lib/view.js';
import AdminUsersLogic from './AdminUsers.logic.js';

export default class AdminUsers extends AdminUsersLogic {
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
          <AdminSidebar counts={v.sb} active="users" />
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
                  회원
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                    line-height: 1.5;
                  `}
                >
                  이름이나 계정 번호로 찾아요. 비워 두고 찾으면 정지한 회원이 나와요.
                </span>
              </div>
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
                <form
                  onSubmit={v.find}
                  style={css`
                    display: flex;
                    gap: 8px;
                    margin: 0;
                  `}
                >
                  <div
                    style={css`
                      flex: 1;
                      min-width: 0;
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
                        id="uq"
                        aria-label="회원 찾기"
                        autoComplete="off"
                        maxLength="300"
                        value={v.q}
                        onChange={v.setQ}
                        placeholder="이름이나 계정 번호"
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
                  <button
                    type="submit"
                    style={css`
                      min-height: 48px;
                      padding: 0 16px;
                      border: 0;
                      border-radius: 10px;
                      background: #17191c;
                      color: #fff;
                      font:
                        600 15px Pretendard,
                        sans-serif;
                    `}
                  >
                    찾기
                  </button>
                </form>
                <span
                  role="status"
                  style={css`
                    font-size: 14px;
                    color: #5f6670;
                  `}
                >
                  {v.found}
                </span>
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    max-height: 560px;
                    overflow-y: auto;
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
                    {v.canBlock ? (
                      <div
                        style={css`
                          display: flex;
                          flex-direction: column;
                          gap: 8px;
                          min-width: 0;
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
                              htmlFor="rs"
                              style={css`
                                font-size: 15px;
                                font-weight: 600;
                              `}
                            >
                              정지하는 까닭
                            </label>
                            <span
                              style={css`
                                font-size: 14px;
                                font-weight: 400;
                                color: #5f6670;
                              `}
                            >
                              관리자만 봐요
                            </span>
                          </div>
                          <input
                            id="rs"
                            autoComplete="off"
                            maxLength="200"
                            value={v.why}
                            onChange={v.setWhy}
                            placeholder="예: 신고된 광고 리뷰를 세 번 씀"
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
                        <p
                          style={css`
                            margin: 0;
                            font-size: 14px;
                            color: #5f6670;
                            line-height: 1.55;
                          `}
                        >
                          풀어 줄 때까지 로그인할 수 없어요. 이미 쓴 리뷰는 남으니 리뷰 신고에서 따로 지워 주세요.
                        </p>
                      </div>
                    ) : null}
                    {v.admin ? (
                      <p
                        style={css`
                          margin: 0;
                          font-size: 14px;
                          color: #5f6670;
                          line-height: 1.55;
                        `}
                      >
                        관리자 계정은 정지할 수 없어요.
                      </p>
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
                    {v.blockBtn ? (
                      <div>
                        <button
                          onClick={v.block}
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
                          계정 정지
                        </button>
                      </div>
                    ) : null}
                    {v.blockedBtn ? (
                      <div
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                        `}
                      >
                        <button
                          onClick={v.free}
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
                          정지 풀기
                        </button>
                        <button
                          onClick={v.del}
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
                            color: #b03a1c;
                          `}
                        >
                          계정 지우기
                        </button>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </section>
            </div>
          </div>
        </main>
      </div>
    );
  }
}
