import Icon from '../../components/Icon.jsx';
import * as img from '../../data/images.js';
import { LOGO } from '../../data/shapes.js';
import { css } from '../../lib/view.js';
import InviteLogic from './logic.js';

export default class InviteApp extends InviteLogic {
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
            position: relative;
            flex: 1;
            overflow: hidden;
          `}
        >
          <div
            className="film-slide"
            style={css`
              position: absolute;
              right: 0;
              top: 44px;
              width: 460px;
              aspect-ratio: 1536 / 900;
              -webkit-mask-image: linear-gradient(to bottom, transparent, #000 52px);
              mask-image: linear-gradient(to bottom, transparent, #000 52px);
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
              width="1024"
              height="600"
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
              right: 14px;
              top: 276px;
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
              padding: 59px 24px 0;
              display: flex;
              flex-direction: column;
              gap: 12px;
            `}
          >
            <a
              href="#/"
              aria-label="RE:THERE 홈"
              style={css`
                color: #241f1a;
                min-height: 44px;
                display: inline-flex;
                align-items: center;
                align-self: center;
              `}
            >
              <svg
                width="122"
                height="17.4"
                viewBox="8.4 69.0 636.6 90.9"
                aria-hidden="true"
                style={css`
                  flex: none;
                  display: block;
                `}
              >
                <path d={LOGO} fill="#241f1a" />
              </svg>
            </a>
            <div
              style={css`
                height: 210px;
              `}
            />
            <span
              style={css`
                font-size: 18px;
                font-weight: 500;
                color: #4a3e35;
                line-height: 1.5;
              `}
            >
              {v.who}
            </span>
            <h1
              style={css`
                margin: 0;
                font-size: 30px;
                font-weight: 700;
                letter-spacing: 0.01em;
                line-height: 1.3;
                letter-spacing: 0.01em;
              `}
            >
              {v.t}
            </h1>
            <span
              style={css`
                font-size: 17px;
                font-weight: 400;
                color: #241f1a;
                line-height: 1.5;
              `}
            >
              {v.d}
            </span>
            <p
              style={css`
                font-size: 17px;
                font-weight: 400;
                color: #4a3e35;
                margin: 0;
                line-height: 1.6;
              `}
            >
              들어오면 일정을 함께 고치고, 정산과 메모도 같이 써요.
            </p>
            <div
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
                padding-top: 6px;
              `}
            >
              <a
                href="#/trip"
                style={css`
                  letter-spacing: 0;
                  min-height: 54px;
                  box-sizing: border-box;
                  padding: 0 22px;
                  border-radius: 999px;
                  background: #241f1a;
                  color: #fbf6ef;
                  font-size: 18px;
                  font-weight: 400;
                  display: inline-flex;
                  align-items: center;
                  justify-content: center;
                  gap: 8px;
                  flex: 1 1 100%;
                `}
              >
                함께 가기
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
                  min-height: 54px;
                  border-radius: 999px;
                  padding: 0 18px;
                  flex: 1 1 100%;
                `}
              >
                <Icon name="link" size={18} />
                {v.cp}
              </button>
            </div>
            <span
              style={css`
                font-size: 15px;
                font-weight: 400;
                color: #51463d;
              `}
            >
              1월 5일까지 쓸 수 있어요. 로그인이 필요해요.
            </span>
          </div>
        </div>
      </div>
    );
  }
}
