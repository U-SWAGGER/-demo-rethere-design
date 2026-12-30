import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import * as img from '../../data/images.js';
import { css, list } from '../../lib/view.js';
import TripLogLogic from './logic.js';

export default class TripLogWeb extends TripLogLogic {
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
        <section
          className="hero"
          style={css`
            position: relative;
            overflow: hidden;
            min-height: 508px;
            background: transparent;
          `}
        >
          <div
            className="film-slide"
            style={css`
              position: absolute;
              right: 0;
              top: 0;
              width: 880px;
              aspect-ratio: 1536 / 900;
            `}
          >
            <img
              className="plain"
              src={img.filmReel}
              alt="도깨비, 미스터 션샤인, 응답하라 1994 장면이 담긴 필름이 릴에서 풀려 나오는 모습"
              style={css`
                display: block;
                width: 100%;
                height: 100%;
              `}
            />
            <canvas
              ref={v.film}
              width="1536"
              height="900"
              aria-hidden="true"
              style={css`
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
              `}
            >
              <img src={img.coverGoblin} alt="" />
              <img src={img.coverSunshine} alt="" />
              <img src={img.coverReply1994} alt="" />
              <img src={img.reelDisc} alt="" />
            </canvas>
          </div>
          <button
            aria-label={v.flab}
            onClick={v.fflip}
            style={css`
              position: absolute;
              right: 24px;
              bottom: 16px;
              z-index: 2;
              width: 44px;
              height: 44px;
              padding: 0;
              border: 0;
              border-radius: 50%;
              background: rgba(240, 230, 220, 0.9);
              color: #241f1a;
              display: grid;
              place-items: center;
            `}
          >
            {v.fon ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
                style={css`
                  flex: none;
                  display: block;
                `}
              >
                <path d="M8.500 5v14M15.500 5v14" />
              </svg>
            ) : null}
            {v.foff ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                style={css`
                  flex: none;
                  display: block;
                `}
              >
                <path d="M8 5.200v13.600L19 12z" />
              </svg>
            ) : null}
          </button>
          <div
            style={css`
              position: relative;
            `}
          >
            <SiteHeader nav={v.nav} active="records" chip />
            <div
              style={css`
                max-width: 1200px;
                margin: 0 auto;
                box-sizing: border-box;
                padding: 60px 32px 0;
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                gap: 12px;
              `}
            >
              <h1
                style={css`
                  margin: 0;
                  font-size: 46px;
                  font-weight: 700;
                  letter-spacing: 0.01em;
                  line-height: 1.3;
                `}
              >
                {v.t}
              </h1>
              <span
                style={css`
                  font-size: 18px;
                  font-weight: 500;
                  color: #4a3e35;
                  line-height: 1.5;
                `}
              >
                {v.by}
              </span>
              <div
                style={css`
                  display: flex;
                  align-items: center;
                  gap: 10px;
                  flex-wrap: wrap;
                  padding-top: 6px;
                `}
              >
                <a
                  href="#/trip"
                  onClick={v.take}
                  style={css`
                    letter-spacing: 0;
                    min-height: 50px;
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
                  <Icon name="copy-plus" size={18} />이 일정으로 다시 가기
                </a>
                <button
                  onClick={v.copy}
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
                    min-height: 50px;
                  `}
                >
                  <Icon name="link" size={18} />
                  {v.link}
                </button>
              </div>
            </div>
          </div>
        </section>
        <main
          style={css`
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            box-sizing: border-box;
            padding: 32px;
            display: flex;
            flex-direction: column;
            gap: 64px;
            padding-top: 60px;
            padding-bottom: 64px;
          `}
        >
          {list(v.list).map((x, i) => (
            <Fragment key={i}>
              <article
                style={css`
                  display: flex;
                  flex-wrap: wrap;
                  gap: 24px 48px;
                  align-items: center;
                  flex-direction: ${x.dir};
                `}
              >
                <div
                  style={css`
                    flex: 1 1 420px;
                    min-width: 0;
                  `}
                >
                  <span
                    style={css`
                      position: relative;
                      display: grid;
                      place-items: center;
                      flex: none;
                      width: 100%;
                      height: 360px;
                      border-radius: 18px;
                      overflow: hidden;
                      background: linear-gradient(160deg, #e8dccf, #d3c5b5);
                      color: #5a4e44;
                    `}
                  >
                    {x.no ? <Icon name="map-pin" size={40} /> : null}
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
                </div>
                <div
                  style={css`
                    flex: 1 1 380px;
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                  `}
                >
                  <div
                    style={css`
                      display: flex;
                      flex-direction: column;
                      gap: 6px;
                      min-width: 0;
                    `}
                  >
                    <a href="#/place" onClick={x.open} style={css``}>
                      <h2
                        style={css`
                          margin: 0;
                          font-size: 28px;
                          font-weight: 600;
                          letter-spacing: 0.01em;
                          line-height: 1.3;
                        `}
                      >
                        {x.t}
                      </h2>
                    </a>
                    <div
                      style={css`
                        display: flex;
                        align-items: center;
                        gap: 10px;
                      `}
                    >
                      <span
                        role="img"
                        aria-label={`별점 ${x.star}점`}
                        style={css`
                          display: inline-flex;
                          gap: 2px;
                        `}
                      >
                        {list(x.stars).map((q, k) => (
                          <Fragment key={k}>
                            <svg
                              width="17"
                              height="17"
                              viewBox="0 0 24 24"
                              fill={q.f}
                              stroke={q.s}
                              strokeWidth="1.5"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
                            </svg>
                          </Fragment>
                        ))}
                      </span>
                      <span
                        style={css`
                          font-size: 16px;
                          font-weight: 400;
                          color: #51463d;
                          line-height: 1.5;
                        `}
                      >
                        {x.d}
                      </span>
                    </div>
                  </div>
                  <span
                    style={css`
                      font-size: 18px;
                      font-weight: 400;
                      color: #3a2f28;
                      line-height: 1.5;
                      line-height: 1.75;
                    `}
                  >
                    {x.txt}
                  </span>
                  <div
                    style={css`
                      display: grid;
                      grid-template-columns: 1fr 1fr;
                      border-radius: 18px;
                      overflow: hidden;
                    `}
                  >
                    <div
                      style={css`
                        padding: 16px 18px;
                        background: #241f1a;
                        display: flex;
                        flex-direction: column;
                        gap: 6px;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 500;
                          color: #d3c5b6;
                          line-height: 1.5;
                        `}
                      >
                        {x.y}
                      </span>
                      <span
                        style={css`
                          font-size: 17px;
                          font-weight: 400;
                          color: #fbf6ef;
                          line-height: 1.5;
                        `}
                      >
                        {x.sc}
                      </span>
                    </div>
                    <div
                      style={css`
                        padding: 16px 18px;
                        background: rgba(190, 170, 150, 0.2);
                        display: flex;
                        flex-direction: column;
                        gap: 6px;
                      `}
                    >
                      <span
                        style={css`
                          font-size: 15px;
                          font-weight: 500;
                          color: #51463d;
                        `}
                      >
                        지금
                      </span>
                      <span
                        style={css`
                          font-size: 17px;
                          font-weight: 400;
                          color: #241f1a;
                          line-height: 1.5;
                        `}
                      >
                        {x.look}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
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
          {v.none ? (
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
                아직 쓴 리뷰가 없어요
              </b>
              <span
                style={css`
                  font-size: 16px;
                  color: #51463d;
                `}
              >
                다녀온 곳의 리뷰를 쓰면 여기에 모여요.
              </span>
              <a
                href="#/trip"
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
                일정 열기
              </a>
            </div>
          ) : null}
        </main>
      </div>
    );
  }
}
