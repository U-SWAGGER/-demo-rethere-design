import { Fragment } from 'react';
import * as img from '../../data/images.js';
import { FILM_HOLES } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import PamphletBackLogic from './PamphletBack.logic.js';
import '../../styles/print.css';

export default class PamphletBack extends PamphletBackLogic {
  render() {
    const v = this.renderVals();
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
            <path d="M0 700C70 660 130 690 190 712C250 734 310 700 378 730V794H0Z" fill="#eee2d7" />
            <path
              transform="translate(262 664) scale(0.95)"
              d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
              fill="#ebded2"
            />
            <path d="M260 794C300 740 340 760 378 742V794Z" fill="#e9dcd0" />
          </svg>
          <div
            style={css`
              position: absolute;
              left: 33px;
              top: 44px;
              width: 268px;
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
              RE:THERE PICK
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
              지금, 이 순간을 더 특별하게.
            </p>
          </div>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            aria-hidden="true"
            style={css`
              flex: none;
              display: block;
              position: absolute;
              left: 334px;
              top: 58px;
            `}
          >
            <path
              d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
              fill="#4a3e35"
            />
          </svg>
          <img
            src={img.leafLeft}
            alt=""
            style={css`
              position: absolute;
              left: 0px;
              top: 560px;
              width: 158px;
              display: block;
            `}
          />
          <div
            style={css`
              position: absolute;
              left: 33px;
              top: 142px;
              width: 330px;
              display: flex;
              flex-direction: column;
              gap: 42px;
            `}
          >
            {list(v.pf?.pick).map((x, i) => (
              <Fragment key={i}>
                <div
                  style={css`
                    display: flex;
                    align-items: center;
                    gap: 18px;
                    height: 128px;
                  `}
                >
                  <span
                    style={css`
                      position: relative;
                      width: 146px;
                      height: 124px;
                      flex: none;
                      box-sizing: border-box;
                      border: 4px solid #fdf8f1;
                      border-radius: 20px;
                      overflow: hidden;
                      background: #ddcfc1;
                      box-shadow:
                        0 0 0 1px rgba(150, 128, 110, 0.3),
                        0 2px 6px rgba(60, 42, 28, 0.18);
                      display: grid;
                      place-items: center;
                    `}
                  >
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={css`
                        flex: none;
                        display: block;
                      `}
                    >
                      <path
                        d="M12 23C9.500 18.500 4 14.500 4 9A8 8 0 0 1 20 9C20 14.500 14.500 18.500 12 23ZM12 5.800A3.200 3.200 0 1 0 12 12.200 3.200 3.200 0 0 0 12 5.800Z"
                        fill="#3f3530"
                        fillRule="evenodd"
                      />
                      <circle cx="12" cy="9" r="3.400" fill="#fbf4ec" />
                    </svg>
                    {x.img ? (
                      <img
                        src={x.img}
                        alt=""
                        style={css`
                          position: absolute;
                          inset: -3%;
                          width: 106%;
                          height: 106%;
                          object-fit: cover;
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
                      gap: 7px;
                    `}
                  >
                    <b
                      style={css`
                        font:
                          600 17.5px/1.35 Pretendard,
                          'Gowun Batang',
                          sans-serif;
                        word-break: keep-all;
                      `}
                    >
                      {x.t}
                    </b>
                    <span
                      style={css`
                        font-size: 13.5px;
                        line-height: 1.6;
                        color: #5a4e46;
                        white-space: pre-line;
                        word-break: keep-all;
                        display: -webkit-box;
                        -webkit-line-clamp: 3;
                        -webkit-box-orient: vertical;
                        overflow: hidden;
                      `}
                    >
                      {x.s}
                    </span>
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </section>
        <section
          style={css`
            position: absolute;
            left: 378px;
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
              transform="translate(296 268) scale(0.8)"
              d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
              fill="#e9dcd0"
            />
            <path
              transform="translate(300 392) scale(0.9)"
              d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
              fill="#e9dcd0"
            />
            <path
              transform="translate(270 520) scale(1)"
              d="M0 40C4 30 16 26 26 29C30 14 48 8 60 15C72 0 98 4 102 20C114 16 126 22 128 31C140 30 150 34 154 40Z"
              fill="#e9dcd0"
            />
            <path d="M378 0V210C340 200 340 150 300 130C270 110 250 60 262 0Z" fill="#f1e6db" />
            <g transform="translate(112 812) rotate(-18) translate(0 0)">
              <path fillRule="evenodd" d={FILM_HOLES} fill="#95877c" />
            </g>
          </svg>
          <div
            style={css`
              position: absolute;
              left: 33px;
              top: 44px;
              width: 290px;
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
              TRIP ROUTE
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
              작품 속 그 장면을, 직접 걸어보세요.
            </p>
          </div>
          <div
            style={css`
              position: absolute;
              left: 74px;
              top: 138px;
              width: 290px;
            `}
          >
            {list(v.pf?.route).map((x, i) => (
              <Fragment key={i}>
                <div
                  style={css`
                    position: relative;
                    height: 71px;
                    display: flex;
                    align-items: center;
                    gap: 28px;
                  `}
                >
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      left: 14px;
                      top: ${x.a};
                      bottom: ${x.b};
                      width: 2px;
                      background: #3f3530;
                    `}
                  />
                  <span
                    style={css`
                      position: relative;
                      width: 30px;
                      height: 30px;
                      flex: none;
                      border-radius: 50%;
                      background: #4f433c;
                      color: #fbf4ec;
                      display: grid;
                      place-items: center;
                      font:
                        600 13px/1 Pretendard,
                        'Gowun Batang',
                        sans-serif;
                    `}
                  >
                    {x.n}
                  </span>
                  <span
                    style={css`
                      min-width: 0;
                      display: flex;
                      flex-direction: column;
                    `}
                  >
                    <b
                      style={css`
                        font:
                          600 16.5px/1.35 Pretendard,
                          'Gowun Batang',
                          sans-serif;
                        white-space: pre-line;
                        word-break: keep-all;
                      `}
                    >
                      {x.t}
                    </b>
                    {x.x ? (
                      <span
                        style={css`
                          font-size: 14px;
                          line-height: 1.45;
                          color: #5a4e46;
                          white-space: nowrap;
                          overflow: hidden;
                          text-overflow: ellipsis;
                          max-width: 226px;
                        `}
                      >
                        {x.x}
                      </span>
                    ) : null}
                  </span>
                </div>
              </Fragment>
            ))}
          </div>
        </section>
        <section
          style={css`
            position: absolute;
            left: 756px;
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
            <path d="M200 0H367V110C300 90 280 110 240 80C214 60 220 30 200 0Z" fill="#f0e4d9" />
            <path d="M0 134C50 118 90 112 130 120C190 132 240 104 367 92V794H0Z" fill="#e8dccf" />
            <g stroke="#f4e9dd" fill="none">
              <path d="M-7.4 347.3L374.4 645.8" strokeWidth="6" />
              <path d="M100.1 116.7L374.4 331.1" strokeWidth="6" />
              <path d="M100.1 347.3L374.4 559.0" strokeWidth="4" />
              <path d="M207.6 116.7L374.4 246.9" strokeWidth="3" />
              <path d="M122.3 255.1L374.4 450.5" strokeWidth="2.5" />
              <path d="M-7.4 542.7L259.5 803.2" strokeWidth="4" />
              <path d="M111.2 488.4L374.4 700.1" strokeWidth="2.5" />
              <path d="M-7.4 659.4L155.7 803.2" strokeWidth="2.5" />
              <path d="M-7.4 803.2L374.4 157.4" strokeWidth="6" />
              <path d="M237.3 116.7L92.7 347.3" strokeWidth="4" />
              <path d="M318.8 116.7L122.3 412.5" strokeWidth="2.5" />
              <path d="M374.4 282.2L122.3 705.5" strokeWidth="3.5" />
              <path d="M374.4 434.2L155.7 803.2" strokeWidth="5" />
              <path d="M374.4 586.1L259.5 803.2" strokeWidth="2.5" />
              <path d="M-7.4 488.4L44.5 401.6" strokeWidth="3" />
              <path d="M-7.4 282.2L25.9 227.9" strokeWidth="3" />
            </g>
            <g fill="none">
              <path
                d="M-22.2 157.4C-14.8 160.6 7.7 165.5 22.2 176.4C36.8 187.2 53.9 203.1 64.9 222.5C75.9 242.0 86.4 268.6 88.2 293.1C90.1 317.5 83.0 345.5 76.0 369.0C69.0 392.6 52.8 413.4 46.3 434.2C39.9 455.0 35.5 474.4 37.1 493.9C38.6 513.3 45.1 534.1 55.6 550.9C66.1 567.6 82.8 582.5 100.1 594.3C117.4 606.0 137.8 613.3 159.4 621.4C181.0 629.6 205.7 635.9 229.8 643.1C253.9 650.4 276.8 655.3 304.0 664.8C331.2 674.3 378.1 694.2 392.9 700.1"
                stroke="#dccdbf"
                strokeWidth="50"
              />
              <path
                d="M-22.2 157.4C-14.8 160.6 7.7 165.5 22.2 176.4C36.8 187.2 53.9 203.1 64.9 222.5C75.9 242.0 86.4 268.6 88.2 293.1C90.1 317.5 83.0 345.5 76.0 369.0C69.0 392.6 52.8 413.4 46.3 434.2C39.9 455.0 35.5 474.4 37.1 493.9C38.6 513.3 45.1 534.1 55.6 550.9C66.1 567.6 82.8 582.5 100.1 594.3C117.4 606.0 137.8 613.3 159.4 621.4C181.0 629.6 205.7 635.9 229.8 643.1C253.9 650.4 276.8 655.3 304.0 664.8C331.2 674.3 378.1 694.2 392.9 700.1"
                stroke="#f6ece1"
                strokeWidth="47"
              />
              <path
                d="M-22.2 157.4C-14.8 160.6 7.7 165.5 22.2 176.4C36.8 187.2 53.9 203.1 64.9 222.5C75.9 242.0 86.4 268.6 88.2 293.1C90.1 317.5 83.0 345.5 76.0 369.0C69.0 392.6 52.8 413.4 46.3 434.2C39.9 455.0 35.5 474.4 37.1 493.9C38.6 513.3 45.1 534.1 55.6 550.9C66.1 567.6 82.8 582.5 100.1 594.3C117.4 606.0 137.8 613.3 159.4 621.4C181.0 629.6 205.7 635.9 229.8 643.1C253.9 650.4 276.8 655.3 304.0 664.8C331.2 674.3 378.1 694.2 392.9 700.1"
                stroke="#e3d5c7"
                strokeWidth="31"
              />
              <path
                d="M-22.2 157.4C-14.8 160.6 7.7 165.5 22.2 176.4C36.8 187.2 53.9 203.1 64.9 222.5C75.9 242.0 86.4 268.6 88.2 293.1C90.1 317.5 83.0 345.5 76.0 369.0C69.0 392.6 52.8 413.4 46.3 434.2C39.9 455.0 35.5 474.4 37.1 493.9C38.6 513.3 45.1 534.1 55.6 550.9C66.1 567.6 82.8 582.5 100.1 594.3C117.4 606.0 137.8 613.3 159.4 621.4C181.0 629.6 205.7 635.9 229.8 643.1C253.9 650.4 276.8 655.3 304.0 664.8C331.2 674.3 378.1 694.2 392.9 700.1"
                stroke="#c9d5e2"
                strokeWidth="20"
              />
            </g>
            <g stroke="#f6ece1" fill="none">
              <path d="M22.2 370.7L111.2 440.1" strokeWidth="6" />
            </g>
            <g transform="translate(269.9 181.8)">
              <path
                d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                fill="#bcc0a0"
              />
              <path
                d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                fill="none"
                stroke="#7f8463"
                strokeWidth="1.300"
                strokeLinecap="round"
              />
            </g>
            <g transform="translate(167.9 283.3)">
              <path
                d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                fill="#bcc0a0"
              />
              <path
                d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                fill="none"
                stroke="#7f8463"
                strokeWidth="1.300"
                strokeLinecap="round"
              />
            </g>
            <g transform="translate(38.6 333.8)">
              <path
                d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                fill="#bcc0a0"
              />
              <path
                d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                fill="none"
                stroke="#7f8463"
                strokeWidth="1.300"
                strokeLinecap="round"
              />
            </g>
            <g transform="translate(346.6 352.8)">
              <path
                d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                fill="#bcc0a0"
              />
              <path
                d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                fill="none"
                stroke="#7f8463"
                strokeWidth="1.300"
                strokeLinecap="round"
              />
            </g>
            <g transform="translate(342.9 496.6)">
              <path
                d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                fill="#bcc0a0"
              />
              <path
                d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                fill="none"
                stroke="#7f8463"
                strokeWidth="1.300"
                strokeLinecap="round"
              />
            </g>
            <g transform="translate(47.8 667.5)">
              <path
                d="M0 -34C5 -34 7.500 -30 7 -26C11 -24 12.500 -18 10 -14C8 -10 4 -9 0 -9S-8 -10 -10 -14C-12.500 -18 -11 -24 -7 -26C-7.500 -30 -5 -34 0 -34Z"
                fill="#bcc0a0"
              />
              <path
                d="M0 -21V0M0 -13 4 -17M0 -11-4 -15"
                fill="none"
                stroke="#7f8463"
                strokeWidth="1.300"
                strokeLinecap="round"
              />
            </g>
            <circle cx="322" cy="122" r="18" fill="none" stroke="#3f3530" strokeWidth="1.800" />
            <path d="M322 122L325.7 122.0L333.3 110.7Z" fill="#4a3e36" />
            <path d="M322 122L322.0 118.3L333.3 110.7Z" fill="#a08c7d" />
            <path d="M322 122L322.0 125.7L333.3 133.3Z" fill="#4a3e36" />
            <path d="M322 122L325.7 122.0L333.3 133.3Z" fill="#a08c7d" />
            <path d="M322 122L318.3 122.0L310.7 133.3Z" fill="#4a3e36" />
            <path d="M322 122L322.0 125.7L310.7 133.3Z" fill="#a08c7d" />
            <path d="M322 122L322.0 118.3L310.7 110.7Z" fill="#4a3e36" />
            <path d="M322 122L318.3 122.0L310.7 110.7Z" fill="#a08c7d" />
            <path d="M322 122L325.6 118.4L322.0 96.0Z" fill="#4a3e36" />
            <path d="M322 122L318.4 118.4L322.0 96.0Z" fill="#a08c7d" />
            <path d="M322 122L325.6 125.6L348.0 122.0Z" fill="#4a3e36" />
            <path d="M322 122L325.6 118.4L348.0 122.0Z" fill="#a08c7d" />
            <path d="M322 122L318.4 125.6L322.0 148.0Z" fill="#4a3e36" />
            <path d="M322 122L325.6 125.6L322.0 148.0Z" fill="#a08c7d" />
            <path d="M322 122L318.4 118.4L296.0 122.0Z" fill="#4a3e36" />
            <path d="M322 122L318.4 125.6L296.0 122.0Z" fill="#a08c7d" />
            <circle cx="322" cy="122" r="2" fill="#fbf4ec" />
            <path d={v.pf?.line} fill="none" stroke="#3f3530" strokeWidth="1.300" strokeLinecap="round" />
          </svg>
          <div
            style={css`
              position: absolute;
              left: 30px;
              top: 44px;
              width: 252px;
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
              ROUTE MAP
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
              지도를 따라, 여행을 떠나보세요.
            </p>
          </div>
          <span
            lang="en"
            style={css`
              position: absolute;
              left: 312px;
              top: 76px;
              width: 20px;
              text-align: center;
              font:
                600 13px/1.2 Pretendard,
                'Gowun Batang',
                sans-serif;
            `}
          >
            N
          </span>
          {list(v.pf?.map).map((x, i) => (
            <Fragment key={i}>
              <div
                style={css`
                  position: absolute;
                  left: ${x.l};
                  top: ${x.y};
                  height: 40px;
                  display: flex;
                  align-items: center;
                  gap: 2px;
                `}
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path
                    d="M12 23C9.500 18.500 4 14.500 4 9A8 8 0 0 1 20 9C20 14.500 14.500 18.500 12 23ZM12 5.800A3.200 3.200 0 1 0 12 12.200 3.200 3.200 0 0 0 12 5.800Z"
                    fill="#3f3530"
                    fillRule="evenodd"
                  />
                  <circle cx="12" cy="9" r="3.400" fill="#fbf4ec" />
                </svg>
                <span
                  style={css`
                    max-width: ${x.w};
                    box-sizing: border-box;
                    padding: 6px 12px;
                    border-radius: 19px;
                    background: #fbf4ec;
                    box-shadow:
                      0 0 0 1px rgba(150, 128, 110, 0.25),
                      0 1px 4px rgba(60, 42, 28, 0.16);
                    font:
                      600 12px/1.3 Pretendard,
                      'Gowun Batang',
                      sans-serif;
                    white-space: pre;
                    overflow: hidden;
                    text-overflow: ellipsis;
                  `}
                >
                  {x.t}
                </span>
              </div>
            </Fragment>
          ))}
          <img
            src={img.leafRight}
            alt=""
            style={css`
              position: absolute;
              left: 273px;
              top: 639px;
              width: 94px;
              display: block;
            `}
          />
          <div
            style={css`
              position: absolute;
              left: 56px;
              top: 704px;
              max-width: 226px;
              box-sizing: border-box;
              min-height: 46px;
              padding: 8px 16px 8px 13px;
              border-radius: 14px;
              background: #fbf4ec;
              box-shadow:
                0 0 0 1px rgba(150, 128, 110, 0.25),
                0 1px 4px rgba(60, 42, 28, 0.16);
              display: flex;
              align-items: center;
              gap: 7px;
              font:
                400 12.5px/1.4 Pretendard,
                'Gowun Batang',
                sans-serif;
              word-break: keep-all;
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
                d="M12 23C9.500 18.500 4 14.500 4 9A8 8 0 0 1 20 9C20 14.500 14.500 18.500 12 23ZM12 5.800A3.200 3.200 0 1 0 12 12.200 3.200 3.200 0 0 0 12 5.800Z"
                fill="#3f3530"
                fillRule="evenodd"
              />
              <circle cx="12" cy="9" r="3.400" fill="#fbf4ec" />
            </svg>
            <span>{v.pf?.adr}</span>
          </div>
        </section>
        <i
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 378px;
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
            left: 756px;
            top: 0;
            bottom: 0;
            width: 0;
            border-left: 1px dashed #a08f82;
          `}
        />
      </div>
    );
  }
}
