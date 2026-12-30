import { css } from '../lib/view.js';
import Icon from './Icon.jsx';

const KEY = 'rt-tabbar';
const TABS = [
  ['#/', '홈', 'house', 'house-solid'],
  ['#/map', '지도', 'map'],
  ['#/trips', '내 여행', 'route'],
  ['#/community', '커뮤니티', 'messages-square'],
  ['#/me', '내 정보', 'user'],
];

// 어느 탭에서 왔는지 적어 두었다가, 다음 화면에서 거기부터 미끄러져 오게 한다
const mark = (e) => {
  const a = e.target.closest('a[data-tab]');
  if (!a) return;
  const from = +e.currentTarget.dataset.on;
  const to = +a.dataset.tab;
  if (from !== to) sessionStorage.setItem(KEY, JSON.stringify({ from, to, at: Date.now() }));
};

const slide = (el) => {
  if (!el) return;
  const to = +el.dataset.i;
  const last = JSON.parse(sessionStorage.getItem(KEY) || 'null');
  if (!last || last.to !== to || Date.now() - last.at >= 4000) return;
  sessionStorage.removeItem(KEY);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const x = (n, s) => `translateX(${n * 100}%) scale(${s})`;
  const d = to - last.from;
  el.animate(
    [
      { transform: x(last.from, '1, 1'), easing: 'cubic-bezier(.45,0,.3,1)' },
      { transform: x(last.from + d * 0.62, '1.16, .9'), offset: 0.42, easing: 'cubic-bezier(.2,.7,.3,1)' },
      { transform: x(to + Math.sign(d) * 0.05, '1.02, 1'), offset: 0.78, easing: 'ease-out' },
      { transform: x(to, '1, 1') },
    ],
    { duration: 460, fill: 'backwards' },
  );
};

// 앱 화면 아래의 탭
export default function TabBar({ on }) {
  return (
    <nav
      aria-label="하단 메뉴"
      data-on={on}
      onPointerDown={mark}
      onClick={mark}
      style={css`
        position: sticky;
        bottom: 20px;
        z-index: 20;
        flex: none;
        margin: -82px 16px 20px;
        height: 62px;
        box-sizing: border-box;
        padding: 5px;
        border: 1px solid rgba(255, 255, 255, 0.85);
        border-radius: 31px;
        background: rgba(245, 237, 228, 0.76);
        -webkit-backdrop-filter: blur(18px) saturate(1.4);
        backdrop-filter: blur(18px) saturate(1.4);
        box-shadow:
          0 8px 24px rgba(47, 39, 34, 0.2),
          0 1px 3px rgba(47, 39, 34, 0.14);
      `}
    >
      <div
        style={css`
          position: relative;
          display: flex;
          height: 100%;
        `}
      >
        <i
          ref={slide}
          data-i={on}
          aria-hidden="true"
          style={css`
            position: absolute;
            left: 0;
            top: 0;
            width: 20%;
            height: 100%;
            border-radius: 25px;
            background: rgba(36, 31, 26, 0.14);
            transform: translateX(${on * 100}%);
          `}
        />
        {TABS.map(([to, text, icon, solid], i) => (
          <a
            key={to}
            href={to}
            data-tab={i}
            aria-label={text}
            aria-current={i === on ? 'page' : undefined}
            style={css`
              position: relative;
              flex: 1;
              min-width: 0;
              display: grid;
              ${i === on ? 'place-content: center; justify-items: center; row-gap: 2px' : 'place-items: center'};
              border-radius: 25px;
              color: #241f1a;
            `}
          >
            {i === on ? (
              <>
                <Icon name={solid || icon} size={23} stroke={2.3} />
                <span
                  style={css`
                    font-size: 12px;
                    font-weight: 700;
                    line-height: 15px;
                    letter-spacing: -0.02em;
                    white-space: nowrap;
                  `}
                >
                  {text}
                </span>
              </>
            ) : (
              <Icon name={icon} size={26} />
            )}
          </a>
        ))}
      </div>
    </nav>
  );
}
