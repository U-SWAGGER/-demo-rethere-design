import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import TabBar from '../../components/TabBar.jsx';
import { css, list } from '../../lib/view.js';
import MeLogic from './logic.js';

export default class MeApp extends MeLogic {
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
            flex: 1 0 auto;
            padding: 12px 20px 104px;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-direction: column;
              gap: 20px;
            `}
          >
            <div
              style={css`
                display: flex;
                align-items: center;
                gap: 14px;
              `}
            >
              <span
                aria-hidden="true"
                style={css`
                  width: 60px;
                  height: 60px;
                  border-radius: 50%;
                  background: #dccfc0;
                  display: grid;
                  place-items: center;
                  font-size: 22px;
                  font-weight: 700;
                  flex: none;
                `}
              >
                {v.a}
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
                <h1
                  style={css`
                    margin: 0;
                    font-size: 25px;
                    font-weight: 700;
                    letter-spacing: 0.01em;
                    line-height: 1.3;
                  `}
                >
                  {v.me}
                </h1>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #51463d;
                    line-height: 1.5;
                  `}
                >
                  {v.by}
                </span>
              </div>
              <button
                onClick={v.edGo}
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
                  font-size: 15px;
                `}
              >
                이름 바꾸기
              </button>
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
            {v.ed ? (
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
                    htmlFor="nm"
                    style={css`
                      font-size: 16px;
                      font-weight: 400;
                    `}
                  >
                    새 이름
                  </label>
                  <input
                    id="nm"
                    type="text"
                    maxLength="12"
                    autoComplete="off"
                    value={v.nm}
                    onChange={v.setNm}
                    placeholder="12자까지"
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
                    onClick={v.ok}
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
                    바꾸기
                  </button>
                  <button
                    onClick={v.edGo}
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
              <a
                href="#/saved"
                style={css`
                  min-height: 58px;
                  display: flex;
                  align-items: center;
                  gap: 14px;
                  border-bottom: 1px solid #d8cabb;
                `}
              >
                <Icon name="bookmark" size={21} />
                <span
                  style={css`
                    font-size: 17px;
                    font-weight: 400;
                    color: #241f1a;
                    flex: 1;
                  `}
                >
                  저장한 곳
                </span>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #51463d;
                    line-height: 1.5;
                  `}
                >
                  {v.svn}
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
              </a>
              <a
                href="#/records"
                style={css`
                  min-height: 58px;
                  display: flex;
                  align-items: center;
                  gap: 14px;
                  border-bottom: 1px solid #d8cabb;
                `}
              >
                <Icon name="notebook-pen" size={21} />
                <span
                  style={css`
                    font-size: 17px;
                    font-weight: 400;
                    color: #241f1a;
                    flex: 1;
                  `}
                >
                  내 기록
                </span>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #51463d;
                    line-height: 1.5;
                  `}
                >
                  {v.rec}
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
              </a>
              <a
                href="#/noti"
                onClick={v.toF}
                style={css`
                  min-height: 58px;
                  display: flex;
                  align-items: center;
                  gap: 14px;
                  border-bottom: 1px solid #d8cabb;
                `}
              >
                <Icon name="users" size={21} />
                <span
                  style={css`
                    font-size: 17px;
                    font-weight: 400;
                    color: #241f1a;
                    flex: 1;
                  `}
                >
                  친구
                </span>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #51463d;
                    line-height: 1.5;
                  `}
                >
                  {v.frn}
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
              </a>
              <a
                href="#/community"
                onClick={v.toR}
                style={css`
                  min-height: 58px;
                  display: flex;
                  align-items: center;
                  gap: 14px;
                  border-bottom: 1px solid #d8cabb;
                `}
              >
                <Icon name="search-check" size={21} />
                <span
                  style={css`
                    font-size: 17px;
                    font-weight: 400;
                    color: #241f1a;
                    flex: 1;
                  `}
                >
                  찾아 주세요에 올린 장면
                </span>
                <span
                  style={css`
                    font-size: 15px;
                    font-weight: 400;
                    color: #51463d;
                    line-height: 1.5;
                  `}
                >
                  {v.rqn}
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
              </a>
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
                  font-size: 19px;
                  font-weight: 600;
                  color: #241f1a;
                  margin: 0;
                  letter-spacing: -0.015em;
                `}
              >
                투표하고 기다리는 장면
              </h2>
              <div>
                {list(v.rqs).map((x, i) => (
                  <Fragment key={i}>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 10px;
                        min-height: 66px;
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
                          {x.sc}
                        </span>
                      </div>
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 400;
                          color: ${x.c};
                          flex: none;
                        `}
                      >
                        {x.st}
                      </span>
                    </div>
                  </Fragment>
                ))}
                {v.Prqs?.on ? (
                  <div
                    data-pg="rqs"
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
                      onClick={v.Prqs?.prev}
                      style={css`
                        width: 40px;
                        opacity: ${v.Prqs?.po};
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
                    {list(v.Prqs?.ps).map((g, i) => (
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
                      onClick={v.Prqs?.next}
                      style={css`
                        width: 40px;
                        opacity: ${v.Prqs?.no};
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
                  font-size: 19px;
                  font-weight: 600;
                  color: #241f1a;
                  margin: 0;
                  letter-spacing: -0.015em;
                `}
              >
                알림과 지도
              </h2>
              <div>
                {list(v.sws).map((x, i) => (
                  <Fragment key={i}>
                    <div
                      style={css`
                        min-height: 68px;
                        display: flex;
                        align-items: center;
                        gap: 16px;
                        border-bottom: 1px solid #d8cabb;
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
                        role="switch"
                        aria-checked={x.on}
                        aria-label={x.t}
                        onClick={x.go}
                        style={css`
                          width: 56px;
                          height: 44px;
                          flex: none;
                          padding: 7px 2px;
                          border: 0;
                          background: transparent;
                        `}
                      >
                        <span
                          style={css`
                            display: flex;
                            justify-content: ${x.pos};
                            box-sizing: border-box;
                            width: 52px;
                            height: 30px;
                            padding: 3px;
                            border-radius: 999px;
                            background: ${x.bg};
                          `}
                        >
                          <i
                            style={css`
                              width: 24px;
                              height: 24px;
                              border-radius: 50%;
                              background: #f9f3eb;
                            `}
                          />
                        </span>
                      </button>
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
            <div
              style={css`
                display: flex;
                align-items: center;
                gap: 6px;
              `}
            >
              <a
                href="#/"
                onClick={v.out}
                style={css`
                  letter-spacing: 0;
                  min-height: 46px;
                  padding: 0 18px;
                  border: 1px solid #bfae9d;
                  border-radius: 999px;
                  font-size: 16px;
                  font-weight: 400;
                  display: inline-flex;
                  align-items: center;
                  gap: 8px;
                `}
              >
                <Icon name="log-out" size={18} />
                로그아웃
              </a>
              <button
                onClick={v.byeGo}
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
                  padding: 0 12px;
                `}
              >
                탈퇴하기
              </button>
            </div>
            {v.byeOn ? (
              <div
                style={css`
                  padding: 18px 20px;
                  border: 1px solid #d6a894;
                  border-radius: 18px;
                  background: #f6e8de;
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
                  정말 탈퇴할까요?
                </b>
                <span
                  style={css`
                    font-size: 16px;
                    color: #4a3e35;
                    line-height: 1.55;
                  `}
                >
                  리뷰와 사진, 저장한 곳, 혼자 쓰던 여행이 모두 지워지고 되돌릴 수 없어요.
                </span>
                <div
                  style={css`
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                  `}
                >
                  <a
                    href="#/"
                    onClick={v.bye}
                    style={css`
                      letter-spacing: 0;
                      min-height: 46px;
                      box-sizing: border-box;
                      padding: 0 20px;
                      border-radius: 999px;
                      background: #9a3b24;
                      color: #fbf6ef;
                      font-size: 17px;
                      font-weight: 400;
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      gap: 8px;
                    `}
                  >
                    탈퇴하기
                  </a>
                  <button
                    onClick={v.byeGo}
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
                padding-top: 6px;
                border-top: 1px solid #d8cabb;
              `}
            >
              <button
                onClick={v.rst}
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
                  padding: 0;
                  font-weight: 500;
                `}
              >
                예시 내용 처음으로 되돌리기 (시안 확인용)
              </button>
            </div>
          </div>
        </div>
        <TabBar on={4} />
      </div>
    );
  }
}
