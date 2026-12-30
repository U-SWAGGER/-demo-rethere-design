import { Fragment } from 'react';
import AdminHeader from '../../components/AdminHeader.jsx';
import AdminSidebar from '../../components/AdminSidebar.jsx';
import Icon from '../../components/Icon.jsx';
import { css, list } from '../../lib/view.js';
import AdminChangesLogic from './AdminChanges.logic.js';

export default class AdminChanges extends AdminChangesLogic {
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
          <AdminSidebar counts={v.sb} active="changes" />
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
                  변경 이력
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #5f6670;
                    line-height: 1.5;
                  `}
                >
                  장소를 고르면 누가 무엇을 바꿨는지 보여요. 잘못 고친 값은 되돌릴 수 있어요.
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
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                    min-width: 0;
                  `}
                >
                  <input
                    id="hq"
                    aria-label="장소 찾기"
                    autoComplete="off"
                    maxLength="300"
                    value={v.q}
                    onChange={v.setQ}
                    placeholder="장소 이름"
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
                    max-height: 640px;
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
                    <ol
                      style={css`
                        list-style: none;
                        margin: 0;
                        padding: 0;
                      `}
                    >
                      {list(v.log).map((e, i) => (
                        <Fragment key={i}>
                          <li
                            style={css`
                              padding: 16px 0;
                              border-bottom: 1px solid #e6e8eb;
                              display: flex;
                              flex-wrap: wrap;
                              align-items: center;
                              gap: 12px 20px;
                            `}
                          >
                            <div
                              style={css`
                                flex: 1 1 340px;
                                min-width: 0;
                                display: flex;
                                flex-direction: column;
                                gap: 6px;
                              `}
                            >
                              <span
                                style={css`
                                  font-size: 14px;
                                  color: #5f6670;
                                `}
                              >
                                {e.at}
                                {', '}
                                {e.who}
                              </span>
                              <b
                                style={css`
                                  font-size: 16px;
                                `}
                              >
                                {e.f}
                              </b>
                              <span
                                style={css`
                                  font-size: 15px;
                                  line-height: 1.55;
                                `}
                              >
                                <s
                                  style={css`
                                    color: #5f6670;
                                    text-decoration-thickness: 1px;
                                  `}
                                >
                                  {e.b}
                                </s>
                                <br />
                                {e.a}
                              </span>
                            </div>
                            {e.can ? (
                              <button
                                onClick={e.undo}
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
                                이전 값으로 되돌리기
                              </button>
                            ) : null}
                            {e.no ? (
                              <span
                                style={css`
                                  font-size: 14px;
                                  color: #5f6670;
                                `}
                              >
                                {e.no}
                              </span>
                            ) : null}
                          </li>
                        </Fragment>
                      ))}
                    </ol>
                    {v.empty ? (
                      <p
                        style={css`
                          margin: 0;
                          padding: 32px 0;
                          text-align: center;
                          font-size: 16px;
                          color: #5f6670;
                        `}
                      >
                        아직 변경한 적이 없어요.
                      </p>
                    ) : null}
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 20px;
                      `}
                    >
                      <a
                        onClick={v.toEdit}
                        href="#/admin/places"
                        style={css`
                          min-height: 44px;
                          display: inline-flex;
                          align-items: center;
                          gap: 6px;
                          font-size: 15px;
                          font-weight: 600;
                          color: #17191c;
                        `}
                      >
                        장소 자료 고치기
                        <Icon name="chevron-right" size={16} />
                      </a>
                    </div>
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
