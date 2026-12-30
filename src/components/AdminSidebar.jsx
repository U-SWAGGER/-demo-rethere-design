import { css } from '../lib/view.js';
import Icon from './Icon.jsx';

// 주소, 이름, 아이콘, 남은 일의 수를 읽을 자리
const MENU = [
  ['admin', '대시보드', 'chart-column'],
  ['checks', '달라진 곳', 'refresh-cw', 'a'],
  ['requests', '찾기 요청', 'search', 'b'],
  ['reports', '리뷰 신고', 'flag', 'c'],
  ['fixes', '고치기 요청', 'pencil-line', 'd'],
  ['places', '장소 자료', 'map-pin'],
  ['changes', '변경 이력', 'rotate-ccw-clock'],
  ['users', '회원', 'users'],
  ['community', '커뮤니티', 'messages-square', 'e'],
  ['news', '소식 보내기', 'megaphone'],
];

export default function AdminSidebar({ counts, active }) {
  return (
    <aside
      style={css`
        flex: 1 1 210px;
        max-width: 250px;
        box-sizing: border-box;
        padding: 28px 16px;
        border-right: 1px solid #e6e8eb;
        display: flex;
        flex-direction: column;
        gap: 4px;
      `}
    >
      {MENU.map(([to, text, icon, key]) => (
        <a
          key={to}
          href={to === 'admin' ? '#/admin' : `#/admin/${to}`}
          aria-current={to === active ? 'page' : undefined}
          style={css`
            min-height: 46px;
            padding: 0 14px;
            border-radius: 10px;
            background: ${to === active ? '#f5f6f7' : 'transparent'};
            display: flex;
            align-items: center;
            gap: 12px;
            font-size: 16px;
            font-weight: ${to === active ? 700 : 500};
          `}
        >
          <Icon name={icon} size={20} />
          <span
            style={css`
              flex: 1;
            `}
          >
            {text}
          </span>
          {key ? (
            <span
              style={css`
                font-size: 14px;
                font-weight: 600;
                color: #b03a1c;
              `}
            >
              {counts[key].b}
            </span>
          ) : null}
        </a>
      ))}
    </aside>
  );
}
