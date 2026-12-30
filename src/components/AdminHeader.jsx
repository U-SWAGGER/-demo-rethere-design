import { css } from '../lib/view.js';
import Icon from './Icon.jsx';

export default function AdminHeader({ me }) {
  return (
    <header
      style={css`
        background: #fff;
        border-bottom: 1px solid #e6e8eb;
      `}
    >
      <div
        style={css`
          box-sizing: border-box;
          padding: 12px 32px 12px 30px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 4px 12px;
        `}
      >
        <a
          href="#/admin"
          aria-label="Re:There 운영 대시보드"
          style={css`
            min-height: 44px;
            display: inline-flex;
            align-items: center;
            gap: 10px;
          `}
        >
          <span
            style={css`
              font-size: 22px;
              font-weight: 800;
              letter-spacing: -0.03em;
            `}
          >
            Re:There
          </span>
          <span
            style={css`
              padding: 4px 9px;
              border-radius: 6px;
              background: #17191c;
              color: #fff;
              font-size: 13px;
              font-weight: 600;
            `}
          >
            운영
          </span>
        </a>
        <div
          style={css`
            flex: 1;
          `}
        />
        <a
          href="#/"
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
          사이트 보기
          <Icon name="external-link" size={16} />
        </a>
        <span
          style={css`
            margin-left: 12px;
            font-size: 15px;
            color: #5f6670;
          `}
        >
          관리자{' '}
          <b
            style={css`
              font-weight: 600;
              color: #17191c;
            `}
          >
            {me}
          </b>
        </span>
      </div>
    </header>
  );
}
