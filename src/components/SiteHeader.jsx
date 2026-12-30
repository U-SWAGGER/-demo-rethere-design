import { css } from '../lib/view.js';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';

const MENU = [
  ['works', '작품'],
  ['map', '지도'],
  ['community', '커뮤니티'],
  ['saved', '저장'],
  ['trips', '내 여행'],
  ['records', '내 기록'],
];

const LINE = css`
  flex: 1;
  min-width: 0;
  height: 1px;
  margin-bottom: 4px;
  background: #d3c4b4;
  align-self: flex-end;
`;
const ROUND = css`
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
`;

// 웹 화면의 머리말. chip은 필름 그림 위에서 오른쪽 단추가 묻히지 않게 바탕을 깐다
export default function SiteHeader({ nav, active, chip }) {
  return (
    <header
      style={css`
        position: relative;
        z-index: 5;
      `}
    >
      <div
        style={css`
          max-width: 1200px;
          margin: 0 auto;
          box-sizing: border-box;
          padding: 12px 32px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 4px 24px;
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
          `}
        >
          <Logo />
        </a>
        <i aria-hidden="true" style={LINE} />
        <nav
          aria-label="주 메뉴"
          style={css`
            display: flex;
            flex-wrap: wrap;
            gap: 0 26px;
          `}
        >
          {MENU.map(([to, text]) => (
            <a
              key={to}
              href={`#/${to}`}
              style={css`
                min-height: 40px;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                font-size: 17px;
                font-weight: ${to === active ? 700 : 500};
                color: #241f1a;
                box-shadow: ${to === active ? 'inset 0 -2px 0 #241f1a' : 'none'};
              `}
            >
              {text}
            </a>
          ))}
        </nav>
        <i aria-hidden="true" style={LINE} />
        <div
          style={css`
            display: flex;
            align-items: center;
            gap: 6px;
            ${chip ? 'padding: 0 16px 0 6px; margin-right: -16px; border-radius: 999px; background: rgba(240,230,220,.9)' : ''}
          `}
        >
          <a href="#/search" aria-label="작품이나 장소 찾기" style={ROUND}>
            <Icon name="search" size={20} />
          </a>
          {nav.on ? (
            <>
              <a href="#/noti" onClick={nav.bell} aria-label={nav.bl} style={{ ...ROUND, position: 'relative' }}>
                <Icon name="bell" size={20} />
                {nav.dot ? (
                  <i
                    style={css`
                      position: absolute;
                      right: 13px;
                      top: 12px;
                      width: 8px;
                      height: 8px;
                      border-radius: 50%;
                      background: #b5452e;
                    `}
                  />
                ) : null}
              </a>
              <a href="#/me" aria-label={`${nav.me}, 내 정보`} title={nav.me} style={ROUND}>
                <span
                  aria-hidden="true"
                  style={css`
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    background: #4a3e35;
                    color: #f6eee5;
                    display: grid;
                    place-items: center;
                    font-size: 16px;
                  `}
                >
                  {nav.ini}
                </span>
              </a>
            </>
          ) : (
            <a
              href="#/login"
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
              로그인
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
