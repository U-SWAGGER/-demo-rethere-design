import { Fragment } from 'react';
import Icon from '../../components/Icon.jsx';
import SiteHeader from '../../components/SiteHeader.jsx';
import * as img from '../../data/images.js';
import { LOGO, MAP_BORDER, MAP_FOREST, MAP_LAND, MAP_ROAD } from '../../data/shapes.js';
import { css, list } from '../../lib/view.js';
import HomeWebLogic from './logic.web.js';

export default class HomeWeb extends HomeWebLogic {
  render() {
    const v = this.renderVals();
    return (
      <div
        className="paper"
        style={css`
          position: relative;
          overflow-x: clip;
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
        <svg
          width="440"
          height="220"
          viewBox="0 0 440 220"
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 0;
            top: 374px;
            opacity: 0.3;
            pointer-events: none;
          `}
        >
          <defs>
            <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="2.400" result="d" />
              <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -5 3.200" result="m" />
              <feComposite in="d" in2="m" operator="in" />
            </filter>
            <path id="pm" d="M100 108m-71 0a71 71 0 1 1 142 0a71 71 0 1 1 -142 0" />
          </defs>
          <g filter="url(#ink)" fill="none" stroke="#7a6452" strokeWidth="1.800">
            <circle cx="100" cy="108" r="95" strokeWidth="2.400" />
            <circle cx="100" cy="108" r="90" />
            <circle cx="100" cy="108" r="60" />
            <path d="M196 92C236 80 262 64 300 62S368 40 430 34" strokeDasharray="90 3 140 5" />
            <path d="M196 109C236 97 262 78 300 76S368 53 430 46" strokeDasharray="60 4 170 2" />
            <path d="M196 126C236 114 262 92 300 90S368 66 430 58" strokeDasharray="120 6 80 2" />
            <path d="M196 143C236 131 262 106 300 104S368 79 430 70" strokeDasharray="50 2 160 4" />
            <g transform="translate(100 106) rotate(58) scale(2.900)" fill="#7a6452" stroke="none">
              <path d="M0 -13C1.300 -13 1.900 -10.500 1.900 -8V-3.500L13 4V6.600L1.900 3V9.500L5.200 12V14L0 12.600 -5.200 14V12L-1.900 9.500V3L-13 6.600V4L-1.900 -3.500V-8C-1.900 -10.500 -1.300 -13 0 -13Z" />
            </g>
            <g fill="#7a6452" stroke="none">
              <path
                transform="translate(31.71 88.58) rotate(285.88) scale(0.1384) translate(-54.9 -158)"
                d="M84.4 158.2C78.6 157.8 74.7 156.4 71.7 153.5C70.4 152.4 69.5 151.2 64.9 143.9C63.4 141.6 58.7 133.9 56.8 130.7C53.5 125.0 50.0 119.7 48.6 118.3C47.0 116.6 46.6 116.5 42.3 116.3C38.2 116.1 38.1 116.2 37.8 117.1C37.5 118.3 37.6 149.1 37.9 150.5C38.6 153.5 40.7 155.2 44.5 155.7C45.8 155.8 46.3 156.1 46.3 156.8C46.3 157.4 46.1 157.6 45.5 157.7C43.2 157.9 10.3 157.6 10.1 157.4C9.4 156.7 10.0 156.2 11.5 155.9C15.1 155.3 16.3 154.3 17.3 151.1L17.8 149.6L17.9 115.2C18.0 93.5 18.0 80.5 17.9 79.7C17.4 76.4 14.9 73.7 11.7 73.2C10.3 72.9 10.0 72.8 10.0 72.2C10.0 71.9 10.1 71.6 10.2 71.6C10.5 71.4 54.2 71.5 56.2 71.7C61.3 72.2 62.6 72.4 64.7 72.8C75.5 75.2 81.6 79.8 84.6 87.6C86.0 91.2 86.1 96.7 84.8 99.9C83.1 104.2 81.3 106.7 78.0 109.4C75.0 111.7 69.2 114.1 65.3 114.6C63.6 114.8 63.4 115.6 64.8 116.2C68.2 117.7 73.0 123.5 80.7 135.2C81.3 136.2 83.1 138.9 84.8 141.4C86.4 143.9 88.4 146.9 89.1 148.0C92.0 152.5 95.7 155.5 98.6 155.8C100.0 156.0 100.3 156.2 100.3 156.8C100.3 157.6 100.0 157.7 98.0 157.8C97.1 157.8 95.0 157.9 93.5 158.1C90.6 158.3 87.8 158.4 84.4 158.2ZM50.5 113.7C57.1 113.1 62.4 108.7 64.5 102.1C67.7 92.2 64.6 81.3 57.3 76.3C53.7 74.0 52.1 73.6 44.4 73.5L38.5 73.5L38.2 73.9L37.8 74.4L37.8 93.7C37.8 114.7 37.8 113.7 38.7 113.9C39.3 114.0 48.5 113.9 50.5 113.7Z"
              />
              <path
                transform="translate(36.74 75.76) rotate(297.00) scale(0.1384) translate(-142.9 -158)"
                d="M107.3 157.6C106.3 157.1 107.0 156.1 108.4 155.8C111.0 155.4 113.3 153.2 113.9 150.4C114.3 148.6 114.5 81.0 114.1 79.0C113.4 75.6 111.3 73.6 107.9 73.2C106.5 73.1 106.0 72.5 106.7 71.8L107.0 71.5L138.2 71.5C168.4 71.6 169.5 71.6 169.8 71.9C170.2 72.3 170.4 73.1 170.8 76.8C171.0 78.4 171.3 80.5 171.4 81.5C172.7 90.1 172.6 90.1 172.1 90.4C171.7 90.6 171.3 90.2 171.0 89.3C170.4 87.3 168.5 84.0 166.1 80.8C164.5 78.6 164.0 78.2 161.7 76.6C157.4 73.5 156.2 73.3 143.3 73.4L135.0 73.4L134.7 73.8C134.4 74.2 134.2 91.8 134.3 109.5C134.3 111.1 134.2 111.1 139.8 111.0C146.7 111.0 149.3 110.8 150.1 110.4C153.7 108.5 156.6 105.0 157.6 101.3C157.9 100.0 158.2 99.5 158.7 99.5C159.3 99.5 159.3 99.2 159.3 110.5C159.3 116.8 159.4 121.6 159.5 122.7C159.6 123.7 159.6 124.6 159.6 124.7C159.2 125.6 158.2 124.8 157.8 123.3C156.6 119.1 153.2 115.1 150.0 113.8C148.1 113.1 135.5 112.8 134.7 113.5L134.3 113.8L134.2 133.0C134.1 153.9 134.1 153.0 135.0 154.1C136.3 155.6 136.7 155.6 148.9 155.4C156.7 155.2 157.3 155.2 158.3 154.9C158.9 154.7 159.9 154.4 160.5 154.3C166.2 153.0 173.6 146.0 177.3 138.2C179.0 134.6 179.1 134.5 179.6 134.7C179.9 134.9 179.9 136.0 179.4 137.9C179.3 138.6 179.1 140.3 178.9 141.8C178.8 143.2 178.5 145.2 178.3 146.2C178.2 147.2 177.9 148.9 177.8 150.1C177.7 151.3 177.6 152.5 177.5 152.8C177.4 153.2 177.2 154.3 177.0 155.3C176.8 156.4 176.6 157.3 176.4 157.5C176.1 157.8 107.9 157.9 107.3 157.6Z"
              />
              <path
                transform="translate(41.72 67.45) rotate(304.83) scale(0.1384) translate(-201.5 -158)"
                d="M200.1 150.9C191.6 149.4 189.5 136.8 197.1 132.7C202.8 129.5 209.7 131.8 212.2 137.7C212.9 139.4 213.0 142.6 212.4 144.2C210.3 149.4 205.7 151.9 200.1 150.9ZM200.7 111.3C195.0 110.2 191.6 105.2 192.7 99.5C194.4 91.1 205.5 88.5 210.6 95.3C213.5 99.1 213.5 103.6 210.7 107.4C208.6 110.2 204.1 112.0 200.7 111.3Z"
              />
              <path
                transform="translate(48.30 59.33) rotate(313.27) scale(0.1384) translate(-265.5 -158)"
                d="M246.3 157.6C245.2 157.0 246.1 156.1 247.9 155.9C251.7 155.6 253.8 154.0 255.2 150.2L255.6 149.2L255.6 111.8C255.7 74.4 255.7 74.3 255.3 74.0C255.0 73.7 254.8 73.7 251.5 73.7C244.9 73.7 242.3 74.0 239.5 75.2C234.1 77.4 231.9 79.7 228.1 87.3C226.7 90.1 226.5 90.4 226.0 90.3C225.7 90.2 225.7 89.6 226.1 87.6C226.7 84.3 227.2 77.0 227.5 73.2C227.6 72.2 227.8 71.8 228.3 71.8L233.9 71.8C234.5 71.9 254.2 72.0 287.3 71.8C296.1 71.8 303.3 71.8 303.4 71.8C303.9 72.0 304.2 74.8 304.7 82.7C304.8 84.4 304.9 86.7 305.0 87.8C305.3 90.4 305.2 90.9 304.7 91.0C304.4 91.0 304.3 90.9 304.2 90.6C301.1 83.0 295.2 75.9 290.8 74.4C289.5 74.0 286.2 73.7 281.4 73.6C276.6 73.5 276.2 73.5 275.9 74.1C275.7 74.6 275.6 148.1 275.8 149.6C276.3 153.1 279.0 155.4 283.3 156.0C285.0 156.3 285.8 157.1 284.8 157.7C284.3 157.9 246.8 157.8 246.3 157.6Z"
              />
              <path
                transform="translate(59.06 49.99) rotate(324.79) scale(0.1384) translate(-357.1 -158)"
                d="M403.1 158.1C403.1 158.0 395.9 158.0 387.1 158.0C370.6 158.0 370.3 158.0 370.3 157.3C370.3 156.9 370.9 156.6 372.1 156.3C374.8 155.6 375.9 154.8 376.9 152.8C377.8 150.9 377.8 151.3 377.9 132.1L378.0 114.4L377.6 114.0L377.1 113.7L357.7 113.7C339.5 113.7 338.3 113.7 338.0 114.0L337.7 114.2L337.7 132.1C337.6 151.3 337.6 150.8 338.5 152.5C339.6 154.5 341.4 155.7 343.8 156.2C345.3 156.5 346.1 157.3 345.3 157.8C345.2 157.8 337.1 157.9 327.4 157.9C310.0 158.0 309.6 158.0 309.3 157.7C308.7 157.0 309.2 156.1 310.3 155.9C313.3 155.5 313.8 155.2 315.2 153.8C316.3 152.7 317.1 151.1 317.3 149.6C317.4 149.1 317.4 132.8 317.4 113.4L317.4 78.2L316.9 77.2C315.9 75.2 313.8 73.5 312.3 73.5C311.3 73.5 310.5 72.7 311.0 72.3C311.5 71.9 344.6 72.0 344.9 72.4C345.4 72.8 344.9 73.2 343.5 73.6C340.9 74.2 339.6 75.4 338.5 77.9L337.9 79.2L337.8 95.0C337.6 111.5 337.6 111.5 338.4 111.8C338.6 111.8 347.4 111.9 357.9 111.9L377.2 111.9L377.6 111.4L378.1 111.0L378.0 95.2C378.0 79.9 378.0 79.4 377.7 78.3C376.9 75.7 375.1 74.0 372.6 73.5C371.2 73.2 370.6 72.6 371.4 72.3C372.1 72.0 404.5 72.2 404.7 72.4C405.0 72.8 404.5 73.2 402.7 73.9C400.2 74.9 398.5 76.9 397.8 79.6C397.4 81.1 397.5 149.6 397.9 150.9C398.8 153.9 400.5 155.6 403.3 156.2C405.0 156.5 405.5 157.3 404.6 157.9C404.3 158.1 403.3 158.3 403.1 158.1Z"
              />
              <path
                transform="translate(71.07 43.16) rotate(335.95) scale(0.1384) translate(-445.5 -158)"
                d="M410.5 157.8C409.9 157.2 410.4 156.6 411.7 156.3C414.3 155.9 416.7 153.7 417.2 151.1C417.3 150.5 417.3 138.0 417.4 115.1L417.4 79.9L417.0 78.7C416.1 76.1 414.7 74.6 412.3 73.9C410.9 73.5 410.0 72.6 410.7 72.2C410.8 72.2 415.8 72.1 421.9 72.2C428.0 72.2 441.7 72.2 452.5 72.2L472.0 72.2L472.3 72.6C472.5 72.9 472.7 73.4 472.7 74.5C473.2 80.6 473.7 86.1 474.2 88.7C474.5 90.7 474.5 91.0 474.0 91.0C473.6 91.0 473.3 90.6 472.9 89.6C471.9 86.4 466.7 79.6 463.8 77.4C462.7 76.7 460.3 75.4 458.8 74.8C457.3 74.2 453.7 74.0 444.9 74.1C436.6 74.2 436.4 74.2 436.2 74.9C436.2 75.1 436.1 83.4 436.1 93.2L436.1 111.0L436.5 111.4C437.0 111.7 437.2 111.7 443.3 111.7C450.7 111.7 450.6 111.7 452.8 110.2C456.0 108.0 458.2 105.1 459.4 101.3C459.8 100.0 460.2 99.6 460.7 100.1C460.9 100.3 461.0 125.0 460.7 125.3C460.4 125.9 459.6 125.3 459.4 124.2C458.5 120.7 455.0 116.1 452.0 114.6L450.6 113.9L447.2 113.8C439.8 113.5 436.9 113.6 436.4 114.1L436.0 114.4L436.1 133.5C436.1 154.8 436.1 153.5 437.3 154.9C438.3 155.9 438.4 155.9 448.5 155.8C459.5 155.7 459.9 155.6 464.8 153.3C468.3 151.7 470.0 150.4 472.2 147.7C476.0 142.9 477.5 140.6 479.1 136.7C480.1 134.2 481.1 134.6 480.6 137.3C480.4 138.1 480.2 139.4 480.1 140.2C479.9 140.9 479.8 142.5 479.7 143.6C479.6 144.7 479.1 147.8 478.7 150.6C478.2 153.3 477.8 155.9 477.7 156.4C477.7 156.8 477.5 157.4 477.3 157.6L476.9 158.0L443.8 158.1C412.3 158.1 410.7 158.1 410.5 157.8Z"
              />
              <path
                transform="translate(83.39 38.97) rotate(346.47) scale(0.1384) translate(-528.1 -158)"
                d="M558.4 158.7C547.3 157.8 544.8 156.2 539.1 146.8C537.6 144.4 536.4 142.5 535.4 140.9C534.2 139.1 530.1 132.1 528.8 129.6C528.4 128.9 527.6 127.6 526.9 126.5C526.3 125.4 525.3 123.8 524.7 122.9C522.9 119.8 520.9 117.5 519.5 116.9C519.1 116.8 518.0 116.7 515.6 116.6L512.3 116.6L511.9 117.0L511.6 117.4L511.5 133.5C511.5 145.3 511.5 149.7 511.7 150.4C512.3 153.4 514.3 155.5 517.2 156.2C519.2 156.6 519.3 156.7 519.5 157.1C519.7 157.5 519.7 157.6 519.4 157.9C519.0 158.2 519.0 158.2 508.4 158.2C491.6 158.1 486.0 158.0 485.7 157.8C485.1 157.3 485.7 156.7 487.3 156.3C489.9 155.6 492.0 153.6 492.4 151.3C492.5 150.5 492.6 80.7 492.4 79.9C491.9 76.7 490.0 74.6 487.1 73.8C485.7 73.5 485.0 72.7 485.8 72.4C486.2 72.3 526.7 72.3 528.4 72.5C536.3 73.3 536.1 73.3 539.4 74.2C544.8 75.7 548.0 77.3 551.7 80.4C559.4 86.8 559.5 100.7 551.9 108.1C548.7 111.3 542.3 114.3 538.1 114.8C535.8 115.0 535.8 115.7 538.1 116.8C541.0 118.3 541.7 119.2 548.8 129.8C553.9 137.5 555.1 139.4 556.3 141.4C558.6 145.2 558.9 145.6 560.4 147.8C564.2 153.3 567.1 156.1 569.8 156.6C570.8 156.8 571.2 157.9 570.3 158.3C569.6 158.6 560.9 158.9 558.4 158.7ZM523.8 113.8C531.0 112.6 536.4 107.0 537.4 99.8C537.6 98.7 537.8 97.6 537.8 97.3C538.2 95.9 538.0 90.7 537.5 88.6C535.8 81.7 531.9 77.2 525.8 75.0L524.1 74.4L518.5 74.4C515.4 74.3 512.8 74.4 512.6 74.4C511.6 74.6 511.7 73.7 511.6 94.2C511.4 114.6 511.4 113.7 512.4 114.0C513.2 114.2 521.9 114.1 523.8 113.8Z"
              />
              <path
                transform="translate(95.92 37.12) rotate(356.70) scale(0.1384) translate(-608.2 -158)"
                d="M636.4 158.4C636.4 158.3 622.3 158.3 605.3 158.3C583.0 158.3 574.1 158.3 573.8 158.2C573.0 157.7 573.6 156.8 574.9 156.6C576.6 156.3 578.1 155.1 579.2 152.9L579.9 151.6L580.0 116.5C580.0 97.2 580.0 80.9 580.0 80.2C579.7 77.2 577.4 74.6 574.5 74.0C573.1 73.7 572.4 72.9 573.1 72.5C573.3 72.4 586.2 72.4 603.9 72.4C633.5 72.4 634.4 72.4 634.6 72.7C634.8 73.1 634.9 73.5 635.2 76.7C635.5 81.1 636.0 86.3 636.2 88.4C636.5 90.7 636.5 91.0 636.0 91.0C635.7 91.0 635.5 90.8 635.3 90.2C633.4 85.7 629.9 80.4 627.0 77.8C625.5 76.4 622.4 74.8 620.7 74.5C619.6 74.3 600.4 74.2 599.8 74.4C599.2 74.6 599.2 75.2 599.1 93.4L599.1 111.4L599.5 111.7C600.1 112.2 612.3 112.1 613.8 111.6C617.3 110.5 620.1 107.4 622.1 102.4C622.9 100.4 623.3 99.8 623.6 100.1C623.8 100.2 624.0 125.3 623.8 125.7C623.4 126.5 622.9 125.9 622.2 123.8C620.7 119.2 618.1 115.9 614.8 114.5L613.8 114.1L607.2 113.9C600.1 113.8 599.4 113.8 599.2 114.4C599.0 114.9 599.0 148.2 599.1 151.3C599.3 153.5 599.3 153.7 599.8 154.4C600.7 155.9 600.4 155.9 609.5 156.1C617.6 156.2 617.9 156.2 622.2 155.6C625.3 155.1 630.0 153.0 632.5 150.9C635.3 148.4 640.1 141.8 641.8 138.0C642.7 135.8 643.1 135.2 643.5 135.2C644.0 135.2 644.0 135.8 643.6 138.2C643.4 139.4 643.1 141.3 643.0 142.4C642.7 145.4 642.5 147.1 642.3 148.2C642.1 148.8 642.0 149.8 641.9 150.5C641.8 152.1 641.0 156.7 640.8 157.5C640.6 158.2 639.9 158.5 638.0 158.5C637.2 158.5 636.5 158.4 636.4 158.4Z"
              />
            </g>
            <text fill="#7a6452" stroke="none" fontSize="17" letterSpacing="4.200" fontFamily="Pretendard, sans-serif">
              <textPath href="#pm" startOffset="35%">
                FILM TRAVEL
              </textPath>
            </text>
            <text fill="#7a6452" stroke="none" fontSize="17" letterSpacing="4.200" fontFamily="Pretendard, sans-serif">
              <textPath href="#pm" startOffset="74%">
                KOREA
              </textPath>
            </text>
          </g>
        </svg>
        <section
          id="top"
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
          <div
            style={css`
              position: relative;
            `}
          >
            <SiteHeader nav={v.nav} chip />
            <div
              style={css`
                max-width: 1200px;
                margin: 0 auto;
                box-sizing: border-box;
                padding: 60px 32px 0;
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                position: relative;
              `}
            >
              <span
                lang="en"
                style={css`
                  font-size: 14px;
                  letter-spacing: 0.24em;
                  color: #4a3e35;
                `}
              >
                TRAVEL • FILM • MEMORY
              </span>
              <h1
                style={css`
                  margin: 26px 0 0;
                  font-weight: 700;
                  color: #241f1a;
                  letter-spacing: -0.015em;
                `}
              >
                <svg
                  width="395.7"
                  height="56.5"
                  viewBox="8.4 69.0 636.6 90.9"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d={LOGO} fill="#241f1a" />
                </svg>
              </h1>
              <p
                style={css`
                  margin: 24px 0 0;
                  font-size: 22px;
                  font-weight: 600;
                  letter-spacing: 0;
                  line-height: 1.5;
                  color: #241f1a;
                `}
              >
                좋아했던 장면으로, 떠나는 여행.
              </p>
              <p
                style={css`
                  margin: 2px 0 0;
                  font-size: 17px;
                  line-height: 1.6;
                  color: #4a3e35;
                `}
              >
                예전에 본 촬영지, 지금도 갈 수 있는지 확인해 드려요.
              </p>
              <a
                onClick={v.go?.map}
                href="#/map"
                style={css`
                  letter-spacing: 0;
                  margin-top: 16px;
                  min-height: 50px;
                  box-sizing: border-box;
                  padding: 0 24px;
                  border-radius: 999px;
                  background: #241f1a;
                  color: #fbf6ef;
                  font-size: 17px;
                  display: inline-flex;
                  align-items: center;
                  gap: 14px;
                `}
              >
                지금 시작하기
                <Icon name="arrow-right" size={20} stroke={1.5} />
              </a>
            </div>
          </div>
          <div
            role="group"
            aria-label="필름 장면"
            style={css`
              position: absolute;
              right: 26px;
              bottom: 26px;
              z-index: 2;
              display: flex;
              align-items: center;
            `}
          >
            <span
              aria-label={`${v.fnm}, 3장면 중 ${v.fno}`}
              role="img"
              style={css`
                margin-right: 10px;
                font-size: 18px;
                letter-spacing: 0;
              `}
            >
              {v.fno}
              {' / 03'}
            </span>
            <button
              aria-label="앞 장면"
              onClick={v.fprev}
              style={css`
                width: 44px;
                height: 44px;
                padding: 0;
                border: 0;
                background: transparent;
                color: #241f1a;
                display: grid;
                place-items: center;
                width: 36px;
              `}
            >
              <Icon name="chevron-left-tall" size={20} stroke={1.6} />
            </button>
            <button
              aria-label="다음 장면"
              onClick={v.fnext}
              style={css`
                width: 44px;
                height: 44px;
                padding: 0;
                border: 0;
                background: transparent;
                color: #241f1a;
                display: grid;
                place-items: center;
                width: 36px;
              `}
            >
              <Icon name="chevron-right-tall" size={20} stroke={1.6} />
            </button>
            <button
              aria-label={v.lab}
              onClick={v.flip}
              style={css`
                width: 44px;
                height: 44px;
                padding: 0;
                border: 0;
                background: transparent;
                color: #241f1a;
                display: grid;
                place-items: center;
              `}
            >
              {v.on ? (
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
              {v.off ? (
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
          </div>
        </section>
        <main
          style={css`
            position: relative;
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            box-sizing: border-box;
            padding: 32px;
            display: flex;
            flex-direction: column;
            gap: 33px;
            padding-top: 26px;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              align-items: center;
              gap: 16px 28px;
            `}
          >
            <form
              onSubmit={v.srch}
              style={css`
                flex: 1 1 420px;
                min-width: 0;
                box-sizing: border-box;
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 6px 7px 6px 22px;
                border: 1px solid #b7a696;
                border-radius: 999px;
                background: #f5ede4;
                box-shadow: 0 3px 12px rgba(60, 42, 28, 0.1);
              `}
            >
              <label
                htmlFor="hqweb"
                style={css`
                  position: absolute;
                  width: 1px;
                  height: 1px;
                  overflow: hidden;
                `}
              >
                작품이나 장소
              </label>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#241f1a"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={css`
                  flex: none;
                  display: block;
                `}
              >
                <path d="m21 21-4.340-4.340" />
                <circle cx="11" cy="11" r="8" />
              </svg>
              <input
                id="hqweb"
                value={v.q}
                onChange={v.setQ}
                placeholder="작품, 장소, 지역을 찾아보세요"
                style={css`
                  flex: 1;
                  min-width: 0;
                  min-height: 44px;
                  border: 0;
                  background: transparent;
                  color: #241f1a;
                  font:
                    400 17px Pretendard,
                    sans-serif;
                `}
              />
              <a
                href="#/search"
                aria-label="찾기"
                style={css`
                  width: 44px;
                  height: 44px;
                  flex: none;
                  box-sizing: border-box;
                  border: 1px solid #241f1a;
                  border-radius: 50%;
                  color: #241f1a;
                  display: grid;
                  place-items: center;
                `}
              >
                <Icon name="arrow-right" size={20} stroke={1.5} />
              </a>
            </form>
            <i
              aria-hidden="true"
              style={css`
                width: 1px;
                height: 30px;
                background: #a08f80;
              `}
            />
            <div
              style={css`
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 12px;
              `}
            >
              <h2
                style={css`
                  margin: 0 10px 0 0;
                  font-size: 18px;
                  font-weight: 600;
                  letter-spacing: -0.015em;
                `}
              >
                인기 작품 바로가기
              </h2>
              <a
                onClick={v.go?.w1}
                href="#/work"
                aria-label="도깨비"
                title="도깨비"
                style={css`
                  width: 52px;
                  height: 52px;
                  flex: none;
                  border-radius: 50%;
                  overflow: hidden;
                  background: #4a3e35;
                  display: grid;
                  place-items: center;
                `}
              >
                <img
                  src={img.coverGoblin}
                  alt=""
                  style={css`
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transform: scale(1.7);
                    transform-origin: 62% 22%;
                    object-position: 92% 0;
                  `}
                />
              </a>
              <a
                onClick={v.go?.w204}
                href="#/work"
                aria-label="미스터 션샤인"
                title="미스터 션샤인"
                style={css`
                  width: 52px;
                  height: 52px;
                  flex: none;
                  border-radius: 50%;
                  overflow: hidden;
                  background: #4a3e35;
                  display: grid;
                  place-items: center;
                `}
              >
                <img
                  src={img.coverSunshine}
                  alt=""
                  style={css`
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transform: scale(1.9);
                    transform-origin: 68% 48%;
                    object-position: 100% 0;
                  `}
                />
              </a>
              <a
                onClick={v.go?.w205}
                href="#/work"
                aria-label="응답하라 1994"
                title="응답하라 1994"
                style={css`
                  width: 52px;
                  height: 52px;
                  flex: none;
                  border-radius: 50%;
                  overflow: hidden;
                  background: #4a3e35;
                  display: grid;
                  place-items: center;
                `}
              >
                <img
                  src={img.coverReply1994}
                  alt=""
                  style={css`
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transform: scale(2.3);
                    transform-origin: 62% 40%;
                    object-position: 100% 0;
                  `}
                />
              </a>
              <a
                onClick={v.go?.w100}
                href="#/work"
                aria-label="사내맞선"
                title="사내맞선"
                style={css`
                  width: 52px;
                  height: 52px;
                  flex: none;
                  border-radius: 50%;
                  overflow: hidden;
                  background: #4a3e35;
                  display: grid;
                  place-items: center;
                `}
              >
                <span
                  aria-hidden="true"
                  style={css`
                    font-size: 20px;
                    font-weight: 700;
                    color: #faf3ec;
                  `}
                >
                  사
                </span>
              </a>
              <a
                onClick={v.go?.w163}
                href="#/work"
                aria-label="좋아하면 울리는"
                title="좋아하면 울리는"
                style={css`
                  width: 52px;
                  height: 52px;
                  flex: none;
                  border-radius: 50%;
                  overflow: hidden;
                  background: #4a3e35;
                  display: grid;
                  place-items: center;
                `}
              >
                <span
                  aria-hidden="true"
                  style={css`
                    font-size: 20px;
                    font-weight: 700;
                    color: #faf3ec;
                  `}
                >
                  좋
                </span>
              </a>
              <a
                href="#/works"
                aria-label="작품 모두 보기"
                style={css`
                  width: 44px;
                  height: 44px;
                  flex: none;
                  box-sizing: border-box;
                  border: 1px solid #241f1a;
                  border-radius: 50%;
                  color: #241f1a;
                  display: grid;
                  place-items: center;
                  margin-left: 4px;
                `}
              >
                <Icon name="arrow-right" size={20} stroke={1.5} />
              </a>
            </div>
          </div>
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 28px 34px;
              align-items: stretch;
            `}
          >
            <section
              style={css`
                flex: 999 1 640px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 8px;
              `}
            >
              <div
                style={css`
                  display: flex;
                  align-items: center;
                `}
              >
                <h2
                  style={css`
                    margin: 0;
                    font-size: 24px;
                    font-weight: 600;
                    letter-spacing: 0.01em;
                  `}
                >
                  추천 촬영지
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
                  onClick={v.rec0}
                  href="#/map"
                  style={css`
                    min-height: 44px;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 16px;
                    color: #241f1a;
                  `}
                >
                  전체 보기
                  <Icon name="chevron-right" size={15} stroke={1.6} />
                </a>
              </div>
              <div
                style={css`
                  display: flex;
                  flex-wrap: wrap;
                  gap: 18px;
                `}
              >
                {list(v.recs).map((x, i) => (
                  <Fragment key={i}>
                    <article
                      className="scene"
                      style={css`
                        position: relative;
                        flex: 1 1 220px;
                        min-width: 0;
                        height: 236px;
                        border-radius: 18px;
                        overflow: hidden;
                        background: #3a2f28;
                        box-shadow: 0 3px 8px rgba(60, 42, 28, 0.2);
                      `}
                    >
                      <a
                        href="#/place"
                        onClick={x.open}
                        style={css`
                          position: absolute;
                          inset: 0;
                          display: block;
                          color: #fbf6ef;
                        `}
                      >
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
                        <i
                          aria-hidden="true"
                          style={css`
                            position: absolute;
                            inset: 0;
                            background: linear-gradient(
                              180deg,
                              rgba(36, 28, 23, 0.12),
                              rgba(36, 28, 23, 0.1) 40%,
                              rgba(36, 28, 23, 0.84)
                            );
                          `}
                        />
                        <span
                          style={css`
                            position: absolute;
                            left: 14px;
                            top: 14px;
                            padding: 5px 13px;
                            border-radius: 999px;
                            background: #faf3ec;
                            color: #241f1a;
                            font-size: 13px;
                            letter-spacing: 0.06em;
                            line-height: 1.5;
                          `}
                        >
                          {x.no2}
                        </span>
                        <span
                          style={css`
                            position: absolute;
                            left: 18px;
                            right: 92px;
                            bottom: 15px;
                            display: flex;
                            flex-direction: column;
                            gap: 5px;
                          `}
                        >
                          <b
                            style={css`
                              font-size: 20px;
                              line-height: 1.35;
                            `}
                          >
                            {x.t}
                          </b>
                          <span
                            style={css`
                              display: flex;
                              align-items: center;
                              gap: 6px;
                              font-size: 15px;
                            `}
                          >
                            <svg
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              aria-hidden="true"
                              style={css`
                                flex: none;
                                display: block;
                              `}
                            >
                              <path
                                fillRule="evenodd"
                                d="M12 1.500a8.500 8.500 0 0 0-8.500 8.500c0 6 8.500 13 8.500 13s8.500-7 8.500-13A8.500 8.500 0 0 0 12 1.500zm0 11.500a3.200 3.200 0 1 1 0-6.400 3.200 3.200 0 0 1 0 6.400z"
                              />
                            </svg>
                            {x.ad}
                          </span>
                          <span
                            style={css`
                              display: flex;
                              align-items: center;
                              gap: 7px;
                              font-size: 14px;
                              color: #e4d8cb;
                            `}
                          >
                            <i
                              aria-hidden="true"
                              style={css`
                                width: 6px;
                                height: 6px;
                                margin: 0 4px;
                                border-radius: 50%;
                                background: ${x.dt};
                              `}
                            />
                            {x.vs}
                          </span>
                        </span>
                        {x.stV ? (
                          <svg
                            className="stamp"
                            width="80"
                            height="80"
                            viewBox="0 0 100 100"
                            role="img"
                            aria-label="공식 확인"
                            style={css`
                              position: absolute;
                              right: 9px;
                              bottom: 9px;
                              transform: rotate(-17deg);
                              opacity: 0.86;
                              pointer-events: none;
                            `}
                          >
                            <g fill="none" stroke="#f3e9de">
                              <circle cx="50" cy="50" r="46" strokeWidth="2.200" strokeDasharray="36 1.500 52 1 24 2" />
                              <circle cx="50" cy="50" r="41.500" strokeWidth="1" />
                              <circle cx="50" cy="50" r="28" strokeWidth="1" strokeDasharray="20 1.500 30 1" />
                            </g>
                            <defs>
                              <path id="svw" d="M50 50m-32.500 0a32.500 32.500 0 1 1 65 0a32.500 32.500 0 1 1 -65 0" />
                            </defs>
                            <g fill="#f3e9de" stroke="none">
                              <path
                                transform="translate(23.30 31.47) rotate(304.76) scale(0.0744) translate(-54.9 -158)"
                                d="M84.4 158.2C78.6 157.8 74.7 156.4 71.7 153.5C70.4 152.4 69.5 151.2 64.9 143.9C63.4 141.6 58.7 133.9 56.8 130.7C53.5 125.0 50.0 119.7 48.6 118.3C47.0 116.6 46.6 116.5 42.3 116.3C38.2 116.1 38.1 116.2 37.8 117.1C37.5 118.3 37.6 149.1 37.9 150.5C38.6 153.5 40.7 155.2 44.5 155.7C45.8 155.8 46.3 156.1 46.3 156.8C46.3 157.4 46.1 157.6 45.5 157.7C43.2 157.9 10.3 157.6 10.1 157.4C9.4 156.7 10.0 156.2 11.5 155.9C15.1 155.3 16.3 154.3 17.3 151.1L17.8 149.6L17.9 115.2C18.0 93.5 18.0 80.5 17.9 79.7C17.4 76.4 14.9 73.7 11.7 73.2C10.3 72.9 10.0 72.8 10.0 72.2C10.0 71.9 10.1 71.6 10.2 71.6C10.5 71.4 54.2 71.5 56.2 71.7C61.3 72.2 62.6 72.4 64.7 72.8C75.5 75.2 81.6 79.8 84.6 87.6C86.0 91.2 86.1 96.7 84.8 99.9C83.1 104.2 81.3 106.7 78.0 109.4C75.0 111.7 69.2 114.1 65.3 114.6C63.6 114.8 63.4 115.6 64.8 116.2C68.2 117.7 73.0 123.5 80.7 135.2C81.3 136.2 83.1 138.9 84.8 141.4C86.4 143.9 88.4 146.9 89.1 148.0C92.0 152.5 95.7 155.5 98.6 155.8C100.0 156.0 100.3 156.2 100.3 156.8C100.3 157.6 100.0 157.7 98.0 157.8C97.1 157.8 95.0 157.9 93.5 158.1C90.6 158.3 87.8 158.4 84.4 158.2ZM50.5 113.7C57.1 113.1 62.4 108.7 64.5 102.1C67.7 92.2 64.6 81.3 57.3 76.3C53.7 74.0 52.1 73.6 44.4 73.5L38.5 73.5L38.2 73.9L37.8 74.4L37.8 93.7C37.8 114.7 37.8 113.7 38.7 113.9C39.3 114.0 48.5 113.9 50.5 113.7Z"
                              />
                              <path
                                transform="translate(27.96 26.12) rotate(317.29) scale(0.0744) translate(-142.9 -158)"
                                d="M107.3 157.6C106.3 157.1 107.0 156.1 108.4 155.8C111.0 155.4 113.3 153.2 113.9 150.4C114.3 148.6 114.5 81.0 114.1 79.0C113.4 75.6 111.3 73.6 107.9 73.2C106.5 73.1 106.0 72.5 106.7 71.8L107.0 71.5L138.2 71.5C168.4 71.6 169.5 71.6 169.8 71.9C170.2 72.3 170.4 73.1 170.8 76.8C171.0 78.4 171.3 80.5 171.4 81.5C172.7 90.1 172.6 90.1 172.1 90.4C171.7 90.6 171.3 90.2 171.0 89.3C170.4 87.3 168.5 84.0 166.1 80.8C164.5 78.6 164.0 78.2 161.7 76.6C157.4 73.5 156.2 73.3 143.3 73.4L135.0 73.4L134.7 73.8C134.4 74.2 134.2 91.8 134.3 109.5C134.3 111.1 134.2 111.1 139.8 111.0C146.7 111.0 149.3 110.8 150.1 110.4C153.7 108.5 156.6 105.0 157.6 101.3C157.9 100.0 158.2 99.5 158.7 99.5C159.3 99.5 159.3 99.2 159.3 110.5C159.3 116.8 159.4 121.6 159.5 122.7C159.6 123.7 159.6 124.6 159.6 124.7C159.2 125.6 158.2 124.8 157.8 123.3C156.6 119.1 153.2 115.1 150.0 113.8C148.1 113.1 135.5 112.8 134.7 113.5L134.3 113.8L134.2 133.0C134.1 153.9 134.1 153.0 135.0 154.1C136.3 155.6 136.7 155.6 148.9 155.4C156.7 155.2 157.3 155.2 158.3 154.9C158.9 154.7 159.9 154.4 160.5 154.3C166.2 153.0 173.6 146.0 177.3 138.2C179.0 134.6 179.1 134.5 179.6 134.7C179.9 134.9 179.9 136.0 179.4 137.9C179.3 138.6 179.1 140.3 178.9 141.8C178.8 143.2 178.5 145.2 178.3 146.2C178.2 147.2 177.9 148.9 177.8 150.1C177.7 151.3 177.6 152.5 177.5 152.8C177.4 153.2 177.2 154.3 177.0 155.3C176.8 156.4 176.6 157.3 176.4 157.5C176.1 157.8 107.9 157.9 107.3 157.6Z"
                              />
                              <path
                                transform="translate(31.80 23.07) rotate(325.94) scale(0.0744) translate(-201.5 -158)"
                                d="M200.1 150.9C191.6 149.4 189.5 136.8 197.1 132.7C202.8 129.5 209.7 131.8 212.2 137.7C212.9 139.4 213.0 142.6 212.4 144.2C210.3 149.4 205.7 151.9 200.1 150.9ZM200.7 111.3C195.0 110.2 191.6 105.2 192.7 99.5C194.4 91.1 205.5 88.5 210.6 95.3C213.5 99.1 213.5 103.6 210.7 107.4C208.6 110.2 204.1 112.0 200.7 111.3Z"
                              />
                              <path
                                transform="translate(36.42 20.47) rotate(335.31) scale(0.0744) translate(-265.5 -158)"
                                d="M246.3 157.6C245.2 157.0 246.1 156.1 247.9 155.9C251.7 155.6 253.8 154.0 255.2 150.2L255.6 149.2L255.6 111.8C255.7 74.4 255.7 74.3 255.3 74.0C255.0 73.7 254.8 73.7 251.5 73.7C244.9 73.7 242.3 74.0 239.5 75.2C234.1 77.4 231.9 79.7 228.1 87.3C226.7 90.1 226.5 90.4 226.0 90.3C225.7 90.2 225.7 89.6 226.1 87.6C226.7 84.3 227.2 77.0 227.5 73.2C227.6 72.2 227.8 71.8 228.3 71.8L233.9 71.8C234.5 71.9 254.2 72.0 287.3 71.8C296.1 71.8 303.3 71.8 303.4 71.8C303.9 72.0 304.2 74.8 304.7 82.7C304.8 84.4 304.9 86.7 305.0 87.8C305.3 90.4 305.2 90.9 304.7 91.0C304.4 91.0 304.3 90.9 304.2 90.6C301.1 83.0 295.2 75.9 290.8 74.4C289.5 74.0 286.2 73.7 281.4 73.6C276.6 73.5 276.2 73.5 275.9 74.1C275.7 74.6 275.6 148.1 275.8 149.6C276.3 153.1 279.0 155.4 283.3 156.0C285.0 156.3 285.8 157.1 284.8 157.7C284.3 157.9 246.8 157.8 246.3 157.6Z"
                              />
                              <path
                                transform="translate(43.41 18.18) rotate(348.30) scale(0.0744) translate(-357.1 -158)"
                                d="M403.1 158.1C403.1 158.0 395.9 158.0 387.1 158.0C370.6 158.0 370.3 158.0 370.3 157.3C370.3 156.9 370.9 156.6 372.1 156.3C374.8 155.6 375.9 154.8 376.9 152.8C377.8 150.9 377.8 151.3 377.9 132.1L378.0 114.4L377.6 114.0L377.1 113.7L357.7 113.7C339.5 113.7 338.3 113.7 338.0 114.0L337.7 114.2L337.7 132.1C337.6 151.3 337.6 150.8 338.5 152.5C339.6 154.5 341.4 155.7 343.8 156.2C345.3 156.5 346.1 157.3 345.3 157.8C345.2 157.8 337.1 157.9 327.4 157.9C310.0 158.0 309.6 158.0 309.3 157.7C308.7 157.0 309.2 156.1 310.3 155.9C313.3 155.5 313.8 155.2 315.2 153.8C316.3 152.7 317.1 151.1 317.3 149.6C317.4 149.1 317.4 132.8 317.4 113.4L317.4 78.2L316.9 77.2C315.9 75.2 313.8 73.5 312.3 73.5C311.3 73.5 310.5 72.7 311.0 72.3C311.5 71.9 344.6 72.0 344.9 72.4C345.4 72.8 344.9 73.2 343.5 73.6C340.9 74.2 339.6 75.4 338.5 77.9L337.9 79.2L337.8 95.0C337.6 111.5 337.6 111.5 338.4 111.8C338.6 111.8 347.4 111.9 357.9 111.9L377.2 111.9L377.6 111.4L378.1 111.0L378.0 95.2C378.0 79.9 378.0 79.4 377.7 78.3C376.9 75.7 375.1 74.0 372.6 73.5C371.2 73.2 370.6 72.6 371.4 72.3C372.1 72.0 404.5 72.2 404.7 72.4C405.0 72.8 404.5 73.2 402.7 73.9C400.2 74.9 398.5 76.9 397.8 79.6C397.4 81.1 397.5 149.6 397.9 150.9C398.8 153.9 400.5 155.6 403.3 156.2C405.0 156.5 405.5 157.3 404.6 157.9C404.3 158.1 403.3 158.3 403.1 158.1Z"
                              />
                              <path
                                transform="translate(50.49 17.50) rotate(360.86) scale(0.0744) translate(-445.5 -158)"
                                d="M410.5 157.8C409.9 157.2 410.4 156.6 411.7 156.3C414.3 155.9 416.7 153.7 417.2 151.1C417.3 150.5 417.3 138.0 417.4 115.1L417.4 79.9L417.0 78.7C416.1 76.1 414.7 74.6 412.3 73.9C410.9 73.5 410.0 72.6 410.7 72.2C410.8 72.2 415.8 72.1 421.9 72.2C428.0 72.2 441.7 72.2 452.5 72.2L472.0 72.2L472.3 72.6C472.5 72.9 472.7 73.4 472.7 74.5C473.2 80.6 473.7 86.1 474.2 88.7C474.5 90.7 474.5 91.0 474.0 91.0C473.6 91.0 473.3 90.6 472.9 89.6C471.9 86.4 466.7 79.6 463.8 77.4C462.7 76.7 460.3 75.4 458.8 74.8C457.3 74.2 453.7 74.0 444.9 74.1C436.6 74.2 436.4 74.2 436.2 74.9C436.2 75.1 436.1 83.4 436.1 93.2L436.1 111.0L436.5 111.4C437.0 111.7 437.2 111.7 443.3 111.7C450.7 111.7 450.6 111.7 452.8 110.2C456.0 108.0 458.2 105.1 459.4 101.3C459.8 100.0 460.2 99.6 460.7 100.1C460.9 100.3 461.0 125.0 460.7 125.3C460.4 125.9 459.6 125.3 459.4 124.2C458.5 120.7 455.0 116.1 452.0 114.6L450.6 113.9L447.2 113.8C439.8 113.5 436.9 113.6 436.4 114.1L436.0 114.4L436.1 133.5C436.1 154.8 436.1 153.5 437.3 154.9C438.3 155.9 438.4 155.9 448.5 155.8C459.5 155.7 459.9 155.6 464.8 153.3C468.3 151.7 470.0 150.4 472.2 147.7C476.0 142.9 477.5 140.6 479.1 136.7C480.1 134.2 481.1 134.6 480.6 137.3C480.4 138.1 480.2 139.4 480.1 140.2C479.9 140.9 479.8 142.5 479.7 143.6C479.6 144.7 479.1 147.8 478.7 150.6C478.2 153.3 477.8 155.9 477.7 156.4C477.7 156.8 477.5 157.4 477.3 157.6L476.9 158.0L443.8 158.1C412.3 158.1 410.7 158.1 410.5 157.8Z"
                              />
                              <path
                                transform="translate(57.13 18.29) rotate(372.67) scale(0.0744) translate(-528.1 -158)"
                                d="M558.4 158.7C547.3 157.8 544.8 156.2 539.1 146.8C537.6 144.4 536.4 142.5 535.4 140.9C534.2 139.1 530.1 132.1 528.8 129.6C528.4 128.9 527.6 127.6 526.9 126.5C526.3 125.4 525.3 123.8 524.7 122.9C522.9 119.8 520.9 117.5 519.5 116.9C519.1 116.8 518.0 116.7 515.6 116.6L512.3 116.6L511.9 117.0L511.6 117.4L511.5 133.5C511.5 145.3 511.5 149.7 511.7 150.4C512.3 153.4 514.3 155.5 517.2 156.2C519.2 156.6 519.3 156.7 519.5 157.1C519.7 157.5 519.7 157.6 519.4 157.9C519.0 158.2 519.0 158.2 508.4 158.2C491.6 158.1 486.0 158.0 485.7 157.8C485.1 157.3 485.7 156.7 487.3 156.3C489.9 155.6 492.0 153.6 492.4 151.3C492.5 150.5 492.6 80.7 492.4 79.9C491.9 76.7 490.0 74.6 487.1 73.8C485.7 73.5 485.0 72.7 485.8 72.4C486.2 72.3 526.7 72.3 528.4 72.5C536.3 73.3 536.1 73.3 539.4 74.2C544.8 75.7 548.0 77.3 551.7 80.4C559.4 86.8 559.5 100.7 551.9 108.1C548.7 111.3 542.3 114.3 538.1 114.8C535.8 115.0 535.8 115.7 538.1 116.8C541.0 118.3 541.7 119.2 548.8 129.8C553.9 137.5 555.1 139.4 556.3 141.4C558.6 145.2 558.9 145.6 560.4 147.8C564.2 153.3 567.1 156.1 569.8 156.6C570.8 156.8 571.2 157.9 570.3 158.3C569.6 158.6 560.9 158.9 558.4 158.7ZM523.8 113.8C531.0 112.6 536.4 107.0 537.4 99.8C537.6 98.7 537.8 97.6 537.8 97.3C538.2 95.9 538.0 90.7 537.5 88.6C535.8 81.7 531.9 77.2 525.8 75.0L524.1 74.4L518.5 74.4C515.4 74.3 512.8 74.4 512.6 74.4C511.6 74.6 511.7 73.7 511.6 94.2C511.4 114.6 511.4 113.7 512.4 114.0C513.2 114.2 521.9 114.1 523.8 113.8Z"
                              />
                              <path
                                transform="translate(63.30 20.34) rotate(384.15) scale(0.0744) translate(-608.2 -158)"
                                d="M636.4 158.4C636.4 158.3 622.3 158.3 605.3 158.3C583.0 158.3 574.1 158.3 573.8 158.2C573.0 157.7 573.6 156.8 574.9 156.6C576.6 156.3 578.1 155.1 579.2 152.9L579.9 151.6L580.0 116.5C580.0 97.2 580.0 80.9 580.0 80.2C579.7 77.2 577.4 74.6 574.5 74.0C573.1 73.7 572.4 72.9 573.1 72.5C573.3 72.4 586.2 72.4 603.9 72.4C633.5 72.4 634.4 72.4 634.6 72.7C634.8 73.1 634.9 73.5 635.2 76.7C635.5 81.1 636.0 86.3 636.2 88.4C636.5 90.7 636.5 91.0 636.0 91.0C635.7 91.0 635.5 90.8 635.3 90.2C633.4 85.7 629.9 80.4 627.0 77.8C625.5 76.4 622.4 74.8 620.7 74.5C619.6 74.3 600.4 74.2 599.8 74.4C599.2 74.6 599.2 75.2 599.1 93.4L599.1 111.4L599.5 111.7C600.1 112.2 612.3 112.1 613.8 111.6C617.3 110.5 620.1 107.4 622.1 102.4C622.9 100.4 623.3 99.8 623.6 100.1C623.8 100.2 624.0 125.3 623.8 125.7C623.4 126.5 622.9 125.9 622.2 123.8C620.7 119.2 618.1 115.9 614.8 114.5L613.8 114.1L607.2 113.9C600.1 113.8 599.4 113.8 599.2 114.4C599.0 114.9 599.0 148.2 599.1 151.3C599.3 153.5 599.3 153.7 599.8 154.4C600.7 155.9 600.4 155.9 609.5 156.1C617.6 156.2 617.9 156.2 622.2 155.6C625.3 155.1 630.0 153.0 632.5 150.9C635.3 148.4 640.1 141.8 641.8 138.0C642.7 135.8 643.1 135.2 643.5 135.2C644.0 135.2 644.0 135.8 643.6 138.2C643.4 139.4 643.1 141.3 643.0 142.4C642.7 145.4 642.5 147.1 642.3 148.2C642.1 148.8 642.0 149.8 641.9 150.5C641.8 152.1 641.0 156.7 640.8 157.5C640.6 158.2 639.9 158.5 638.0 158.5C637.2 158.5 636.5 158.4 636.4 158.4Z"
                              />
                            </g>
                            <text fill="#f3e9de" fontSize="9" letterSpacing="1.700" fontFamily="Pretendard, sans-serif">
                              <textPath href="#svw" startOffset="57%">
                                FILM SPOT
                              </textPath>
                            </text>
                            <rect
                              x="-1"
                              y="38"
                              width="102"
                              height="24"
                              rx="1.500"
                              fill="#2f2722"
                              fillOpacity=".72"
                              stroke="#f3e9de"
                              strokeWidth="1.800"
                            />
                            <text
                              x="50.5"
                              y="55.3"
                              textAnchor="middle"
                              fill="#f3e9de"
                              fontSize="14.5"
                              letterSpacing="1.6"
                              fontWeight="700"
                              fontFamily="Pretendard, sans-serif"
                            >
                              공식 확인
                            </text>
                          </svg>
                        ) : null}
                        {x.stO ? (
                          <svg
                            className="stamp"
                            width="80"
                            height="80"
                            viewBox="0 0 100 100"
                            role="img"
                            aria-label="공식 확인 중"
                            style={css`
                              position: absolute;
                              right: 9px;
                              bottom: 9px;
                              transform: rotate(-17deg);
                              opacity: 0.86;
                              pointer-events: none;
                            `}
                          >
                            <g fill="none" stroke="#f3e9de">
                              <circle cx="50" cy="50" r="46" strokeWidth="2.200" strokeDasharray="36 1.500 52 1 24 2" />
                              <circle cx="50" cy="50" r="41.500" strokeWidth="1" />
                              <circle cx="50" cy="50" r="28" strokeWidth="1" strokeDasharray="20 1.500 30 1" />
                            </g>
                            <defs>
                              <path id="sow" d="M50 50m-32.500 0a32.500 32.500 0 1 1 65 0a32.500 32.500 0 1 1 -65 0" />
                            </defs>
                            <g fill="#f3e9de" stroke="none">
                              <path
                                transform="translate(23.30 31.47) rotate(304.76) scale(0.0744) translate(-54.9 -158)"
                                d="M84.4 158.2C78.6 157.8 74.7 156.4 71.7 153.5C70.4 152.4 69.5 151.2 64.9 143.9C63.4 141.6 58.7 133.9 56.8 130.7C53.5 125.0 50.0 119.7 48.6 118.3C47.0 116.6 46.6 116.5 42.3 116.3C38.2 116.1 38.1 116.2 37.8 117.1C37.5 118.3 37.6 149.1 37.9 150.5C38.6 153.5 40.7 155.2 44.5 155.7C45.8 155.8 46.3 156.1 46.3 156.8C46.3 157.4 46.1 157.6 45.5 157.7C43.2 157.9 10.3 157.6 10.1 157.4C9.4 156.7 10.0 156.2 11.5 155.9C15.1 155.3 16.3 154.3 17.3 151.1L17.8 149.6L17.9 115.2C18.0 93.5 18.0 80.5 17.9 79.7C17.4 76.4 14.9 73.7 11.7 73.2C10.3 72.9 10.0 72.8 10.0 72.2C10.0 71.9 10.1 71.6 10.2 71.6C10.5 71.4 54.2 71.5 56.2 71.7C61.3 72.2 62.6 72.4 64.7 72.8C75.5 75.2 81.6 79.8 84.6 87.6C86.0 91.2 86.1 96.7 84.8 99.9C83.1 104.2 81.3 106.7 78.0 109.4C75.0 111.7 69.2 114.1 65.3 114.6C63.6 114.8 63.4 115.6 64.8 116.2C68.2 117.7 73.0 123.5 80.7 135.2C81.3 136.2 83.1 138.9 84.8 141.4C86.4 143.9 88.4 146.9 89.1 148.0C92.0 152.5 95.7 155.5 98.6 155.8C100.0 156.0 100.3 156.2 100.3 156.8C100.3 157.6 100.0 157.7 98.0 157.8C97.1 157.8 95.0 157.9 93.5 158.1C90.6 158.3 87.8 158.4 84.4 158.2ZM50.5 113.7C57.1 113.1 62.4 108.7 64.5 102.1C67.7 92.2 64.6 81.3 57.3 76.3C53.7 74.0 52.1 73.6 44.4 73.5L38.5 73.5L38.2 73.9L37.8 74.4L37.8 93.7C37.8 114.7 37.8 113.7 38.7 113.9C39.3 114.0 48.5 113.9 50.5 113.7Z"
                              />
                              <path
                                transform="translate(27.96 26.12) rotate(317.29) scale(0.0744) translate(-142.9 -158)"
                                d="M107.3 157.6C106.3 157.1 107.0 156.1 108.4 155.8C111.0 155.4 113.3 153.2 113.9 150.4C114.3 148.6 114.5 81.0 114.1 79.0C113.4 75.6 111.3 73.6 107.9 73.2C106.5 73.1 106.0 72.5 106.7 71.8L107.0 71.5L138.2 71.5C168.4 71.6 169.5 71.6 169.8 71.9C170.2 72.3 170.4 73.1 170.8 76.8C171.0 78.4 171.3 80.5 171.4 81.5C172.7 90.1 172.6 90.1 172.1 90.4C171.7 90.6 171.3 90.2 171.0 89.3C170.4 87.3 168.5 84.0 166.1 80.8C164.5 78.6 164.0 78.2 161.7 76.6C157.4 73.5 156.2 73.3 143.3 73.4L135.0 73.4L134.7 73.8C134.4 74.2 134.2 91.8 134.3 109.5C134.3 111.1 134.2 111.1 139.8 111.0C146.7 111.0 149.3 110.8 150.1 110.4C153.7 108.5 156.6 105.0 157.6 101.3C157.9 100.0 158.2 99.5 158.7 99.5C159.3 99.5 159.3 99.2 159.3 110.5C159.3 116.8 159.4 121.6 159.5 122.7C159.6 123.7 159.6 124.6 159.6 124.7C159.2 125.6 158.2 124.8 157.8 123.3C156.6 119.1 153.2 115.1 150.0 113.8C148.1 113.1 135.5 112.8 134.7 113.5L134.3 113.8L134.2 133.0C134.1 153.9 134.1 153.0 135.0 154.1C136.3 155.6 136.7 155.6 148.9 155.4C156.7 155.2 157.3 155.2 158.3 154.9C158.9 154.7 159.9 154.4 160.5 154.3C166.2 153.0 173.6 146.0 177.3 138.2C179.0 134.6 179.1 134.5 179.6 134.7C179.9 134.9 179.9 136.0 179.4 137.9C179.3 138.6 179.1 140.3 178.9 141.8C178.8 143.2 178.5 145.2 178.3 146.2C178.2 147.2 177.9 148.9 177.8 150.1C177.7 151.3 177.6 152.5 177.5 152.8C177.4 153.2 177.2 154.3 177.0 155.3C176.8 156.4 176.6 157.3 176.4 157.5C176.1 157.8 107.9 157.9 107.3 157.6Z"
                              />
                              <path
                                transform="translate(31.80 23.07) rotate(325.94) scale(0.0744) translate(-201.5 -158)"
                                d="M200.1 150.9C191.6 149.4 189.5 136.8 197.1 132.7C202.8 129.5 209.7 131.8 212.2 137.7C212.9 139.4 213.0 142.6 212.4 144.2C210.3 149.4 205.7 151.9 200.1 150.9ZM200.7 111.3C195.0 110.2 191.6 105.2 192.7 99.5C194.4 91.1 205.5 88.5 210.6 95.3C213.5 99.1 213.5 103.6 210.7 107.4C208.6 110.2 204.1 112.0 200.7 111.3Z"
                              />
                              <path
                                transform="translate(36.42 20.47) rotate(335.31) scale(0.0744) translate(-265.5 -158)"
                                d="M246.3 157.6C245.2 157.0 246.1 156.1 247.9 155.9C251.7 155.6 253.8 154.0 255.2 150.2L255.6 149.2L255.6 111.8C255.7 74.4 255.7 74.3 255.3 74.0C255.0 73.7 254.8 73.7 251.5 73.7C244.9 73.7 242.3 74.0 239.5 75.2C234.1 77.4 231.9 79.7 228.1 87.3C226.7 90.1 226.5 90.4 226.0 90.3C225.7 90.2 225.7 89.6 226.1 87.6C226.7 84.3 227.2 77.0 227.5 73.2C227.6 72.2 227.8 71.8 228.3 71.8L233.9 71.8C234.5 71.9 254.2 72.0 287.3 71.8C296.1 71.8 303.3 71.8 303.4 71.8C303.9 72.0 304.2 74.8 304.7 82.7C304.8 84.4 304.9 86.7 305.0 87.8C305.3 90.4 305.2 90.9 304.7 91.0C304.4 91.0 304.3 90.9 304.2 90.6C301.1 83.0 295.2 75.9 290.8 74.4C289.5 74.0 286.2 73.7 281.4 73.6C276.6 73.5 276.2 73.5 275.9 74.1C275.7 74.6 275.6 148.1 275.8 149.6C276.3 153.1 279.0 155.4 283.3 156.0C285.0 156.3 285.8 157.1 284.8 157.7C284.3 157.9 246.8 157.8 246.3 157.6Z"
                              />
                              <path
                                transform="translate(43.41 18.18) rotate(348.30) scale(0.0744) translate(-357.1 -158)"
                                d="M403.1 158.1C403.1 158.0 395.9 158.0 387.1 158.0C370.6 158.0 370.3 158.0 370.3 157.3C370.3 156.9 370.9 156.6 372.1 156.3C374.8 155.6 375.9 154.8 376.9 152.8C377.8 150.9 377.8 151.3 377.9 132.1L378.0 114.4L377.6 114.0L377.1 113.7L357.7 113.7C339.5 113.7 338.3 113.7 338.0 114.0L337.7 114.2L337.7 132.1C337.6 151.3 337.6 150.8 338.5 152.5C339.6 154.5 341.4 155.7 343.8 156.2C345.3 156.5 346.1 157.3 345.3 157.8C345.2 157.8 337.1 157.9 327.4 157.9C310.0 158.0 309.6 158.0 309.3 157.7C308.7 157.0 309.2 156.1 310.3 155.9C313.3 155.5 313.8 155.2 315.2 153.8C316.3 152.7 317.1 151.1 317.3 149.6C317.4 149.1 317.4 132.8 317.4 113.4L317.4 78.2L316.9 77.2C315.9 75.2 313.8 73.5 312.3 73.5C311.3 73.5 310.5 72.7 311.0 72.3C311.5 71.9 344.6 72.0 344.9 72.4C345.4 72.8 344.9 73.2 343.5 73.6C340.9 74.2 339.6 75.4 338.5 77.9L337.9 79.2L337.8 95.0C337.6 111.5 337.6 111.5 338.4 111.8C338.6 111.8 347.4 111.9 357.9 111.9L377.2 111.9L377.6 111.4L378.1 111.0L378.0 95.2C378.0 79.9 378.0 79.4 377.7 78.3C376.9 75.7 375.1 74.0 372.6 73.5C371.2 73.2 370.6 72.6 371.4 72.3C372.1 72.0 404.5 72.2 404.7 72.4C405.0 72.8 404.5 73.2 402.7 73.9C400.2 74.9 398.5 76.9 397.8 79.6C397.4 81.1 397.5 149.6 397.9 150.9C398.8 153.9 400.5 155.6 403.3 156.2C405.0 156.5 405.5 157.3 404.6 157.9C404.3 158.1 403.3 158.3 403.1 158.1Z"
                              />
                              <path
                                transform="translate(50.49 17.50) rotate(360.86) scale(0.0744) translate(-445.5 -158)"
                                d="M410.5 157.8C409.9 157.2 410.4 156.6 411.7 156.3C414.3 155.9 416.7 153.7 417.2 151.1C417.3 150.5 417.3 138.0 417.4 115.1L417.4 79.9L417.0 78.7C416.1 76.1 414.7 74.6 412.3 73.9C410.9 73.5 410.0 72.6 410.7 72.2C410.8 72.2 415.8 72.1 421.9 72.2C428.0 72.2 441.7 72.2 452.5 72.2L472.0 72.2L472.3 72.6C472.5 72.9 472.7 73.4 472.7 74.5C473.2 80.6 473.7 86.1 474.2 88.7C474.5 90.7 474.5 91.0 474.0 91.0C473.6 91.0 473.3 90.6 472.9 89.6C471.9 86.4 466.7 79.6 463.8 77.4C462.7 76.7 460.3 75.4 458.8 74.8C457.3 74.2 453.7 74.0 444.9 74.1C436.6 74.2 436.4 74.2 436.2 74.9C436.2 75.1 436.1 83.4 436.1 93.2L436.1 111.0L436.5 111.4C437.0 111.7 437.2 111.7 443.3 111.7C450.7 111.7 450.6 111.7 452.8 110.2C456.0 108.0 458.2 105.1 459.4 101.3C459.8 100.0 460.2 99.6 460.7 100.1C460.9 100.3 461.0 125.0 460.7 125.3C460.4 125.9 459.6 125.3 459.4 124.2C458.5 120.7 455.0 116.1 452.0 114.6L450.6 113.9L447.2 113.8C439.8 113.5 436.9 113.6 436.4 114.1L436.0 114.4L436.1 133.5C436.1 154.8 436.1 153.5 437.3 154.9C438.3 155.9 438.4 155.9 448.5 155.8C459.5 155.7 459.9 155.6 464.8 153.3C468.3 151.7 470.0 150.4 472.2 147.7C476.0 142.9 477.5 140.6 479.1 136.7C480.1 134.2 481.1 134.6 480.6 137.3C480.4 138.1 480.2 139.4 480.1 140.2C479.9 140.9 479.8 142.5 479.7 143.6C479.6 144.7 479.1 147.8 478.7 150.6C478.2 153.3 477.8 155.9 477.7 156.4C477.7 156.8 477.5 157.4 477.3 157.6L476.9 158.0L443.8 158.1C412.3 158.1 410.7 158.1 410.5 157.8Z"
                              />
                              <path
                                transform="translate(57.13 18.29) rotate(372.67) scale(0.0744) translate(-528.1 -158)"
                                d="M558.4 158.7C547.3 157.8 544.8 156.2 539.1 146.8C537.6 144.4 536.4 142.5 535.4 140.9C534.2 139.1 530.1 132.1 528.8 129.6C528.4 128.9 527.6 127.6 526.9 126.5C526.3 125.4 525.3 123.8 524.7 122.9C522.9 119.8 520.9 117.5 519.5 116.9C519.1 116.8 518.0 116.7 515.6 116.6L512.3 116.6L511.9 117.0L511.6 117.4L511.5 133.5C511.5 145.3 511.5 149.7 511.7 150.4C512.3 153.4 514.3 155.5 517.2 156.2C519.2 156.6 519.3 156.7 519.5 157.1C519.7 157.5 519.7 157.6 519.4 157.9C519.0 158.2 519.0 158.2 508.4 158.2C491.6 158.1 486.0 158.0 485.7 157.8C485.1 157.3 485.7 156.7 487.3 156.3C489.9 155.6 492.0 153.6 492.4 151.3C492.5 150.5 492.6 80.7 492.4 79.9C491.9 76.7 490.0 74.6 487.1 73.8C485.7 73.5 485.0 72.7 485.8 72.4C486.2 72.3 526.7 72.3 528.4 72.5C536.3 73.3 536.1 73.3 539.4 74.2C544.8 75.7 548.0 77.3 551.7 80.4C559.4 86.8 559.5 100.7 551.9 108.1C548.7 111.3 542.3 114.3 538.1 114.8C535.8 115.0 535.8 115.7 538.1 116.8C541.0 118.3 541.7 119.2 548.8 129.8C553.9 137.5 555.1 139.4 556.3 141.4C558.6 145.2 558.9 145.6 560.4 147.8C564.2 153.3 567.1 156.1 569.8 156.6C570.8 156.8 571.2 157.9 570.3 158.3C569.6 158.6 560.9 158.9 558.4 158.7ZM523.8 113.8C531.0 112.6 536.4 107.0 537.4 99.8C537.6 98.7 537.8 97.6 537.8 97.3C538.2 95.9 538.0 90.7 537.5 88.6C535.8 81.7 531.9 77.2 525.8 75.0L524.1 74.4L518.5 74.4C515.4 74.3 512.8 74.4 512.6 74.4C511.6 74.6 511.7 73.7 511.6 94.2C511.4 114.6 511.4 113.7 512.4 114.0C513.2 114.2 521.9 114.1 523.8 113.8Z"
                              />
                              <path
                                transform="translate(63.30 20.34) rotate(384.15) scale(0.0744) translate(-608.2 -158)"
                                d="M636.4 158.4C636.4 158.3 622.3 158.3 605.3 158.3C583.0 158.3 574.1 158.3 573.8 158.2C573.0 157.7 573.6 156.8 574.9 156.6C576.6 156.3 578.1 155.1 579.2 152.9L579.9 151.6L580.0 116.5C580.0 97.2 580.0 80.9 580.0 80.2C579.7 77.2 577.4 74.6 574.5 74.0C573.1 73.7 572.4 72.9 573.1 72.5C573.3 72.4 586.2 72.4 603.9 72.4C633.5 72.4 634.4 72.4 634.6 72.7C634.8 73.1 634.9 73.5 635.2 76.7C635.5 81.1 636.0 86.3 636.2 88.4C636.5 90.7 636.5 91.0 636.0 91.0C635.7 91.0 635.5 90.8 635.3 90.2C633.4 85.7 629.9 80.4 627.0 77.8C625.5 76.4 622.4 74.8 620.7 74.5C619.6 74.3 600.4 74.2 599.8 74.4C599.2 74.6 599.2 75.2 599.1 93.4L599.1 111.4L599.5 111.7C600.1 112.2 612.3 112.1 613.8 111.6C617.3 110.5 620.1 107.4 622.1 102.4C622.9 100.4 623.3 99.8 623.6 100.1C623.8 100.2 624.0 125.3 623.8 125.7C623.4 126.5 622.9 125.9 622.2 123.8C620.7 119.2 618.1 115.9 614.8 114.5L613.8 114.1L607.2 113.9C600.1 113.8 599.4 113.8 599.2 114.4C599.0 114.9 599.0 148.2 599.1 151.3C599.3 153.5 599.3 153.7 599.8 154.4C600.7 155.9 600.4 155.9 609.5 156.1C617.6 156.2 617.9 156.2 622.2 155.6C625.3 155.1 630.0 153.0 632.5 150.9C635.3 148.4 640.1 141.8 641.8 138.0C642.7 135.8 643.1 135.2 643.5 135.2C644.0 135.2 644.0 135.8 643.6 138.2C643.4 139.4 643.1 141.3 643.0 142.4C642.7 145.4 642.5 147.1 642.3 148.2C642.1 148.8 642.0 149.8 641.9 150.5C641.8 152.1 641.0 156.7 640.8 157.5C640.6 158.2 639.9 158.5 638.0 158.5C637.2 158.5 636.5 158.4 636.4 158.4Z"
                              />
                            </g>
                            <text fill="#f3e9de" fontSize="9" letterSpacing="1.700" fontFamily="Pretendard, sans-serif">
                              <textPath href="#sow" startOffset="57%">
                                FILM SPOT
                              </textPath>
                            </text>
                            <rect
                              x="-1"
                              y="38"
                              width="102"
                              height="24"
                              rx="1.500"
                              fill="#2f2722"
                              fillOpacity=".72"
                              stroke="#f3e9de"
                              strokeWidth="1.800"
                            />
                            <text
                              x="50.3"
                              y="54.8"
                              textAnchor="middle"
                              fill="#f3e9de"
                              fontSize="13.4"
                              letterSpacing="0.5"
                              fontWeight="700"
                              fontFamily="Pretendard, sans-serif"
                            >
                              공식 확인 중
                            </text>
                          </svg>
                        ) : null}
                      </a>
                      <button
                        className={x.pc}
                        aria-label={x.hl}
                        aria-pressed={x.on}
                        onClick={x.save}
                        style={css`
                          position: absolute;
                          right: 6px;
                          top: 6px;
                          width: 44px;
                          height: 44px;
                          padding: 0;
                          border: 0;
                          background: transparent;
                          color: #fbf6ef;
                          display: grid;
                          place-items: center;
                        `}
                      >
                        {x.on ? (
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            style={css`
                              flex: none;
                              display: block;
                            `}
                          >
                            <path d="M12 20.500S3 15 3 8.700A4.700 4.700 0 0 1 12 6.800a4.700 4.700 0 0 1 9 1.900C21 15 12 20.500 12 20.500z" />
                          </svg>
                        ) : null}
                        {x.off ? (
                          <svg
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinejoin="round"
                            aria-hidden="true"
                            style={css`
                              flex: none;
                              display: block;
                            `}
                          >
                            <path d="M12 20.500S3 15 3 8.700A4.700 4.700 0 0 1 12 6.800a4.700 4.700 0 0 1 9 1.900C21 15 12 20.500 12 20.500z" />
                          </svg>
                        ) : null}
                        {x.sp ? (
                          <span
                            aria-hidden="true"
                            style={css`
                              position: absolute;
                              inset: 6px;
                              pointer-events: none;
                            `}
                          >
                            <svg
                              className="sk"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                right: -5px;
                                top: -6px;
                                opacity: 0;
                                animation-delay: 0s;
                                filter: drop-shadow(0 0 2px rgba(36, 28, 23, 0.7));
                              `}
                            >
                              <path
                                d="M12 0c.7 7.6 3.4 11 12 12-8.6 1-11.3 4.4-12 12-.7-7.6-3.4-11-12-12 8.600-1 11.300-4.400 12-12z"
                                fill="#fbf6ef"
                              />
                            </svg>
                            <svg
                              className="sk"
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                left: -1px;
                                top: 1px;
                                opacity: 0;
                                animation-delay: 0.12s;
                                filter: drop-shadow(0 0 2px rgba(36, 28, 23, 0.7));
                              `}
                            >
                              <path
                                d="M12 0c.7 7.6 3.4 11 12 12-8.6 1-11.3 4.4-12 12-.7-7.6-3.4-11-12-12 8.600-1 11.300-4.400 12-12z"
                                fill="#fbf6ef"
                              />
                            </svg>
                            <svg
                              className="sk"
                              width="9"
                              height="9"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              style={css`
                                position: absolute;
                                right: 1px;
                                bottom: 0;
                                opacity: 0;
                                animation-delay: 0.2s;
                                filter: drop-shadow(0 0 2px rgba(36, 28, 23, 0.7));
                              `}
                            >
                              <path
                                d="M12 0c.7 7.6 3.4 11 12 12-8.6 1-11.3 4.4-12 12-.7-7.6-3.4-11-12-12 8.600-1 11.300-4.400 12-12z"
                                fill="#fbf6ef"
                              />
                            </svg>
                          </span>
                        ) : null}
                      </button>
                    </article>
                  </Fragment>
                ))}
              </div>
            </section>
            <div
              style={css`
                position: relative;
                flex: 1 1 330px;
                max-width: 370px;
                min-height: 270px;
              `}
            >
              <a
                href="#/records"
                style={css`
                  position: absolute;
                  left: 0;
                  top: 0;
                  bottom: 0;
                  right: 62px;
                  box-sizing: border-box;
                  padding: 12px;
                  border-radius: 18px;
                  background: #f5ede4;
                  box-shadow: 2px 5px 14px rgba(60, 42, 28, 0.2);
                  color: #241f1a;
                  display: block;
                `}
              >
                <span
                  style={css`
                    height: 100%;
                    box-sizing: border-box;
                    position: relative;
                    border: 1px solid #d3c2b0;
                    padding: 20px 20px;
                    display: flex;
                    flex-direction: column;
                  `}
                >
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      top: -1px;
                      left: -1px;
                      width: 7px;
                      height: 7px;
                      background: #f5ede4;
                      border-bottom: 1px solid #d3c2b0;
                      border-right: 1px solid #d3c2b0;
                    `}
                  />
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      top: -1px;
                      right: -1px;
                      width: 7px;
                      height: 7px;
                      background: #f5ede4;
                      border-bottom: 1px solid #d3c2b0;
                      border-left: 1px solid #d3c2b0;
                    `}
                  />
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      bottom: -1px;
                      left: -1px;
                      width: 7px;
                      height: 7px;
                      background: #f5ede4;
                      border-top: 1px solid #d3c2b0;
                      border-right: 1px solid #d3c2b0;
                    `}
                  />
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      bottom: -1px;
                      right: -1px;
                      width: 7px;
                      height: 7px;
                      background: #f5ede4;
                      border-top: 1px solid #d3c2b0;
                      border-left: 1px solid #d3c2b0;
                    `}
                  />
                  <span
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 16px;
                    `}
                  >
                    <span
                      style={css`
                        font-family: Pretendard, sans-serif;
                        font-size: 20px;
                        line-height: 1.4;
                      `}
                    >
                      <svg
                        width="119.1"
                        height="17"
                        viewBox="8.4 69.0 636.6 90.9"
                        role="img"
                        aria-label="RE:THERE"
                        style={css`
                          flex: none;
                          display: block;
                          margin: 5px 0 6px;
                        `}
                      >
                        <path d={LOGO} fill="#241f1a" />
                      </svg>
                      Travel Journal
                    </span>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={css`
                        flex: none;
                        display: block;
                      `}
                    >
                      <path
                        d="M12 0c.7 7.6 3.4 11 12 12-8.6 1-11.3 4.4-12 12-.7-7.6-3.4-11-12-12 8.600-1 11.300-4.400 12-12z"
                        fill="#241f1a"
                      />
                    </svg>
                  </span>
                  <i
                    aria-hidden="true"
                    style={css`
                      height: 1px;
                      background: #ded0c1;
                      margin: 13px 0;
                    `}
                  />
                  <span
                    style={css`
                      font-size: 16px;
                      display: flex;
                      flex-direction: column;
                      align-items: flex-start;
                    `}
                  >
                    <span
                      style={css`
                        position: relative;
                        line-height: 1.95;
                      `}
                    >
                      다시 찾은 그곳,
                      <svg
                        width="98"
                        height="6"
                        viewBox="0 0 98 6"
                        fill="none"
                        stroke="#b9a48f"
                        strokeWidth="1.300"
                        strokeLinecap="round"
                        aria-hidden="true"
                        style={css`
                          position: absolute;
                          left: 0;
                          bottom: 1px;
                        `}
                      >
                        <path d="M1 3.500C29 1.500 59 4.500 96 2M12 5C39 4 59 5.500 78 4.200" />
                      </svg>
                    </span>
                    <span
                      style={css`
                        position: relative;
                        line-height: 1.95;
                      `}
                    >
                      여전히 남은 장면을
                      <svg
                        width="122"
                        height="6"
                        viewBox="0 0 122 6"
                        fill="none"
                        stroke="#b9a48f"
                        strokeWidth="1.300"
                        strokeLinecap="round"
                        aria-hidden="true"
                        style={css`
                          position: absolute;
                          left: 0;
                          bottom: 1px;
                        `}
                      >
                        <path d="M1 3.500C37 1.500 73 4.500 120 2M15 5C49 4 73 5.500 98 4.200" />
                      </svg>
                    </span>
                    <span
                      style={css`
                        position: relative;
                        line-height: 1.95;
                      `}
                    >
                      기록해보세요.
                      <svg
                        width="84"
                        height="6"
                        viewBox="0 0 84 6"
                        fill="none"
                        stroke="#b9a48f"
                        strokeWidth="1.300"
                        strokeLinecap="round"
                        aria-hidden="true"
                        style={css`
                          position: absolute;
                          left: 0;
                          bottom: 1px;
                        `}
                      >
                        <path d="M1 3.500C25 1.500 50 4.500 82 2M10 5C34 4 50 5.500 67 4.200" />
                      </svg>
                    </span>
                  </span>
                  <span
                    style={css`
                      flex: 1;
                    `}
                  />
                  <span
                    style={css`
                      align-self: flex-start;
                      display: inline-flex;
                      align-items: center;
                      gap: 10px;
                      padding-bottom: 5px;
                      border-bottom: 1px solid #8b7c6e;
                      font-size: 16px;
                      font-weight: 700;
                    `}
                  >
                    기록하러 가기
                    <Icon name="arrow-right" size={16} stroke={1.5} />
                  </span>
                </span>
              </a>
              <span
                style={css`
                  position: absolute;
                  right: 2px;
                  top: 24px;
                  width: 106px;
                  box-sizing: border-box;
                  padding: 9px 9px 26px;
                  background: #fbf6ef;
                  box-shadow: 1px 4px 12px rgba(60, 42, 28, 0.26);
                  transform: rotate(7deg);
                  pointer-events: none;
                `}
              >
                <img
                  className="plain"
                  src={img.towerSmall}
                  alt="해 질 녘 남산타워"
                  style={css`
                    display: block;
                    width: 88px;
                    height: 130px;
                    object-fit: cover;
                  `}
                />
                <svg
                  width="50"
                  height="20"
                  viewBox="0 0 50 20"
                  fill="none"
                  stroke="#3a2f28"
                  strokeWidth="1.300"
                  aria-hidden="true"
                  style={css`
                    position: absolute;
                    left: 28px;
                    top: -11px;
                  `}
                >
                  <path d="M6 17c-5-3-4-12 2-12h34c6 0 6 11 1 11s-5-8 0-8M8 5c5 1 4 10 0 11" />
                </svg>
              </span>
            </div>
          </div>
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
                font-size: 24px;
                font-weight: 600;
                color: #241f1a;
                margin: 0;
                letter-spacing: 0.01em;
              `}
            >
              이 장면, 기억나세요?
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
              href="#/works"
              style={css`
                min-height: 44px;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                font-size: 16px;
                font-weight: 400;
                color: #241f1a;
              `}
            >
              작품 205편 모두 보기
              <Icon name="chevron-right" size={17} />
            </a>
          </div>
          <div
            style={css`
              margin-top: -18px;
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
              gap: 24px;
            `}
          >
            <a
              onClick={v.go?.w1}
              href="#/work"
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                min-width: 0;
                color: #241f1a;
              `}
            >
              <span
                style={css`
                  position: relative;
                  width: 100%;
                  height: 146px;
                  flex: none;
                  border-radius: 18px;
                  overflow: hidden;
                  background: #e6dacd;
                  color: #5a4e44;
                  display: grid;
                  place-items: center;
                `}
              >
                <img
                  src={img.coverGoblin}
                  alt=""
                  style={css`
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: 10% 40%;
                  `}
                />
              </span>
              <span
                style={css`
                  min-width: 0;
                  display: flex;
                  flex-direction: column;
                  gap: 3px;
                `}
              >
                <b
                  style={css`
                    font-size: 20px;
                    line-height: 1.35;
                  `}
                >
                  도깨비
                </b>
                <span
                  style={css`
                    display: flex;
                    justify-content: space-between;
                    gap: 10px;
                    font-size: 16px;
                    color: #51463d;
                  `}
                >
                  <span>드라마, 2016</span>
                  <span>촬영지 39곳</span>
                </span>
              </span>
            </a>
            <a
              onClick={v.go?.w204}
              href="#/work"
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                min-width: 0;
                color: #241f1a;
              `}
            >
              <span
                style={css`
                  position: relative;
                  width: 100%;
                  height: 146px;
                  flex: none;
                  border-radius: 18px;
                  overflow: hidden;
                  background: #e6dacd;
                  color: #5a4e44;
                  display: grid;
                  place-items: center;
                `}
              >
                <img
                  src={img.coverSunshine}
                  alt=""
                  style={css`
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: 10% 40%;
                  `}
                />
              </span>
              <span
                style={css`
                  min-width: 0;
                  display: flex;
                  flex-direction: column;
                  gap: 3px;
                `}
              >
                <b
                  style={css`
                    font-size: 20px;
                    line-height: 1.35;
                  `}
                >
                  미스터 션샤인
                </b>
                <span
                  style={css`
                    display: flex;
                    justify-content: space-between;
                    gap: 10px;
                    font-size: 16px;
                    color: #51463d;
                  `}
                >
                  <span>드라마, 2018</span>
                  <span>촬영지 13곳</span>
                </span>
              </span>
            </a>
            <a
              onClick={v.go?.w205}
              href="#/work"
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                min-width: 0;
                color: #241f1a;
              `}
            >
              <span
                style={css`
                  position: relative;
                  width: 100%;
                  height: 146px;
                  flex: none;
                  border-radius: 18px;
                  overflow: hidden;
                  background: #e6dacd;
                  color: #5a4e44;
                  display: grid;
                  place-items: center;
                `}
              >
                <img
                  src={img.coverReply1994}
                  alt=""
                  style={css`
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: 10% 40%;
                  `}
                />
              </span>
              <span
                style={css`
                  min-width: 0;
                  display: flex;
                  flex-direction: column;
                  gap: 3px;
                `}
              >
                <b
                  style={css`
                    font-size: 20px;
                    line-height: 1.35;
                  `}
                >
                  응답하라 1994
                </b>
                <span
                  style={css`
                    display: flex;
                    justify-content: space-between;
                    gap: 10px;
                    font-size: 16px;
                    color: #51463d;
                  `}
                >
                  <span>드라마, 2013</span>
                  <span>촬영지 3곳</span>
                </span>
              </span>
            </a>
            <a
              onClick={v.go?.w100}
              href="#/work"
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                min-width: 0;
                color: #241f1a;
              `}
            >
              <span
                style={css`
                  position: relative;
                  width: 100%;
                  height: 146px;
                  flex: none;
                  border-radius: 18px;
                  overflow: hidden;
                  background: #e6dacd;
                  color: #5a4e44;
                  display: grid;
                  place-items: center;
                `}
              >
                <img
                  src={img.hill}
                  alt=""
                  style={css`
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: 10% 40%;
                  `}
                />
              </span>
              <span
                style={css`
                  min-width: 0;
                  display: flex;
                  flex-direction: column;
                  gap: 3px;
                `}
              >
                <b
                  style={css`
                    font-size: 20px;
                    line-height: 1.35;
                  `}
                >
                  사내맞선
                </b>
                <span
                  style={css`
                    display: flex;
                    justify-content: space-between;
                    gap: 10px;
                    font-size: 16px;
                    color: #51463d;
                  `}
                >
                  <span>드라마, 2022</span>
                  <span>촬영지 5곳</span>
                </span>
              </span>
            </a>
          </div>
          <a
            onClick={v.tg?.go}
            href="#/community"
            style={css`
              padding: 36px 48px 36px 232px;
              border-radius: 18px;
              position: relative;
              overflow: hidden;
              background: #2f2722;
              color: #f0e4d9;
              display: flex;
              align-items: center;
              gap: 16px;
            `}
          >
            <img
              className="plain"
              src={img.cameraBand}
              alt=""
              style={css`
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: 0 50%;
              `}
            />
            <i
              aria-hidden="true"
              style={css`
                position: absolute;
                inset: 0;
                background: linear-gradient(90deg, rgba(30, 24, 19, 0) 14%, rgba(30, 24, 19, 0.34) 30%);
              `}
            />
            <i
              aria-hidden="true"
              style={css`
                position: absolute;
                top: 16px;
                left: 16px;
                width: 20px;
                height: 20px;
                border-top: 1px solid rgba(240, 228, 217, 0.6);
                border-left: 1px solid rgba(240, 228, 217, 0.6);
                pointer-events: none;
              `}
            />
            <i
              aria-hidden="true"
              style={css`
                position: absolute;
                top: 16px;
                right: 16px;
                width: 20px;
                height: 20px;
                border-top: 1px solid rgba(240, 228, 217, 0.6);
                border-right: 1px solid rgba(240, 228, 217, 0.6);
                pointer-events: none;
              `}
            />
            <i
              aria-hidden="true"
              style={css`
                position: absolute;
                bottom: 16px;
                left: 16px;
                width: 20px;
                height: 20px;
                border-bottom: 1px solid rgba(240, 228, 217, 0.6);
                border-left: 1px solid rgba(240, 228, 217, 0.6);
                pointer-events: none;
              `}
            />
            <i
              aria-hidden="true"
              style={css`
                position: absolute;
                bottom: 16px;
                right: 16px;
                width: 20px;
                height: 20px;
                border-bottom: 1px solid rgba(240, 228, 217, 0.6);
                border-right: 1px solid rgba(240, 228, 217, 0.6);
                pointer-events: none;
              `}
            />
            <span
              style={css`
                position: relative;
                flex: 1;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 3px;
              `}
            >
              <span
                style={css`
                  font-size: 16px;
                  font-weight: 400;
                  color: #cdb8a4;
                `}
              >
                오늘의 한 판
              </span>
              <b
                style={css`
                  font-weight: 600;
                  font-size: 23px;
                  letter-spacing: 0;
                  line-height: 1.35;
                `}
              >
                {v.tg?.q}
              </b>
              <span
                style={css`
                  font-size: 17px;
                  font-weight: 500;
                  color: #d9cbbd;
                `}
              >
                {v.tg?.o}
              </span>
            </span>
            <span
              style={css`
                position: relative;
                flex: none;
                min-height: 46px;
                box-sizing: border-box;
                padding: 0 20px;
                border-radius: 999px;
                border: 1px solid #d9cbbd;
                background: transparent;
                color: #f0e4d9;
                font-size: 16px;
                font-weight: 400;
                display: inline-flex;
                align-items: center;
                gap: 10px;
              `}
            >
              {v.tg?.b}
              <Icon name="arrow-right" size={17} stroke={1.5} />
            </span>
          </a>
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
                gap: 14px;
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
                    font-size: 24px;
                    font-weight: 600;
                    color: #241f1a;
                    margin: 0;
                    letter-spacing: 0.01em;
                  `}
                >
                  지도에서 찾기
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
                  href="#/map"
                  style={css`
                    min-height: 44px;
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    font-size: 16px;
                    font-weight: 400;
                    color: #241f1a;
                  `}
                >
                  지도 열기
                  <Icon name="chevron-right" size={17} />
                </a>
              </div>
              <div
                style={css`
                  position: relative;
                  height: 330px;
                  border-radius: 18px;
                  overflow: hidden;
                  box-shadow: 0 2px 10px rgba(60, 42, 28, 0.16);
                `}
              >
                <a
                  onClick={v.go?.map}
                  href="#/map"
                  aria-label="지도 열기. 서울 20곳, 인천 10곳, 강원 4곳"
                  style={css`
                    position: absolute;
                    inset: 0;
                    display: block;
                    color: #241f1a;
                  `}
                >
                  <svg
                    viewBox="40 90 640 282"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                    style={css`
                      display: block;
                      width: 100%;
                      height: 330px;
                    `}
                  >
                    <rect width="800" height="900" fill="#cdd5d3" />
                    <path d={MAP_LAND} fill="#f0e7db" />
                    <path d={MAP_FOREST} fill="#d8dbcb" />
                    <path d={MAP_BORDER} fill="none" stroke="#f9f3eb" strokeWidth="1.8" />
                    <path d={MAP_ROAD} fill="none" stroke="#d6ba8a" strokeWidth="3" />
                    <path d={MAP_ROAD} fill="none" stroke="#ecd9ad" strokeWidth="1.8" />
                    <path
                      d="M271 182L269.5 164L270.5 159L272 157.5L275.5 157L280 155.5L286.5 150.5L301 128.5L303 125.5L309.5 120.5L312.5 117.5L315.5 109L318 103.5L320 101L321 100L330 92L341 85.5L352 81L363 80L367.5 80.5L388.5 79L404 83.5L409 83L419 80L450.5 77L452.5 78L454 81.5L456.5 83L458.5 84L469.5 81.5L487 82.5L498.5 81.5L509.5 77.5L520.5 70.5L529 61.5L533 56L536 50L538.5 43.5L539 36L538 28.5L537 25L538.5 22.5L542.5 18.5L552 13.5"
                      fill="none"
                      stroke="#b09f8f"
                      strokeWidth="1"
                      strokeDasharray="4 3"
                    />
                  </svg>
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      inset: 0;
                      background: linear-gradient(
                        90deg,
                        rgba(243, 235, 226, 0.97) 17%,
                        rgba(243, 235, 226, 0.82) 25%,
                        rgba(243, 235, 226, 0) 40%
                      );
                    `}
                  />
                  <span
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      left: 49%;
                      top: 46%;
                      transform: translate(-50%, -19px);
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      gap: 3px;
                      color: #241f1a;
                    `}
                  >
                    <b
                      style={css`
                        width: 38px;
                        height: 38px;
                        border-radius: 50%;
                        background: #2f2722;
                        color: #f6eee5;
                        display: grid;
                        place-items: center;
                        font-weight: 400;
                        font-size: 17px;
                        box-shadow: 0 2px 6px rgba(47, 39, 34, 0.3);
                      `}
                    >
                      20
                    </b>
                    <span
                      style={css`
                        font-size: 14px;
                        line-height: 1.2;
                        text-shadow:
                          0 0 3px #f0e7db,
                          0 0 3px #f0e7db,
                          0 0 3px #f0e7db;
                      `}
                    >
                      서울
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      left: 31.5%;
                      top: 62.5%;
                      transform: translate(-50%, -19px);
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      gap: 3px;
                      color: #241f1a;
                    `}
                  >
                    <b
                      style={css`
                        width: 38px;
                        height: 38px;
                        border-radius: 50%;
                        background: #2f2722;
                        color: #f6eee5;
                        display: grid;
                        place-items: center;
                        font-weight: 400;
                        font-size: 17px;
                        box-shadow: 0 2px 6px rgba(47, 39, 34, 0.3);
                      `}
                    >
                      10
                    </b>
                    <span
                      style={css`
                        font-size: 14px;
                        line-height: 1.2;
                        text-shadow:
                          0 0 3px #f0e7db,
                          0 0 3px #f0e7db,
                          0 0 3px #f0e7db;
                      `}
                    >
                      인천
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      left: 85%;
                      top: 69%;
                      transform: translate(-50%, -19px);
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      gap: 3px;
                      color: #241f1a;
                    `}
                  >
                    <b
                      style={css`
                        width: 38px;
                        height: 38px;
                        border-radius: 50%;
                        background: #2f2722;
                        color: #f6eee5;
                        display: grid;
                        place-items: center;
                        font-weight: 400;
                        font-size: 17px;
                        box-shadow: 0 2px 6px rgba(47, 39, 34, 0.3);
                      `}
                    >
                      4
                    </b>
                    <span
                      style={css`
                        font-size: 14px;
                        line-height: 1.2;
                        text-shadow:
                          0 0 3px #f0e7db,
                          0 0 3px #f0e7db,
                          0 0 3px #f0e7db;
                      `}
                    >
                      강원
                    </span>
                  </span>
                  <span
                    style={css`
                      position: absolute;
                      left: 28px;
                      top: 118px;
                      width: 172px;
                      display: flex;
                      flex-direction: column;
                      gap: 14px;
                    `}
                  >
                    <span
                      lang="en"
                      style={css`
                        font-size: 21px;
                        letter-spacing: 0.05em;
                        line-height: 1.5;
                        padding: 15px 0 14px;
                        border-top: 1px solid rgba(139, 120, 104, 0.4);
                        border-bottom: 1px solid rgba(139, 120, 104, 0.4);
                      `}
                    >
                      <svg
                        width="115.6"
                        height="16.5"
                        viewBox="8.4 69.0 636.6 90.9"
                        role="img"
                        aria-label="RE:THERE"
                        style={css`
                          flex: none;
                          display: block;
                          margin: 6px 0 8px;
                        `}
                      >
                        <path d={LOGO} fill="#241f1a" />
                      </svg>
                      FILM MAP
                    </span>
                  </span>
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      top: 16px;
                      left: 16px;
                      width: 20px;
                      height: 20px;
                      border-top: 1px solid rgba(139, 120, 104, 0.65);
                      border-left: 1px solid rgba(139, 120, 104, 0.65);
                      pointer-events: none;
                    `}
                  />
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      top: 16px;
                      right: 16px;
                      width: 20px;
                      height: 20px;
                      border-top: 1px solid rgba(139, 120, 104, 0.65);
                      border-right: 1px solid rgba(139, 120, 104, 0.65);
                      pointer-events: none;
                    `}
                  />
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      bottom: 16px;
                      left: 16px;
                      width: 20px;
                      height: 20px;
                      border-bottom: 1px solid rgba(139, 120, 104, 0.65);
                      border-left: 1px solid rgba(139, 120, 104, 0.65);
                      pointer-events: none;
                    `}
                  />
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      bottom: 16px;
                      right: 16px;
                      width: 20px;
                      height: 20px;
                      border-bottom: 1px solid rgba(139, 120, 104, 0.65);
                      border-right: 1px solid rgba(139, 120, 104, 0.65);
                      pointer-events: none;
                    `}
                  />
                  <span
                    aria-hidden="true"
                    lang="en"
                    style={css`
                      position: absolute;
                      right: 26px;
                      bottom: 26px;
                      display: flex;
                      flex-direction: column;
                      align-items: center;
                      gap: 2px;
                      font-size: 14px;
                    `}
                  >
                    N
                    <svg
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      style={css`
                        display: block;
                      `}
                    >
                      <path
                        d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                        fill="#2f2722"
                      />
                    </svg>
                  </span>
                </a>
                <svg
                  width="18"
                  height="18"
                  viewBox="-2 -2 28 28"
                  aria-hidden="true"
                  style={css`
                    position: absolute;
                    left: 91.2%;
                    top: 24.5%;
                    pointer-events: none;
                  `}
                >
                  <path
                    d="M12 0c.7 7.6 3.4 11 12 12-8.6 1-11.3 4.4-12 12-.7-7.6-3.4-11-12-12 8.600-1 11.300-4.400 12-12z"
                    fill="#8a4b32"
                    stroke="#f9f3eb"
                    strokeWidth="3"
                    paintOrder="stroke"
                  />
                </svg>
                <a
                  className="spot"
                  onClick={v.go?.p2}
                  href="#/place"
                  style={css`
                    position: absolute;
                    left: 65%;
                    top: 40px;
                    width: 164px;
                    box-sizing: border-box;
                    padding: 9px 9px 12px;
                    border-radius: 14px;
                    background: #f9f3eb;
                    box-shadow: 0 5px 16px rgba(47, 39, 34, 0.24);
                    color: #241f1a;
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                  `}
                >
                  <img
                    src={img.pier}
                    alt="영진해변 자리에 임시로 넣은 바다 부두 사진"
                    style={css`
                      display: block;
                      width: 100%;
                      height: 76px;
                      object-fit: cover;
                      border-radius: 10px;
                      margin-bottom: 6px;
                    `}
                  />
                  <b
                    style={css`
                      font-size: 16px;
                      line-height: 1.4;
                    `}
                  >
                    영진해변
                  </b>
                  <span
                    style={css`
                      font-size: 14px;
                      color: #51463d;
                    `}
                  >
                    강릉시 주문진읍
                  </span>
                </a>
              </div>
            </div>
            <aside
              style={css`
                position: relative;
                flex: 1 1 330px;
                min-width: 0;
                display: flex;
                flex-direction: column;
                gap: 20px;
              `}
            >
              <svg
                width="104"
                height="78"
                viewBox="0 0 104 78"
                aria-hidden="true"
                style={css`
                  position: absolute;
                  right: -72px;
                  top: -34px;
                  pointer-events: none;
                `}
              >
                <g fill="#cbb69f" fillOpacity=".42" stroke="#b9a28a" strokeOpacity=".45" strokeWidth=".8">
                  <path d="M6 36 104 2V22L12 55 8 50 11 46 5 42Z" />
                  <path d="M20 58 104 28V46L28 74 23 69 27 65 19 63Z" />
                </g>
                <path d="M20 38 104 9M36 62 104 38" stroke="#fffaf2" strokeOpacity=".5" strokeWidth="1" fill="none" />
              </svg>
              <h2
                style={css`
                  font-size: 24px;
                  font-weight: 600;
                  color: #241f1a;
                  margin: 0;
                  letter-spacing: 0.01em;
                `}
              >
                다녀온 사람들의 최근 기록
              </h2>
              <a
                onClick={v.go?.p2}
                href="#/place"
                style={css`
                  display: flex;
                  gap: 16px;
                  align-items: center;
                `}
              >
                <img
                  src={img.pier}
                  alt="영진해변 자리에 임시로 넣은 바다 부두 사진"
                  style={css`
                    display: block;
                    object-fit: cover;
                    width: 120px;
                    height: 92px;
                    border-radius: 14px;
                    flex: none;
                  `}
                />
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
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
                    영진해변
                  </span>
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 10px;
                    `}
                  >
                    <span
                      role="img"
                      aria-label="별점 5점"
                      style={css`
                        display: inline-flex;
                        gap: 2px;
                      `}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      12월 20일 방문
                    </span>
                  </div>
                  <span
                    style={css`
                      font-size: 16px;
                      font-weight: 400;
                      color: #4a3e35;
                      line-height: 1.5;
                    `}
                  >
                    방사제가 그대로예요. 해 뜰 때가 제일 좋아요.
                  </span>
                </div>
              </a>
              <a
                onClick={v.go?.p5}
                href="#/place"
                style={css`
                  display: flex;
                  gap: 16px;
                  align-items: center;
                `}
              >
                <img
                  src={img.forest}
                  alt="숲속 고사리 잎"
                  style={css`
                    display: block;
                    object-fit: cover;
                    width: 120px;
                    height: 92px;
                    border-radius: 14px;
                    flex: none;
                  `}
                />
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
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
                    월정사 전나무 숲길
                  </span>
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 10px;
                    `}
                  >
                    <span
                      role="img"
                      aria-label="별점 5점"
                      style={css`
                        display: inline-flex;
                        gap: 2px;
                      `}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      12월 13일 방문
                    </span>
                  </div>
                  <span
                    style={css`
                      font-size: 16px;
                      font-weight: 400;
                      color: #4a3e35;
                      line-height: 1.5;
                    `}
                  >
                    눈이 오면 장면이랑 똑같아요.
                  </span>
                </div>
              </a>
              <a
                onClick={v.go?.p3}
                href="#/place"
                style={css`
                  display: flex;
                  gap: 16px;
                  align-items: center;
                `}
              >
                <img
                  src={img.meadow}
                  alt="삼양라운드힐 자리에 임시로 넣은 초원 사진"
                  style={css`
                    display: block;
                    object-fit: cover;
                    width: 120px;
                    height: 92px;
                    border-radius: 14px;
                    flex: none;
                  `}
                />
                <div
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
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
                    삼양라운드힐
                  </span>
                  <div
                    style={css`
                      display: flex;
                      align-items: center;
                      gap: 10px;
                    `}
                  >
                    <span
                      role="img"
                      aria-label="별점 4점"
                      style={css`
                        display: inline-flex;
                        gap: 2px;
                      `}
                    >
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="#241f1a"
                        stroke="#241f1a"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#d8cabb"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        style={css`
                          flex: none;
                          display: block;
                        `}
                      >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                      </svg>
                    </span>
                    <span
                      style={css`
                        font-size: 15px;
                        font-weight: 400;
                        color: #51463d;
                      `}
                    >
                      11월 29일 방문
                    </span>
                  </div>
                  <span
                    style={css`
                      font-size: 16px;
                      font-weight: 400;
                      color: #4a3e35;
                      line-height: 1.5;
                    `}
                  >
                    바람이 세요. 겉옷 꼭 챙기세요.
                  </span>
                </div>
              </a>
            </aside>
          </div>
        </main>
        <footer
          style={css`
            position: relative;
            height: 176px;
            margin-top: 10px;
          `}
        >
          <div
            style={css`
              position: absolute;
              inset: 0;
              overflow: hidden;
            `}
          >
            <img
              className="plain"
              src={img.filmDusk}
              alt=""
              style={css`
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center top;
              `}
            />
          </div>
          <div
            style={css`
              position: relative;
              max-width: 1200px;
              height: 100%;
              margin: 0 auto;
              box-sizing: border-box;
              padding: 38px 32px 0;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 24px;
              color: #fbf6ef;
            `}
          >
            <a
              href="#top"
              aria-label="맨 위로"
              style={css`
                position: absolute;
                right: 32px;
                top: -20px;
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: #6f5d50;
                color: #fbf6ef;
                box-shadow: 0 0 0 4px rgba(250, 243, 236, 0.5);
                display: grid;
                place-items: center;
              `}
            >
              <Icon name="arrow-up-tall" size={20} stroke={1.5} />
            </a>
            <p
              lang="en"
              style={css`
                margin: 0;
                font-size: 20px;
                letter-spacing: 0.06em;
              `}
            >
              EVERY PLACE HOLDS A SCENE.
            </p>
            <a
              onClick={v.go?.map}
              href="#/map"
              style={css`
                min-height: 44px;
                display: inline-flex;
                align-items: center;
                gap: 12px;
                padding: 0 2px;
                color: #fbf6ef;
                font-size: 18px;
                text-shadow: 0 1px 6px rgba(36, 28, 23, 0.6);
              `}
            >
              지금, 떠나볼까요?
              <Icon name="arrow-right" size={19} stroke={1.5} />
            </a>
          </div>
        </footer>
      </div>
    );
  }
}
