import { LOGO_PRINT } from '../../data/shapes.js';
import { css } from '../../lib/view.js';
import PostcardBackLogic from './PostcardBack.logic.js';
import '../../styles/print.css';

export default class PostcardBack extends PostcardBackLogic {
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
            top: 38px;
            width: 201px;
            display: flex;
            align-items: flex-end;
            gap: 8px;
            height: 23px;
            font-size: 14px;
          `}
        >
          <span
            lang="en"
            style={css`
              font-size: 19px;
              line-height: 1.2;
            `}
          >
            To.
          </span>
          <span
            style={css`
              flex: 1;
              min-width: 0;
              min-height: 27px;
              border-bottom: 1px solid #8b7868;
              font-family: 'Nanum Pen Script', 'Gowun Batang', cursive;
              font-size: 23px;
              line-height: 1.15;
              white-space: nowrap;
              overflow: hidden;
            `}
          >
            {v.pc?.to}
          </span>
        </div>
        <div
          style={css`
            position: absolute;
            left: 40px;
            bottom: 34px;
          `}
        >
          <svg
            width="88"
            height="12.6"
            viewBox="8.4 69.0 636.6 90.9"
            aria-hidden="true"
            style={css`
              flex: none;
              display: block;
            `}
          >
            <path d={LOGO_PRINT} fill="#3a2f28" />
          </svg>
        </div>
        <i
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 297px;
            top: 27px;
            bottom: 27px;
            width: 1px;
            background: #6b5a4c;
          `}
        />
        <i
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 340px;
            right: 40px;
            top: 178px;
            height: 1px;
            background: #8b7868;
          `}
        />
        <i
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 340px;
            right: 40px;
            top: 209px;
            height: 1px;
            background: #8b7868;
          `}
        />
        <i
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 340px;
            right: 40px;
            top: 240px;
            height: 1px;
            background: #8b7868;
          `}
        />
        <i
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 340px;
            right: 40px;
            top: 271px;
            height: 1px;
            background: #8b7868;
          `}
        />
      </div>
    );
  }
}
