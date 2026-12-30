import * as img from '../../data/images.js';
import { FILM_HOLES, JOURNAL_COVER, LOGO_COVER } from '../../data/shapes.js';
import { css } from '../../lib/view.js';
import '../../styles/print.css';

export default function PamphletFront() {
  return (
    <div
      style={css`
        position: relative;
        width: 1123px;
        height: 794px;
        overflow: hidden;
        background: #f7ede3;
        color: #3f3530;
        font-family: Pretendard, 'Gowun Batang', sans-serif;
      `}
    >
      <section
        style={css`
          position: absolute;
          left: 0px;
          top: 0;
          width: 367px;
          height: 794px;
          overflow: hidden;
        `}
      >
        <svg
          width="367"
          height="794"
          viewBox="0 0 367 794"
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 0;
            top: 0;
            display: block;
          `}
        >
          <path
            d="M367 420C330 440 318 480 280 500C262 548 214 560 196 610C160 640 140 700 90 720L60 794H367Z"
            fill="#efe3d8"
          />
          <path
            transform="translate(-24 706) scale(0.95)"
            d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
            fill="#e9dcd0"
          />
        </svg>
        <div
          style={css`
            position: absolute;
            left: 33px;
            top: 44px;
            width: 250px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              padding-bottom: 9px;
              border-bottom: 1px solid #c6b5a5;
              display: flex;
              align-items: center;
              gap: 12px;
              font:
                700 22px/1.25 'Gowun Batang',
                Pretendard,
                serif;
              -webkit-text-stroke: 0.55px #3f3530;
              letter-spacing: 0.01em;
              color: #3f3530;
            `}
          >
            MEMO
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              aria-hidden="true"
              style={css`
                flex: none;
                display: block;
              `}
            >
              <path
                d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                fill="#4a3e35"
              />
            </svg>
          </h2>
          <p
            style={css`
              margin: 9px 0 0;
              font:
                400 15px/1.45 Pretendard,
                'Gowun Batang',
                sans-serif;
              color: #5a4e46;
            `}
          >
            여행 중, 꼭 기억해요.
          </p>
        </div>
        <div
          style={css`
            position: absolute;
            left: 33px;
            top: 136px;
            z-index: 1;
            width: 301px;
            height: 306px;
            box-sizing: border-box;
            border: 1px solid #d5c6b8;
            border-radius: 18px;
            background: #fbf4ec;
            box-shadow: 0 1px 4px rgba(90, 70, 55, 0.18);
          `}
        >
          <i
            aria-hidden="true"
            style={css`
              position: absolute;
              left: 18px;
              top: 44px;
              right: 18px;
              height: 1px;
              background: #d9ccbf;
            `}
          />
          <i
            aria-hidden="true"
            style={css`
              position: absolute;
              left: 18px;
              top: 87px;
              right: 18px;
              height: 1px;
              background: #d9ccbf;
            `}
          />
          <i
            aria-hidden="true"
            style={css`
              position: absolute;
              left: 18px;
              top: 130px;
              right: 18px;
              height: 1px;
              background: #d9ccbf;
            `}
          />
          <i
            aria-hidden="true"
            style={css`
              position: absolute;
              left: 18px;
              top: 173px;
              right: 18px;
              height: 1px;
              background: #d9ccbf;
            `}
          />
          <i
            aria-hidden="true"
            style={css`
              position: absolute;
              left: 18px;
              top: 216px;
              right: 18px;
              height: 1px;
              background: #d9ccbf;
            `}
          />
          <i
            aria-hidden="true"
            style={css`
              position: absolute;
              left: 18px;
              top: 259px;
              right: 18px;
              height: 1px;
              background: #d9ccbf;
            `}
          />
        </div>
        <div
          style={css`
            position: absolute;
            left: 33px;
            top: 472px;
            width: 301px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              padding-bottom: 10px;
              border-bottom: 1px solid #a3948a;
              display: flex;
              align-items: center;
              gap: 10px;
              font:
                600 19px/1.3 Pretendard,
                'Gowun Batang',
                sans-serif;
            `}
          >
            여행 비상 연락처
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              aria-hidden="true"
              style={css`
                flex: none;
                display: block;
              `}
            >
              <path
                d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                fill="#4a3e35"
              />
            </svg>
          </h2>
          <div
            style={css`
              padding: 0 2px 0 12px;
            `}
          >
            <div
              style={css`
                display: flex;
                align-items: flex-end;
                gap: 14px;
                height: 36px;
              `}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={css`
                  flex: none;
                  display: block;
                `}
              >
                <path
                  d="M6.600 2.500 9.700 2 11.600 7 9.300 9.100C10.400 11.700 12.300 13.600 14.900 14.700L17 12.400 22 14.300 21.500 17.400C21.200 19.900 19.300 21.500 17 21.200 9.300 20.200 3.800 14.700 2.800 7 2.500 4.700 4.100 2.800 6.600 2.500Z"
                  fill="#3f3530"
                  fillRule="evenodd"
                />
              </svg>
              <span
                style={css`
                  width: 84px;
                  font-size: 15px;
                  line-height: 20px;
                `}
              >
                긴급 연락처
              </span>
              <i
                aria-hidden="true"
                style={css`
                  flex: 1;
                  height: 1px;
                  background: #a3948a;
                `}
              />
            </div>
            <div
              style={css`
                display: flex;
                align-items: flex-end;
                gap: 14px;
                height: 36px;
              `}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={css`
                  flex: none;
                  display: block;
                `}
              >
                <path d="M8.500 2.500h7v6h6v7h-6v6h-7v-6h-6v-7h6z" fill="#3f3530" fillRule="evenodd" />
              </svg>
              <span
                style={css`
                  width: 84px;
                  font-size: 15px;
                  line-height: 20px;
                `}
              >
                병원
              </span>
              <i
                aria-hidden="true"
                style={css`
                  flex: 1;
                  height: 1px;
                  background: #a3948a;
                `}
              />
            </div>
            <div
              style={css`
                display: flex;
                align-items: flex-end;
                gap: 14px;
                height: 36px;
              `}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={css`
                  flex: none;
                  display: block;
                `}
              >
                <path
                  d="M12 1.800 20.500 4.800V11.500C20.500 16.800 16.900 20.600 12 22.400 7.100 20.600 3.500 16.800 3.500 11.500V4.800ZM12 8.200A2.200 2.200 0 0 0 10.900 12.300L10.300 15.800H13.700L13.100 12.300A2.200 2.200 0 0 0 12 8.200Z"
                  fill="#3f3530"
                  fillRule="evenodd"
                />
              </svg>
              <span
                style={css`
                  width: 84px;
                  font-size: 15px;
                  line-height: 20px;
                `}
              >
                경찰서
              </span>
              <i
                aria-hidden="true"
                style={css`
                  flex: 1;
                  height: 1px;
                  background: #a3948a;
                `}
              />
            </div>
            <div
              style={css`
                display: flex;
                align-items: flex-end;
                gap: 14px;
                height: 36px;
              `}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                aria-hidden="true"
                style={css`
                  flex: none;
                  display: block;
                `}
              >
                <path
                  d="M21.600 2.400C20.600 1.400 18.900 1.700 17.700 2.900L14.300 6.300 4.900 3.900 3.100 5.700 10.900 9.700 7.300 13.300 4 12.800 2.600 14.200 6.700 17.300 9.800 21.400 11.200 20 10.700 16.700 14.300 13.100 18.300 20.900 20.100 19.100 17.700 9.700 21.100 6.300C22.300 5.100 22.600 3.400 21.600 2.400Z"
                  fill="#3f3530"
                  fillRule="evenodd"
                />
              </svg>
              <span
                style={css`
                  width: 84px;
                  font-size: 15px;
                  line-height: 20px;
                `}
              >
                여행자 보험
              </span>
              <i
                aria-hidden="true"
                style={css`
                  flex: 1;
                  height: 1px;
                  background: #a3948a;
                `}
              />
            </div>
          </div>
        </div>
        <img
          src={img.leafPale}
          alt=""
          style={css`
            position: absolute;
            left: 0px;
            top: 268px;
            width: 84px;
            display: block;
            opacity: 0.5;
          `}
        />
      </section>
      <section
        style={css`
          position: absolute;
          left: 367px;
          top: 0;
          width: 378px;
          height: 794px;
          overflow: hidden;
        `}
      >
        <svg
          width="378"
          height="794"
          viewBox="0 0 378 794"
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 0;
            top: 0;
            display: block;
          `}
        >
          <path d="M0 0H146C134 60 132 120 88 158C60 184 16 190 0 230Z" fill="#f0e4d9" />
          <path
            transform="translate(296 494) scale(0.8)"
            d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
            fill="#e9dcd0"
          />
        </svg>
        <img
          src={img.citySketch}
          alt=""
          style={css`
            position: absolute;
            left: -52px;
            top: 543px;
            width: 466px;
            height: 251px;
            display: block;
          `}
        />
        <svg
          width="218"
          height="53.7"
          viewBox="6 -2 650 160"
          role="img"
          aria-label="RE:THERE"
          style={css`
            display: block;
            position: absolute;
            left: 80px;
            top: 244px;
          `}
        >
          <path d={LOGO_COVER} fill="#3f3530" />
          <path d="M160 104C262 44 374 -4 592 23.500C374 -.500 266 48 160 104Z" fill="#a8968a" />
        </svg>
        <i
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 82px;
            top: 336px;
            width: 214px;
            height: 1px;
            background: #a3948a;
          `}
        />
        <p
          style={css`
            position: absolute;
            left: 0px;
            top: 366px;
            width: 378px;
            margin: 0;
            text-align: center;
            font:
              400 18px/1.85 Pretendard,
              'Gowun Batang',
              sans-serif;
            color: #3f3530;
          `}
        >
          다시, 여기.
          <br />
          그리고, 너와 함께.
        </p>
      </section>
      <section
        style={css`
          position: absolute;
          left: 745px;
          top: 0;
          width: 378px;
          height: 794px;
          overflow: hidden;
        `}
      >
        <svg
          width="378"
          height="794"
          viewBox="0 0 378 794"
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 0;
            top: 0;
            display: block;
          `}
        >
          <path
            d="M378 0V190C330 210 300 190 262 214C236 232 232 262 190 268C170 180 210 150 250 120C286 92 340 70 352 0Z"
            fill="#f2e7dc"
          />
          <path d="M0 590C60 560 90 600 140 640C200 690 290 700 378 760V794H0Z" fill="#ecdfd3" />
          <path
            transform="translate(20 552) scale(0.85)"
            d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
            fill="#e9dcd0"
          />
          <path
            transform="translate(-60 590) scale(1)"
            d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
            fill="#ecdfd3"
          />
          <g transform="translate(-10 112) rotate(-18) translate(0 -132)">
            <path fillRule="evenodd" d={FILM_HOLES} fill="#95877c" />
          </g>
          <g transform="translate(118 812) rotate(-18) translate(0 0)">
            <path fillRule="evenodd" d={FILM_HOLES} fill="#95877c" />
          </g>
        </svg>
        <svg
          width="284"
          height="69.9"
          viewBox="6 -2 650 160"
          role="img"
          aria-label="RE:THERE"
          style={css`
            display: block;
            position: absolute;
            left: 47px;
            top: 122px;
          `}
        >
          <path d={LOGO_COVER} fill="#3f3530" />
        </svg>
        <div
          lang="en"
          style={css`
            position: absolute;
            left: 0px;
            top: 204px;
            width: 378px;
            text-align: center;
            font:
              700 13.5px/1.4 'Gowun Batang',
              Pretendard,
              serif;
            -webkit-text-stroke: 0.3px #3f3530;
            letter-spacing: 0.2em;
            text-indent: 0.2em;
            white-space: nowrap;
          `}
        >
          TRAVEL · FILM · MEMORY
        </div>
        <svg
          width="258"
          height="103"
          viewBox="0 0 416 166"
          role="img"
          aria-label="Travel Journal"
          style={css`
            position: absolute;
            left: 36px;
            top: 244px;
            display: block;
          `}
        >
          <path d={JOURNAL_COVER} fill="#3f3530" fillRule="evenodd" />
        </svg>
        <p
          style={css`
            position: absolute;
            left: 38px;
            top: 384px;
            margin: 0;
            font:
              400 18px/1.6 Pretendard,
              'Gowun Batang',
              sans-serif;
          `}
        >
          그때, 그 장소를
          <br />
          다시 한 번.
        </p>
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          aria-hidden="true"
          style={css`
            flex: none;
            display: block;
            position: absolute;
            left: 104px;
            top: 672px;
          `}
        >
          <path
            d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
            fill="#4a3e35"
          />
        </svg>
        <div
          style={css`
            position: absolute;
            left: 142px;
            top: 428px;
            width: 196px;
            height: 262px;
            box-sizing: border-box;
            padding: 11px 11px 38px;
            background: #fdf9f3;
            box-shadow:
              0 0 0 1px rgba(120, 100, 85, 0.18),
              0 4px 12px rgba(60, 42, 28, 0.24);
            transform: rotate(12deg);
          `}
        >
          <img
            src={img.towerDusk}
            alt="해 질 녘 남산타워"
            style={css`
              display: block;
              width: 100%;
              height: 100%;
              object-fit: cover;
              object-position: 62% 50%;
            `}
          />
        </div>
      </section>
      <i
        aria-hidden="true"
        style={css`
          position: absolute;
          left: 367px;
          top: 0;
          bottom: 0;
          width: 0;
          border-left: 1px dashed #a08f82;
        `}
      />
      <i
        aria-hidden="true"
        style={css`
          position: absolute;
          left: 745px;
          top: 0;
          bottom: 0;
          width: 0;
          border-left: 1px dashed #a08f82;
        `}
      />
    </div>
  );
}
