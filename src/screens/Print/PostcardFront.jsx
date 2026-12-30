import * as img from '../../data/images.js';
import { JOURNAL_CARD, LOGO_PRINT } from '../../data/shapes.js';
import { css } from '../../lib/view.js';
import PostcardFrontLogic from './PostcardFront.logic.js';
import '../../styles/print.css';

export default class PostcardFront extends PostcardFrontLogic {
  render() {
    const v = this.renderVals();
    return (
      <div
        style={css`
          position: relative;
          width: 559px;
          height: 378px;
          box-sizing: border-box;
          overflow: hidden;
          background: #f6ede3;
          color: #3a2f28;
          font-family: 'Gowun Batang', Pretendard, serif;
        `}
      >
        <img
          src={img.filmSepia}
          alt=""
          style={css`
            position: absolute;
            left: 8px;
            bottom: 8px;
            width: 543px;
            height: 187px;
            display: block;
          `}
        />
        <i
          aria-hidden="true"
          style={css`
            position: absolute;
            inset: 8px;
            border: 1px solid #a08c7a;
          `}
        />
        <div
          style={css`
            position: absolute;
            left: 40px;
            top: 46px;
            color: #3a2f28;
          `}
        >
          <svg
            width="218"
            height="31.1"
            viewBox="8.4 69.0 636.6 90.9"
            aria-hidden="true"
            style={css`
              flex: none;
              display: block;
            `}
          >
            <path d={LOGO_PRINT} fill="#3a2f28" />
          </svg>
          <div
            lang="en"
            style={css`
              margin-top: 14px;
              width: 226px;
              font-size: 12px;
              letter-spacing: 0.17em;
              white-space: nowrap;
            `}
          >
            TRAVEL • FILM • MEMORY
          </div>
        </div>
        <svg
          width="256"
          height="102"
          viewBox="0 0 416 166"
          role="img"
          aria-label="Travel Journal"
          style={css`
            position: absolute;
            left: 33px;
            top: 126px;
            display: block;
          `}
        >
          <path d={JOURNAL_CARD} fill="#4a3e35" fillRule="evenodd" />
        </svg>
        <div
          style={css`
            position: absolute;
            left: 82px;
            top: 238px;
            width: 210px;
            font-size: 16.5px;
            line-height: 1.5;
            white-space: pre-line;
          `}
        >
          {v.pc?.a}
        </div>
        <div
          style={css`
            position: absolute;
            left: 40px;
            top: 299px;
            display: flex;
            align-items: center;
            gap: 9px;
          `}
        >
          <i
            style={css`
              width: 74px;
              height: 1px;
              background: #a08c7a;
            `}
          />
          <svg
            width="17"
            height="17"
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
        </div>
        <div
          style={css`
            position: absolute;
            left: 316px;
            top: 46px;
            width: 226px;
            height: 259px;
            box-sizing: border-box;
            padding: 11px 11px 13px;
            background: #fbf5ec;
            box-shadow: 0 2px 8px rgba(60, 42, 28, 0.28);
            transform: rotate(7.9deg);
          `}
        >
          <img
            src={v.pc?.img}
            alt={v.pc?.alt}
            style={css`
              display: block;
              width: 100%;
              height: 100%;
              object-fit: cover;
            `}
          />
        </div>
        <svg
          width="94"
          height="40"
          viewBox="0 0 96 40"
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 409px;
            top: 27px;
            transform: rotate(23deg);
          `}
        >
          <path d="M3 17 91 1l1.500 6-1 4 2 5-1 5L6 38l-2-6 1.500-4-2.500-5z" fill="#d2c3b3" fillOpacity=".92" />
        </svg>
      </div>
    );
  }
}
