import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import { css, list } from '../../lib/view.js';
import NotificationsLogic from './logic.js';

export default class NotificationsApp extends NotificationsLogic {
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
            href="#/"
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
            알림
          </h1>
          <div
            style={css`
              min-width: 44px;
              display: flex;
              justify-content: flex-end;
            `}
          >
            <button
              onClick={v.readAll}
              style={css`
                min-height: 44px;
                padding: 0;
                border: 0;
                background: transparent;
                color: #241f1a;
                font:
                  400 16px Pretendard,
                  sans-serif;
              `}
            >
              읽음
            </button>
          </div>
        </div>
        <div
          role="tablist"
          aria-label="알림과 친구"
          style={css`
            flex: none;
            display: flex;
            padding: 0 20px;
            border-bottom: 1px solid #d8cabb;
          `}
        >
          <button
            role="tab"
            aria-selected={v.A}
            onClick={v.toNews}
            style={css`
              flex: 1;
              min-height: 48px;
              padding: 0;
              border: 0;
              border-bottom: 2px solid ${v.AL};
              background: transparent;
              color: ${v.AC};
              font:
                400 17px Pretendard,
                sans-serif;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 7px;
            `}
          >
            소식
            {v.n1 ? (
              <span
                style={css`
                  min-width: 20px;
                  height: 20px;
                  box-sizing: border-box;
                  padding: 0 6px;
                  border-radius: 999px;
                  background: #9a3b24;
                  color: #fbf6ef;
                  font-size: 14px;
                  font-weight: 700;
                  display: inline-grid;
                  place-items: center;
                `}
              >
                {v.n1}
              </span>
            ) : null}
          </button>
          <button
            role="tab"
            aria-selected={v.F}
            onClick={v.toFriends}
            style={css`
              flex: 1;
              min-height: 48px;
              padding: 0;
              border: 0;
              border-bottom: 2px solid ${v.FL};
              background: transparent;
              color: ${v.FC};
              font:
                400 17px Pretendard,
                sans-serif;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 7px;
            `}
          >
            친구
            {v.n2 ? (
              <span
                style={css`
                  min-width: 20px;
                  height: 20px;
                  box-sizing: border-box;
                  padding: 0 6px;
                  border-radius: 999px;
                  background: #9a3b24;
                  color: #fbf6ef;
                  font-size: 14px;
                  font-weight: 700;
                  display: inline-grid;
                  place-items: center;
                `}
              >
                {v.n2}
              </span>
            ) : null}
          </button>
        </div>
        <div
          style={css`
            flex: 1 0 auto;
            padding: 0 20px 28px;
          `}
        >
          {v.msg ? (
            <div
              role="status"
              style={css`
                padding: 12px 16px;
                margin: 14px 0 0;
                border-radius: 18px;
                background: #dfe5d6;
                color: #3d6146;
                font-size: 16px;
                font-weight: 400;
              `}
            >
              {v.msg}
            </div>
          ) : null}
          {v.A ? (
            <div>
              {list(v.nws).map((x, i) => (
                <Fragment key={i}>
                  <a
                    href={x.h}
                    onClick={x.go}
                    style={css`
                      display: flex;
                      gap: 14px;
                      align-items: flex-start;
                      padding: 16px 0;
                      border-bottom: 1px solid #d8cabb;
                    `}
                  >
                    <span
                      style={css`
                        position: relative;
                        width: 44px;
                        height: 44px;
                        border-radius: 12px;
                        background: rgba(190, 170, 150, 0.2);
                        display: grid;
                        place-items: center;
                        flex: none;
                      `}
                    >
                      <Icon name="megaphone" size={21} />
                      {x.un ? (
                        <i
                          style={css`
                            position: absolute;
                            right: -3px;
                            top: -3px;
                            width: 10px;
                            height: 10px;
                            border: 2px solid #f9f3eb;
                            border-radius: 50%;
                            background: #b5452e;
                          `}
                        />
                      ) : null}
                    </span>
                    <span
                      style={css`
                        flex: 1;
                        min-width: 0;
                        display: flex;
                        flex-direction: column;
                        gap: 3px;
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
                          font-size: 16px;
                          font-weight: 400;
                          color: #4a3e35;
                          line-height: 1.5;
                        `}
                      >
                        {x.n}
                      </span>
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 400;
                          color: #51463d;
                          line-height: 1.5;
                        `}
                      >
                        {x.at}
                      </span>
                    </span>
                  </a>
                </Fragment>
              ))}
              {v.Pnws?.on ? (
                <div
                  data-pg="nws"
                  role="navigation"
                  aria-label="쪽 넘기기"
                  style={css`
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 4px;
                    padding: 12px 0;
                  `}
                >
                  <button
                    aria-label="앞 쪽"
                    onClick={v.Pnws?.prev}
                    style={css`
                      width: 40px;
                      opacity: ${v.Pnws?.po};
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
                  {list(v.Pnws?.ps).map((g, i) => (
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
                    onClick={v.Pnws?.next}
                    style={css`
                      width: 40px;
                      opacity: ${v.Pnws?.no};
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
              {v.yes ? (
                <div
                  style={css`
                    display: flex;
                    gap: 14px;
                    align-items: flex-start;
                    padding: 16px 0;
                    border-bottom: 1px solid #d8cabb;
                  `}
                >
                  <span
                    style={css`
                      position: relative;
                      width: 44px;
                      height: 44px;
                      border-radius: 12px;
                      background: rgba(190, 170, 150, 0.2);
                      display: grid;
                      place-items: center;
                      flex: none;
                    `}
                  >
                    <Icon name="pencil" size={21} />
                    {v.un ? (
                      <i
                        style={css`
                          position: absolute;
                          right: -3px;
                          top: -3px;
                          width: 10px;
                          height: 10px;
                          border: 2px solid #f9f3eb;
                          border-radius: 50%;
                          background: #b5452e;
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
                      삼양라운드힐은 어땠나요? 다녀온 이야기를 남겨 주세요
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      오늘 오후 1시
                    </span>
                    <div
                      style={css`
                        display: flex;
                        flex-wrap: wrap;
                        gap: 8px;
                        padding-top: 8px;
                      `}
                    >
                      <a
                        href="#/review"
                        onClick={v.rv}
                        style={css`
                          letter-spacing: 0;
                          min-height: 44px;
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
                        `}
                      >
                        리뷰 쓰기
                      </a>
                    </div>
                  </div>
                </div>
              ) : null}
              {v.yes ? (
                <div
                  style={css`
                    display: flex;
                    gap: 14px;
                    align-items: flex-start;
                    padding: 16px 0;
                    border-bottom: 1px solid #d8cabb;
                  `}
                >
                  <span
                    style={css`
                      position: relative;
                      width: 44px;
                      height: 44px;
                      border-radius: 12px;
                      background: rgba(190, 170, 150, 0.2);
                      display: grid;
                      place-items: center;
                      flex: none;
                    `}
                  >
                    <Icon name="route" size={21} />
                    {v.invU ? (
                      <i
                        style={css`
                          position: absolute;
                          right: -3px;
                          top: -3px;
                          width: 10px;
                          height: 10px;
                          border: 2px solid #f9f3eb;
                          border-radius: 50%;
                          background: #b5452e;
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
                      민지님이 봄에는 고창 메밀밭 여행에 초대했어요
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      어제
                    </span>
                    {v.inv ? (
                      <div
                        style={css`
                          display: flex;
                          flex-wrap: wrap;
                          gap: 8px;
                          padding-top: 8px;
                        `}
                      >
                        <button
                          onClick={v.join}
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
                            min-height: 44px;
                            padding: 0 18px;
                          `}
                        >
                          함께 가기
                        </button>
                        <button
                          onClick={v.skip}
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
                            min-height: 44px;
                            padding: 0 18px;
                          `}
                        >
                          안 갈래요
                        </button>
                      </div>
                    ) : null}
                    {v.invT ? (
                      <span
                        style={css`
                          font-size: 16px;
                          font-weight: 500;
                          color: #4a3e35;
                        `}
                      >
                        {v.invT}
                      </span>
                    ) : null}
                  </div>
                </div>
              ) : null}
              {v.yes ? (
                <div
                  style={css`
                    display: flex;
                    gap: 14px;
                    align-items: flex-start;
                    padding: 16px 0;
                    border-bottom: 1px solid #d8cabb;
                  `}
                >
                  <span
                    style={css`
                      position: relative;
                      width: 44px;
                      height: 44px;
                      border-radius: 12px;
                      background: rgba(190, 170, 150, 0.2);
                      display: grid;
                      place-items: center;
                      flex: none;
                    `}
                  >
                    <Icon name="map-pin" size={21} />
                  </span>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 4px;
                      min-width: 0;
                      flex: 1;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 17px;
                        font-weight: 500;
                        color: #241f1a;
                        line-height: 1.5;
                      `}
                    >
                      찾아 달라고 하신 장면을 지도에 올렸어요
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      12월 26일
                    </span>
                  </div>
                </div>
              ) : null}
              {v.yes ? (
                <div
                  style={css`
                    display: flex;
                    gap: 14px;
                    align-items: flex-start;
                    padding: 16px 0;
                    border-bottom: 1px solid #d8cabb;
                  `}
                >
                  <span
                    style={css`
                      position: relative;
                      width: 44px;
                      height: 44px;
                      border-radius: 12px;
                      background: rgba(190, 170, 150, 0.2);
                      display: grid;
                      place-items: center;
                      flex: none;
                    `}
                  >
                    <Icon name="users" size={21} />
                  </span>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 4px;
                      min-width: 0;
                      flex: 1;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 17px;
                        font-weight: 500;
                        color: #241f1a;
                        line-height: 1.5;
                      `}
                    >
                      도현님이 도깨비 따라 강원에 들어왔어요
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      12월 24일
                    </span>
                  </div>
                </div>
              ) : null}
              {v.yes ? (
                <div
                  style={css`
                    display: flex;
                    gap: 14px;
                    align-items: flex-start;
                    padding: 16px 0;
                    border-bottom: 1px solid #d8cabb;
                  `}
                >
                  <span
                    style={css`
                      position: relative;
                      width: 44px;
                      height: 44px;
                      border-radius: 12px;
                      background: rgba(190, 170, 150, 0.2);
                      display: grid;
                      place-items: center;
                      flex: none;
                    `}
                  >
                    <Icon name="pencil-line" size={21} />
                  </span>
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 4px;
                      min-width: 0;
                      flex: 1;
                    `}
                  >
                    <span
                      style={css`
                        font-size: 17px;
                        font-weight: 500;
                        color: #241f1a;
                        line-height: 1.5;
                      `}
                    >
                      민지님이 도깨비 따라 강원 일정을 고쳤어요
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      12월 24일
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
          {v.F ? (
            <div
              style={css`
                padding-top: 20px;
              `}
            >
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 24px;
                `}
              >
                {v.asked ? (
                  <section>
                    <h2
                      style={css`
                        font-size: 18px;
                        font-weight: 600;
                        color: #241f1a;
                        margin: 0;
                        letter-spacing: -0.015em;
                      `}
                    >
                      받은 요청
                    </h2>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        min-height: 74px;
                        border-bottom: 1px solid #d8cabb;
                      `}
                    >
                      <span
                        aria-hidden="true"
                        style={css`
                          width: 42px;
                          height: 42px;
                          border-radius: 50%;
                          background: #dccfc0;
                          color: #241f1a;
                          display: grid;
                          place-items: center;
                          font-size: 16px;
                          font-weight: 700;
                          flex: none;
                        `}
                      >
                        하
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
                            font-size: 17px;
                            font-weight: 400;
                            color: #241f1a;
                          `}
                        >
                          하린
                        </span>
                        <span
                          style={css`
                            font-size: 15px;
                            font-weight: 400;
                            color: #51463d;
                          `}
                        >
                          친구가 되고 싶어 해요
                        </span>
                      </div>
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
                          min-height: 44px;
                          padding: 0 18px;
                        `}
                      >
                        받기
                      </button>
                      <button
                        onClick={v.no}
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
                          min-height: 44px;
                          padding: 0 18px;
                        `}
                      >
                        거절
                      </button>
                    </div>
                  </section>
                ) : null}
                <section>
                  <h2
                    style={css`
                      font-size: 18px;
                      font-weight: 600;
                      color: #241f1a;
                      margin: 0;
                      letter-spacing: -0.015em;
                    `}
                  >
                    {'내 친구 '}
                    {v.fn}명
                  </h2>
                  {list(v.fl).map((p, i) => (
                    <Fragment key={i}>
                      <div
                        style={css`
                          display: flex;
                          align-items: center;
                          gap: 12px;
                          min-height: 64px;
                          border-bottom: 1px solid #d8cabb;
                        `}
                      >
                        <span
                          aria-hidden="true"
                          style={css`
                            width: 42px;
                            height: 42px;
                            border-radius: 50%;
                            background: #dccfc0;
                            display: grid;
                            place-items: center;
                            font-size: 17px;
                            font-weight: 700;
                            flex: none;
                          `}
                        >
                          {p.a}
                        </span>
                        <span
                          style={css`
                            flex: 1;
                            min-width: 0;
                            font-size: 17px;
                            font-weight: 400;
                          `}
                        >
                          {p.t}
                        </span>
                        <button
                          onClick={p.cut}
                          style={css`
                            min-height: 44px;
                            padding: 0 4px;
                            border: 0;
                            background: transparent;
                            color: ${p.cc};
                            font:
                              500 16px Pretendard,
                              sans-serif;
                          `}
                        >
                          {p.ct}
                        </button>
                      </div>
                    </Fragment>
                  ))}
                </section>
                {v.sentOn ? (
                  <section>
                    <h2
                      style={css`
                        font-size: 18px;
                        font-weight: 600;
                        color: #241f1a;
                        margin: 0;
                        letter-spacing: -0.015em;
                      `}
                    >
                      보낸 요청
                    </h2>
                    {list(v.sent).map((p, i) => (
                      <Fragment key={i}>
                        <div
                          style={css`
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            min-height: 64px;
                            border-bottom: 1px solid #d8cabb;
                          `}
                        >
                          <span
                            aria-hidden="true"
                            style={css`
                              width: 42px;
                              height: 42px;
                              border-radius: 50%;
                              background: #dccfc0;
                              display: grid;
                              place-items: center;
                              font-size: 17px;
                              font-weight: 700;
                              flex: none;
                            `}
                          >
                            {p.a}
                          </span>
                          <span
                            style={css`
                              flex: 1;
                              min-width: 0;
                              font-size: 17px;
                              font-weight: 400;
                            `}
                          >
                            {p.t}
                          </span>
                          <button
                            onClick={p.cut}
                            style={css`
                              min-height: 44px;
                              padding: 0 4px;
                              border: 0;
                              background: transparent;
                              color: #51463d;
                              font:
                                500 16px Pretendard,
                                sans-serif;
                            `}
                          >
                            취소
                          </button>
                        </div>
                      </Fragment>
                    ))}
                  </section>
                ) : null}
                <section
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                  `}
                >
                  <h2
                    style={css`
                      font-size: 18px;
                      font-weight: 600;
                      color: #241f1a;
                      margin: 0;
                      letter-spacing: -0.015em;
                    `}
                  >
                    친구 추가
                  </h2>
                  <div
                    style={css`
                      display: flex;
                      gap: 8px;
                    `}
                  >
                    <input
                      aria-label="친구 코드"
                      value={v.code}
                      onChange={v.setCode}
                      maxLength="8"
                      placeholder="친구 코드 여덟 자리"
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
                        flex: 1;
                        min-width: 0;
                      `}
                    />
                    <button
                      onClick={v.ask1}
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
                      요청
                    </button>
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
                          font-size: 16px;
                          font-weight: 400;
                          color: #9a3b24;
                          line-height: 1.45;
                        `}
                      >
                        {v.err}
                      </p>
                    ) : null}
                  </div>
                  <p
                    style={css`
                      margin: 0;
                      font-size: 15px;
                      color: #51463d;
                      line-height: 1.55;
                    `}
                  >
                    내 코드를 알려 주면 친구가 나를 찾을 수 있어요.
                  </p>
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      justify-content: space-between;
                      padding: 6px 8px 6px 18px;
                      border-radius: 18px;
                      background: rgba(190, 170, 150, 0.2);
                    `}
                  >
                    <span
                      style={css`
                        font-size: 20px;
                        font-weight: 700;
                        letter-spacing: 0.06em;
                      `}
                    >
                      RT7K2MQ4
                    </span>
                    <button
                      onClick={v.copy}
                      style={css`
                        letter-spacing: 0;
                        min-height: 46px;
                        padding: 0 18px;
                        border: 0;
                        border-radius: 999px;
                        background: transparent;
                        color: #51463d;
                        font:
                          400 16px Pretendard,
                          sans-serif;
                        color: #241f1a;
                        display: inline-flex;
                        align-items: center;
                        gap: 6px;
                      `}
                    >
                      <Icon name="copy" size={17} />
                      {v.copyT}
                    </button>
                  </div>
                </section>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    );
  }
}
