import Icon from '../../components/Icon.jsx';
import * as img from '../../data/images.js';
import { LOGO_PRINT } from '../../data/shapes.js';
import { css } from '../../lib/view.js';
import '../../styles/print.css';

export default function DesignSystem() {
  return (
    <div
      className="paper"
      style={css`
        min-height: 100vh;
        box-sizing: border-box;
        background-color: #faf3ec;
        color: #241f1a;
        font-family: 'Gowun Batang', Pretendard, serif;
        letter-spacing: 0.005em;
        padding: 72px 72px 40px;
      `}
    >
      <header
        style={css`
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 40px;
          padding-bottom: 44px;
        `}
      >
        <div
          style={css`
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h1
            style={css`
              margin: 0;
              font-size: 46px;
              font-weight: 400;
              line-height: 1.25;
            `}
          >
            디자인 시스템
          </h1>
          <p
            style={css`
              margin: 0;
              font-size: 17px;
              line-height: 1.7;
              color: #4a3e35;
            `}
          >
            Re:There 화면에서 실제로 쓰는 색, 글자, 부품을 모았어요.
          </p>
        </div>
      </header>
      <section
        style={css`
          display: flex;
          gap: 48px;
          padding: 46px 0 50px;
          border-top: 1px solid #d3c4b4;
        `}
      >
        <div
          style={css`
            width: 216px;
            flex: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              font-size: 26px;
              font-weight: 400;
              line-height: 1.35;
            `}
          >
            도장
          </h2>
          <p
            style={css`
              margin: 0;
              font-size: 15px;
              line-height: 1.7;
              color: #65594f;
              text-wrap: pretty;
            `}
          >
            공식 자료로 촬영지가 맞는지 확인한 결과예요. 지금 갈 수 있는지를 알려 주는 방문 상태와는 다른 정보라 둘을
            함께 보여 줘요.
          </p>
        </div>
        <div
          style={css`
            flex: 1;
            min-width: 0;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 32px 28px;
              align-items: flex-end;
            `}
          >
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  width: 250px;
                  height: 230px;
                  border-radius: 6px;
                  background: #2f2722;
                  display: grid;
                  place-items: center;
                `}
              >
                <svg
                  className="stamp"
                  width="168"
                  height="168"
                  viewBox="0 0 100 100"
                  role="img"
                  aria-label="공식 확인"
                  style={css`
                    display: block;
                    transform: rotate(-17deg);
                    opacity: 0.92;
                  `}
                >
                  <g fill="none" stroke="#f3e9de">
                    <circle cx="50" cy="50" r="46" strokeWidth="2.200" strokeDasharray="36 1.500 52 1 24 2" />
                    <circle cx="50" cy="50" r="41.500" strokeWidth="1" />
                    <circle cx="50" cy="50" r="28" strokeWidth="1" strokeDasharray="20 1.500 30 1" />
                  </g>
                  <defs>
                    <path id="dsa" d="M50 50m-32.500 0a32.500 32.500 0 1 1 65 0a32.500 32.500 0 1 1 -65 0" />
                  </defs>
                  <text fill="#f3e9de" fontSize="9" letterSpacing="1.700" fontFamily="'Gowun Batang', serif">
                    <textPath href="#dsa" startOffset="8%">
                      RE:THERE
                    </textPath>
                  </text>
                  <text fill="#f3e9de" fontSize="9" letterSpacing="1.700" fontFamily="'Gowun Batang', serif">
                    <textPath href="#dsa" startOffset="57%">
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
                    fontFamily="'Gowun Batang', serif"
                  >
                    공식 확인
                  </text>
                </svg>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  공식 확인
                </b>
                지자체 발표 같은 공식 자료로 확인한 곳
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  width: 250px;
                  height: 230px;
                  border-radius: 6px;
                  background: #2f2722;
                  display: grid;
                  place-items: center;
                `}
              >
                <svg
                  className="stamp"
                  width="168"
                  height="168"
                  viewBox="0 0 100 100"
                  role="img"
                  aria-label="공식 확인 중"
                  style={css`
                    display: block;
                    transform: rotate(-17deg);
                    opacity: 0.92;
                  `}
                >
                  <g fill="none" stroke="#f3e9de">
                    <circle cx="50" cy="50" r="46" strokeWidth="2.200" strokeDasharray="36 1.500 52 1 24 2" />
                    <circle cx="50" cy="50" r="41.500" strokeWidth="1" />
                    <circle cx="50" cy="50" r="28" strokeWidth="1" strokeDasharray="20 1.500 30 1" />
                  </g>
                  <defs>
                    <path id="dsb" d="M50 50m-32.500 0a32.500 32.500 0 1 1 65 0a32.500 32.500 0 1 1 -65 0" />
                  </defs>
                  <text fill="#f3e9de" fontSize="9" letterSpacing="1.700" fontFamily="'Gowun Batang', serif">
                    <textPath href="#dsb" startOffset="8%">
                      RE:THERE
                    </textPath>
                  </text>
                  <text fill="#f3e9de" fontSize="9" letterSpacing="1.700" fontFamily="'Gowun Batang', serif">
                    <textPath href="#dsb" startOffset="57%">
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
                    fontFamily="'Gowun Batang', serif"
                  >
                    공식 확인 중
                  </text>
                </svg>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  공식 확인 중
                </b>
                아직 공식 자료를 찾고 있는 곳
              </span>
            </div>
          </div>
          <div
            style={css`
              height: 34px;
            `}
          />
          <h3
            style={css`
              margin: 0 0 18px;
              font-size: 17px;
              font-weight: 700;
            `}
          >
            사진 위에서
          </h3>
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 32px 28px;
              align-items: flex-end;
            `}
          >
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  position: relative;
                  width: 250px;
                  height: 230px;
                  border-radius: 6px;
                  overflow: hidden;
                  background: #2f2722;
                `}
              >
                <img
                  src={img.greenField}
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
                      rgba(36, 28, 23, 0.34),
                      rgba(36, 28, 23, 0) 34%,
                      rgba(36, 28, 23, 0) 42%,
                      rgba(36, 28, 23, 0.82)
                    );
                  `}
                />
                <span
                  style={css`
                    position: absolute;
                    left: 14px;
                    top: 14px;
                    padding: 4px 13px;
                    border-radius: 999px;
                    background: #faf3ec;
                    font-size: 12px;
                    letter-spacing: 0.06em;
                    line-height: 1.6;
                  `}
                >
                  SCENE 001
                </span>
                <span
                  style={css`
                    position: absolute;
                    right: 14px;
                    top: 14px;
                    color: #fbf6ef;
                  `}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={css`
                      flex: none;
                      display: block;
                    `}
                  >
                    <path d="M12 20.500S3 15 3 8.700A4.700 4.700 0 0 1 12 6.800a4.700 4.700 0 0 1 9 1.900C21 15 12 20.500 12 20.500z" />
                  </svg>
                </span>
                <span
                  style={css`
                    position: absolute;
                    left: 18px;
                    right: 92px;
                    bottom: 15px;
                    color: #fbf6ef;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                  `}
                >
                  <b
                    style={css`
                      font-size: 18px;
                      line-height: 1.4;
                    `}
                  >
                    넓은들 학원농장
                  </b>
                  <span
                    style={css`
                      font-size: 14px;
                      display: flex;
                      align-items: center;
                      gap: 5px;
                    `}
                  >
                    <Icon name="map-pin-solid" size={15} stroke={1.6} />
                    고창군 공음면
                  </span>
                </span>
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
                    <path id="dsc" d="M50 50m-32.500 0a32.500 32.500 0 1 1 65 0a32.500 32.500 0 1 1 -65 0" />
                  </defs>
                  <text fill="#f3e9de" fontSize="9" letterSpacing="1.700" fontFamily="'Gowun Batang', serif">
                    <textPath href="#dsc" startOffset="8%">
                      RE:THERE
                    </textPath>
                  </text>
                  <text fill="#f3e9de" fontSize="9" letterSpacing="1.700" fontFamily="'Gowun Batang', serif">
                    <textPath href="#dsc" startOffset="57%">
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
                    fontFamily="'Gowun Batang', serif"
                  >
                    공식 확인
                  </text>
                </svg>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  오른쪽 아래, 80px
                </b>
                가장자리에서 9px, 왼쪽으로 17도 기울임
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  position: relative;
                  width: 250px;
                  height: 230px;
                  border-radius: 6px;
                  overflow: hidden;
                  background: #2f2722;
                `}
              >
                <img
                  src={img.lake}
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
                      rgba(36, 28, 23, 0.34),
                      rgba(36, 28, 23, 0) 34%,
                      rgba(36, 28, 23, 0) 42%,
                      rgba(36, 28, 23, 0.82)
                    );
                  `}
                />
                <span
                  style={css`
                    position: absolute;
                    left: 14px;
                    top: 14px;
                    padding: 4px 13px;
                    border-radius: 999px;
                    background: #faf3ec;
                    font-size: 12px;
                    letter-spacing: 0.06em;
                    line-height: 1.6;
                  `}
                >
                  SCENE 002
                </span>
                <span
                  style={css`
                    position: absolute;
                    right: 14px;
                    top: 14px;
                    color: #fbf6ef;
                  `}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={css`
                      flex: none;
                      display: block;
                    `}
                  >
                    <path d="M12 20.500S3 15 3 8.700A4.700 4.700 0 0 1 12 6.800a4.700 4.700 0 0 1 9 1.900C21 15 12 20.500 12 20.500z" />
                  </svg>
                </span>
                <span
                  style={css`
                    position: absolute;
                    left: 18px;
                    right: 92px;
                    bottom: 15px;
                    color: #fbf6ef;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                  `}
                >
                  <b
                    style={css`
                      font-size: 18px;
                      line-height: 1.4;
                    `}
                  >
                    장소 이름
                  </b>
                  <span
                    style={css`
                      font-size: 14px;
                      display: flex;
                      align-items: center;
                      gap: 5px;
                    `}
                  >
                    <Icon name="map-pin-solid" size={15} stroke={1.6} />
                    시군구 읍면동
                  </span>
                </span>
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
                    <path id="dsd" d="M50 50m-32.500 0a32.500 32.500 0 1 1 65 0a32.500 32.500 0 1 1 -65 0" />
                  </defs>
                  <text fill="#f3e9de" fontSize="9" letterSpacing="1.700" fontFamily="'Gowun Batang', serif">
                    <textPath href="#dsd" startOffset="8%">
                      RE:THERE
                    </textPath>
                  </text>
                  <text fill="#f3e9de" fontSize="9" letterSpacing="1.700" fontFamily="'Gowun Batang', serif">
                    <textPath href="#dsd" startOffset="57%">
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
                    fontFamily="'Gowun Batang', serif"
                  >
                    공식 확인 중
                  </text>
                </svg>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  글과 겹치지 않게
                </b>
                글 영역 오른쪽을 92px 비움
              </span>
            </div>
            <ul
              style={css`
                margin: 0;
                padding: 0 0 6px 18px;
                width: 380px;
                font-family: Pretendard, 'Gowun Batang', sans-serif;
                font-size: 14.5px;
                line-height: 1.85;
                color: #3a2f28;
              `}
            >
              <li>사진이나 짙은 배경 위에만 찍어요. 밝은 종이 위에서는 보이지 않아요.</li>
              <li>80px보다 작게 쓰지 않아요. 글자를 읽을 수 없어요.</li>
              <li>한 카드에 하나만 찍어요.</li>
              <li>마우스를 올리면 9도로 돌아오며 1.08배 커져요.</li>
            </ul>
          </div>
        </div>
      </section>
      <section
        style={css`
          display: flex;
          gap: 48px;
          padding: 46px 0 50px;
          border-top: 1px solid #d3c4b4;
        `}
      >
        <div
          style={css`
            width: 216px;
            flex: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              font-size: 26px;
              font-weight: 400;
              line-height: 1.35;
            `}
          >
            로고
          </h2>
          <p
            style={css`
              margin: 0;
              font-size: 15px;
              line-height: 1.7;
              color: #65594f;
              text-wrap: pretty;
            `}
          >
            글자만 써요. 별이나 선 같은 장식을 붙이지 않아요.
          </p>
        </div>
        <div
          style={css`
            flex: 1;
            min-width: 0;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 32px 36px;
              align-items: flex-end;
            `}
          >
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  padding: 34px 44px;
                  border-radius: 6px;
                  box-shadow: inset 0 0 0 1px #d3c4b4;
                `}
              >
                <svg
                  width="396"
                  height="56.5"
                  viewBox="8.4 69.0 636.6 90.9"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d={LOGO_PRINT} fill="#241f1a" />
                </svg>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  첫 화면
                </b>
                폭 396px
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  padding: 34px 44px;
                  border-radius: 6px;
                  box-shadow: inset 0 0 0 1px #d3c4b4;
                `}
              >
                <svg
                  width="135"
                  height="19.3"
                  viewBox="8.4 69.0 636.6 90.9"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d={LOGO_PRINT} fill="#241f1a" />
                </svg>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  상단
                </b>
                폭 135px (앱 141px)
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  padding: 34px 44px;
                  border-radius: 6px;
                  background: #2f2722;
                `}
              >
                <svg
                  width="135"
                  height="19.3"
                  viewBox="8.4 69.0 636.6 90.9"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d={LOGO_PRINT} fill="#f3e9de" />
                </svg>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  짙은 배경
                </b>
                글자색 #F3E9DE
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        style={css`
          display: flex;
          gap: 48px;
          padding: 46px 0 50px;
          border-top: 1px solid #d3c4b4;
        `}
      >
        <div
          style={css`
            width: 216px;
            flex: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              font-size: 26px;
              font-weight: 400;
              line-height: 1.35;
            `}
          >
            색
          </h2>
          <p
            style={css`
              margin: 0;
              font-size: 15px;
              line-height: 1.7;
              color: #65594f;
              text-wrap: pretty;
            `}
          >
            종이와 잉크 두 계열이 바탕이에요. 강조색은 뜻이 있을 때만 써요.
          </p>
        </div>
        <div
          style={css`
            flex: 1;
            min-width: 0;
          `}
        >
          <h3
            style={css`
              margin: 0 0 18px;
              font-size: 17px;
              font-weight: 700;
            `}
          >
            종이
          </h3>
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 26px 20px;
            `}
          >
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #faf3ec;
                  box-shadow: inset 0 0 0 1px rgba(139, 120, 104, 0.35);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  종이 바탕
                </b>
                <span>#FAF3EC</span>
                <span>모든 화면의 배경</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #f7eee5;
                  box-shadow: inset 0 0 0 1px rgba(139, 120, 104, 0.35);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  카드
                </b>
                <span>#F7EEE5</span>
                <span>목록 카드, 상자</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #f9f3eb;
                  box-shadow: inset 0 0 0 1px rgba(139, 120, 104, 0.35);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  밝은 종이
                </b>
                <span>#F9F3EB</span>
                <span>지도 위 버튼, 표시</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #e4d5c6;
                  box-shadow: inset 0 0 0 1px rgba(139, 120, 104, 0.35);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  짙은 종이
                </b>
                <span>#E4D5C6</span>
                <span>요청 상자</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #d3c4b4;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  선
                </b>
                <span>#D3C4B4</span>
                <span>구분선</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #bfae9d;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  테두리
                </b>
                <span>#BFAE9D</span>
                <span>테두리 버튼</span>
              </span>
            </div>
          </div>
          <div
            style={css`
              height: 32px;
            `}
          />
          <h3
            style={css`
              margin: 0 0 18px;
              font-size: 17px;
              font-weight: 700;
            `}
          >
            잉크
          </h3>
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 26px 20px;
            `}
          >
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #241f1a;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  먹
                </b>
                <span>#241F1A</span>
                <span>제목, 본문, 주요 버튼</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #4a3e35;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  짙은 갈색
                </b>
                <span>#4A3E35</span>
                <span>보조 제목, 지도 핀</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #65594f;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  갈색
                </b>
                <span>#65594F</span>
                <span>설명 글</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #2f2722;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  필름
                </b>
                <span>#2F2722</span>
                <span>도장 띠, 짙은 배경</span>
              </span>
            </div>
          </div>
          <div
            style={css`
              height: 32px;
            `}
          />
          <h3
            style={css`
              margin: 0 0 18px;
              font-size: 17px;
              font-weight: 700;
            `}
          >
            뜻이 있는 색
          </h3>
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 26px 20px;
            `}
          >
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #3d6146;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  초록
                </b>
                <span>#3D6146</span>
                <span>방문 가능, 확인된 곳</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #6b4f1d;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  겨자
                </b>
                <span>#6B4F1D</span>
                <span>확인 중</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #9a3b24;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  벽돌
                </b>
                <span>#9A3B24</span>
                <span>방문 불가, 오류</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #b5452e;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  알림 빨강
                </b>
                <span>#B5452E</span>
                <span>새 소식 점</span>
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #8a4b32;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  적갈색
                </b>
                <span>#8A4B32</span>
                <span>고른 핀, 링크에 올렸을 때</span>
              </span>
            </div>
          </div>
          <div
            style={css`
              height: 32px;
            `}
          />
          <h3
            style={css`
              margin: 0 0 18px;
              font-size: 17px;
              font-weight: 700;
            `}
          >
            지도
          </h3>
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 26px 20px;
            `}
          >
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #f3e9de;
                  box-shadow: inset 0 0 0 1px rgba(139, 120, 104, 0.35);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  땅
                </b>
                <span>#F3E9DE</span>
                <span />
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #dddccf;
                  box-shadow: inset 0 0 0 1px rgba(139, 120, 104, 0.35);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  녹지
                </b>
                <span>#DDDCCF</span>
                <span />
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #cfd6d2;
                  box-shadow: inset 0 0 0 1px rgba(139, 120, 104, 0.35);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  바다
                </b>
                <span>#CFD6D2</span>
                <span />
              </span>
            </div>
            <div
              style={css`
                width: 154px;
                display: flex;
                flex-direction: column;
                gap: 10px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border-radius: 6px;
                  background: #dfc79d;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  길
                </b>
                <span>#DFC79D</span>
                <span />
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        style={css`
          display: flex;
          gap: 48px;
          padding: 46px 0 50px;
          border-top: 1px solid #d3c4b4;
        `}
      >
        <div
          style={css`
            width: 216px;
            flex: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              font-size: 26px;
              font-weight: 400;
              line-height: 1.35;
            `}
          >
            글자
          </h2>
          <p
            style={css`
              margin: 0;
              font-size: 15px;
              line-height: 1.7;
              color: #65594f;
              text-wrap: pretty;
            `}
          >
            제목과 문장은 명조, 빠르게 훑는 장소 정보는 고딕으로 나눠 써요.
          </p>
        </div>
        <div
          style={css`
            flex: 1;
            min-width: 0;
          `}
        >
          <div
            style={css`
              display: flex;
              align-items: baseline;
              gap: 32px;
              padding: 18px 0;
              border-bottom: 1px solid #d3c4b4;
            `}
          >
            <span
              style={css`
                flex: 1;
                min-width: 0;
              `}
            >
              <span
                style={css`
                  font-size: 46px;
                  line-height: 1.25;
                `}
              >
                도깨비
              </span>
            </span>
            <span
              style={css`
                width: 290px;
                flex: none;
              `}
            >
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  큰 제목
                </b>
                Gowun Batang 400, 46px (앱 32px)
              </span>
            </span>
          </div>
          <div
            style={css`
              display: flex;
              align-items: baseline;
              gap: 32px;
              padding: 18px 0;
              border-bottom: 1px solid #d3c4b4;
            `}
          >
            <span
              style={css`
                flex: 1;
                min-width: 0;
              `}
            >
              <span
                style={css`
                  font-size: 24px;
                `}
              >
                이곳에서 찍은 작품
              </span>
            </span>
            <span
              style={css`
                width: 290px;
                flex: none;
              `}
            >
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  구역 제목
                </b>
                Gowun Batang 400, 21~24px (앱 18~19px)
              </span>
            </span>
          </div>
          <div
            style={css`
              display: flex;
              align-items: baseline;
              gap: 32px;
              padding: 18px 0;
              border-bottom: 1px solid #d3c4b4;
            `}
          >
            <span
              style={css`
                flex: 1;
                min-width: 0;
              `}
            >
              <span
                style={css`
                  font-size: 16px;
                  line-height: 1.7;
                `}
              >
                장면을 실제로 촬영한 곳이에요.
              </span>
            </span>
            <span
              style={css`
                width: 290px;
                flex: none;
              `}
            >
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  본문
                </b>
                Gowun Batang 400, 16px, 줄 간격 1.7
              </span>
            </span>
          </div>
          <div
            style={css`
              display: flex;
              align-items: baseline;
              gap: 32px;
              padding: 18px 0;
              border-bottom: 1px solid #d3c4b4;
            `}
          >
            <span
              style={css`
                flex: 1;
                min-width: 0;
              `}
            >
              <span
                style={css`
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  display: flex;
                  flex-direction: column;
                  gap: 4px;
                `}
              >
                <b
                  style={css`
                    font-size: 17.5px;
                    font-weight: 600;
                  `}
                >
                  넓은들 학원농장
                </b>
                <span
                  style={css`
                    font-size: 14.5px;
                    color: #4a3e35;
                  `}
                >
                  김신과 은탁이 첫 입맞춤을 하는 메밀밭
                </span>
                <span
                  style={css`
                    font-size: 14px;
                    color: #65594f;
                  `}
                >
                  고창군 공음면
                </span>
              </span>
            </span>
            <span
              style={css`
                width: 290px;
                flex: none;
              `}
            >
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  장소 정보
                </b>
                Pretendard 600 17.5px, 400 14~14.5px
              </span>
            </span>
          </div>
          <div
            style={css`
              display: flex;
              align-items: baseline;
              gap: 32px;
              padding: 18px 0;
              border-bottom: 1px solid #d3c4b4;
            `}
          >
            <span
              style={css`
                flex: 1;
                min-width: 0;
              `}
            >
              <span
                style={css`
                  font-family: 'Year Bold', Pretendard, sans-serif;
                  font-size: 84px;
                  font-weight: 700;
                  line-height: 1;
                  letter-spacing: 0.02em;
                  color: transparent;
                  -webkit-text-stroke: 1px #4a3e35;
                `}
              >
                2016
              </span>
            </span>
            <span
              style={css`
                width: 290px;
                flex: none;
              `}
            >
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  연도
                </b>
                Pretendard Bold 84px (앱 68px), 테두리 1px
              </span>
            </span>
          </div>
          <div
            style={css`
              display: flex;
              align-items: baseline;
              gap: 32px;
              padding: 18px 0;
              border-bottom: 1px solid #d3c4b4;
            `}
          >
            <span
              style={css`
                flex: 1;
                min-width: 0;
              `}
            >
              <span
                lang="en"
                style={css`
                  font-family: 'DM Serif Display', serif;
                  font-size: 24px;
                `}
              >
                Travel Journal
              </span>
            </span>
            <span
              style={css`
                width: 290px;
                flex: none;
              `}
            >
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  영문 장식
                </b>
                DM Serif Display 22~24px
              </span>
            </span>
          </div>
        </div>
      </section>
      <section
        style={css`
          display: flex;
          gap: 48px;
          padding: 46px 0 50px;
          border-top: 1px solid #d3c4b4;
        `}
      >
        <div
          style={css`
            width: 216px;
            flex: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              font-size: 26px;
              font-weight: 400;
              line-height: 1.35;
            `}
          >
            버튼과 선택
          </h2>
          <p
            style={css`
              margin: 0;
              font-size: 15px;
              line-height: 1.7;
              color: #65594f;
              text-wrap: pretty;
            `}
          >
            누를 수 있는 것은 모두 높이가 44px 이상이에요. 버튼과 선택은 끝을 완전히 둥글게 해요.
          </p>
        </div>
        <div
          style={css`
            flex: 1;
            min-width: 0;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 32px 36px;
              align-items: flex-end;
            `}
          >
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <button
                style={css`
                  min-height: 50px;
                  box-sizing: border-box;
                  padding: 0 24px;
                  border: 0;
                  border-radius: 999px;
                  background: #241f1a;
                  color: #fbf6ef;
                  font:
                    400 16px 'Gowun Batang',
                    Pretendard,
                    serif;
                  display: inline-flex;
                  align-items: center;
                  gap: 10px;
                `}
              >
                지금 시작하기
                <Icon name="arrow-right" size={18} stroke={1.6} />
              </button>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  주요 버튼
                </b>
                한 구역에 하나
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <button
                style={css`
                  min-height: 50px;
                  box-sizing: border-box;
                  padding: 0 24px;
                  border: 1px solid #bfae9d;
                  border-radius: 999px;
                  background: rgba(255, 251, 245, 0.4);
                  color: #241f1a;
                  font:
                    400 16px 'Gowun Batang',
                    Pretendard,
                    serif;
                  display: inline-flex;
                  align-items: center;
                  gap: 10px;
                `}
              >
                작품 자세히 보기
                <Icon name="arrow-right" size={18} stroke={1.6} />
              </button>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  테두리 버튼
                </b>
                두 번째로 중요한 일
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <button
                style={css`
                  min-height: 44px;
                  padding: 0;
                  border: 0;
                  background: transparent;
                  color: #241f1a;
                  font:
                    400 15px 'Gowun Batang',
                    Pretendard,
                    serif;
                  display: inline-flex;
                  align-items: center;
                  gap: 6px;
                `}
              >
                전체 보기
                <Icon name="chevron-right-wide" size={17} stroke={1.6} />
              </button>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  글자 버튼
                </b>
                더 보기, 펼치기
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <button
                aria-label="저장"
                style={css`
                  width: 44px;
                  height: 44px;
                  padding: 0;
                  border: 0;
                  border-radius: 50%;
                  background: #f9f3eb;
                  color: #241f1a;
                  display: grid;
                  place-items: center;
                `}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={css`
                    flex: none;
                    display: block;
                  `}
                >
                  <path d="M6 3.500h12v17l-6-4.500-6 4.500z" />
                </svg>
              </button>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  둥근 버튼
                </b>
                사진과 지도 위
              </span>
            </div>
          </div>
          <div
            style={css`
              height: 34px;
            `}
          />
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 32px 36px;
              align-items: flex-end;
            `}
          >
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  display: flex;
                  gap: 8px;
                `}
              >
                <button
                  aria-pressed="true"
                  style={css`
                    min-height: 44px;
                    padding: 0 16px;
                    border: 1px solid #241f1a;
                    border-radius: 22px;
                    background: #241f1a;
                    color: #f9f3eb;
                    font:
                      400 15px 'Gowun Batang',
                      Pretendard,
                      serif;
                  `}
                >
                  전체 39
                </button>
                <button
                  aria-pressed="false"
                  style={css`
                    min-height: 44px;
                    padding: 0 16px;
                    border: 1px solid #d0c0b0;
                    border-radius: 22px;
                    background: transparent;
                    color: #241f1a;
                    font:
                      400 15px 'Gowun Batang',
                      Pretendard,
                      serif;
                  `}
                >
                  방문 가능 2
                </button>
                <button
                  aria-pressed="false"
                  style={css`
                    min-height: 44px;
                    padding: 0 16px;
                    border: 1px solid #d0c0b0;
                    border-radius: 22px;
                    background: transparent;
                    color: #241f1a;
                    font:
                      400 15px 'Gowun Batang',
                      Pretendard,
                      serif;
                  `}
                >
                  확인 중 33
                </button>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  고르기
                </b>
                고른 것은 먹색으로 채움
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  display: flex;
                  align-items: center;
                  gap: 4px;
                `}
              >
                <button
                  aria-label="앞 쪽"
                  style={css`
                    width: 40px;
                    height: 44px;
                    padding: 0;
                    border: 0;
                    background: transparent;
                    color: #241f1a;
                    opacity: 0.3;
                    display: grid;
                    place-items: center;
                  `}
                >
                  <Icon name="chevron-left" size={20} />
                </button>
                <button
                  aria-current="page"
                  style={css`
                    min-width: 44px;
                    height: 44px;
                    padding: 0 4px;
                    border: 0;
                    border-radius: 999px;
                    background: #241f1a;
                    color: #f9f3eb;
                    font:
                      400 16px 'Gowun Batang',
                      Pretendard,
                      serif;
                  `}
                >
                  1
                </button>
                <button
                  style={css`
                    min-width: 44px;
                    height: 44px;
                    padding: 0 4px;
                    border: 0;
                    border-radius: 999px;
                    background: transparent;
                    color: #241f1a;
                    font:
                      400 16px 'Gowun Batang',
                      Pretendard,
                      serif;
                  `}
                >
                  2
                </button>
                <button
                  style={css`
                    min-width: 44px;
                    height: 44px;
                    padding: 0 4px;
                    border: 0;
                    border-radius: 999px;
                    background: transparent;
                    color: #241f1a;
                    font:
                      400 16px 'Gowun Batang',
                      Pretendard,
                      serif;
                  `}
                >
                  3
                </button>
                <button
                  style={css`
                    min-width: 44px;
                    height: 44px;
                    padding: 0 4px;
                    border: 0;
                    border-radius: 999px;
                    background: transparent;
                    color: #241f1a;
                    font:
                      400 16px 'Gowun Batang',
                      Pretendard,
                      serif;
                  `}
                >
                  4
                </button>
                <button
                  style={css`
                    min-width: 44px;
                    height: 44px;
                    padding: 0 4px;
                    border: 0;
                    border-radius: 999px;
                    background: transparent;
                    color: #241f1a;
                    font:
                      400 16px 'Gowun Batang',
                      Pretendard,
                      serif;
                  `}
                >
                  5
                </button>
                <button
                  aria-label="다음 쪽"
                  style={css`
                    width: 40px;
                    height: 44px;
                    padding: 0;
                    border: 0;
                    background: transparent;
                    color: #241f1a;
                    opacity: 1;
                    display: grid;
                    place-items: center;
                  `}
                >
                  <Icon name="chevron-right" size={20} />
                </button>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  쪽 번호
                </b>
                한 번에 다섯 개까지, 한 쪽이면 숨김
              </span>
            </div>
          </div>
          <div
            style={css`
              height: 34px;
            `}
          />
          <div
            style={css`
              display: flex;
              flex-direction: column;
              gap: 12px;
              align-items: flex-start;
            `}
          >
            <div
              style={css`
                width: 480px;
                box-sizing: border-box;
                min-height: 58px;
                padding: 6px 8px 6px 22px;
                border: 1px solid #b7a696;
                border-radius: 999px;
                background: #f5ede4;
                box-shadow: 0 3px 12px rgba(60, 42, 28, 0.1);
                display: flex;
                align-items: center;
                gap: 12px;
              `}
            >
              <Icon name="search-thin" size={20} />
              <span
                style={css`
                  flex: 1;
                  font-size: 16px;
                  color: #65594f;
                `}
              >
                작품, 장소, 지역을 찾아보세요
              </span>
              <span
                style={css`
                  width: 44px;
                  height: 44px;
                  box-sizing: border-box;
                  border: 1px solid #241f1a;
                  border-radius: 50%;
                  display: grid;
                  place-items: center;
                `}
              >
                <Icon name="arrow-right" size={18} stroke={1.6} />
              </span>
            </div>
            <span
              style={css`
                display: flex;
                flex-direction: column;
                gap: 2px;
                font-family: Pretendard, 'Gowun Batang', sans-serif;
                font-size: 13.5px;
                line-height: 1.5;
                color: #65594f;
              `}
            >
              <b
                style={css`
                  font-weight: 600;
                  font-size: 14.5px;
                  color: #241f1a;
                `}
              >
                찾기
              </b>
              첫 화면에서만 그림자를 써요
            </span>
          </div>
        </div>
      </section>
      <section
        style={css`
          display: flex;
          gap: 48px;
          padding: 46px 0 50px;
          border-top: 1px solid #d3c4b4;
        `}
      >
        <div
          style={css`
            width: 216px;
            flex: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              font-size: 26px;
              font-weight: 400;
              line-height: 1.35;
            `}
          >
            방문 상태
          </h2>
          <p
            style={css`
              margin: 0;
              font-size: 15px;
              line-height: 1.7;
              color: #65594f;
              text-wrap: pretty;
            `}
          >
            지금 갈 수 있는지 알려 줘요. 색만으로 구분하지 않도록 글을 꼭 함께 써요.
          </p>
        </div>
        <div
          style={css`
            flex: 1;
            min-width: 0;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 32px 56px;
              align-items: flex-end;
            `}
          >
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <span
                style={css`
                  display: inline-flex;
                  align-items: center;
                  gap: 6px;
                  color: #3d6146;
                  font-size: 15px;
                `}
              >
                <i
                  style={css`
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #3d6146;
                  `}
                />
                방문 가능
              </span>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  갈 수 있어요
                </b>
                자유, 유료, 예약
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <span
                style={css`
                  display: inline-flex;
                  align-items: center;
                  gap: 6px;
                  color: #6b4f1d;
                  font-size: 15px;
                `}
              >
                <i
                  style={css`
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #6b4f1d;
                  `}
                />
                확인 중
              </span>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  아직 몰라요
                </b>
                정보를 찾는 중
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <span
                style={css`
                  display: inline-flex;
                  align-items: center;
                  gap: 6px;
                  color: #9a3b24;
                  font-size: 15px;
                `}
              >
                <i
                  style={css`
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #9a3b24;
                  `}
                />
                방문 불가
              </span>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  갈 수 없어요
                </b>
                사유지, 통제
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <span
                style={css`
                  display: inline-flex;
                  align-items: center;
                  gap: 6px;
                  color: #65594f;
                  font-size: 15px;
                `}
              >
                <i
                  style={css`
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #65594f;
                  `}
                />
                없어진 촬영지
              </span>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  없어졌어요
                </b>
                철거, 폐업
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        style={css`
          display: flex;
          gap: 48px;
          padding: 46px 0 50px;
          border-top: 1px solid #d3c4b4;
        `}
      >
        <div
          style={css`
            width: 216px;
            flex: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              font-size: 26px;
              font-weight: 400;
              line-height: 1.35;
            `}
          >
            카드
          </h2>
          <p
            style={css`
              margin: 0;
              font-size: 15px;
              line-height: 1.7;
              color: #65594f;
              text-wrap: pretty;
            `}
          >
            사진이 먼저 보이고, 글은 이름, 설명, 위치 순서로 놓아요.
          </p>
        </div>
        <div
          style={css`
            flex: 1;
            min-width: 0;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 32px 32px;
              align-items: flex-end;
            `}
          >
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  position: relative;
                  width: 480px;
                  border-radius: 8px;
                  overflow: hidden;
                  background: #f7eee5;
                  box-shadow:
                    0 0 0 1px rgba(183, 166, 150, 0.28),
                    0 2px 7px rgba(60, 42, 28, 0.1);
                  display: flex;
                  align-items: center;
                  gap: 24px;
                `}
              >
                <span
                  style={css`
                    position: relative;
                    width: 250px;
                    height: 148px;
                    flex: none;
                    overflow: hidden;
                    border-radius: 8px 3px 3px 8px;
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
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                  `}
                >
                  <b
                    style={css`
                      font-size: 23px;
                      line-height: 1.35;
                    `}
                  >
                    도깨비
                  </b>
                  <span
                    style={css`
                      font-size: 16px;
                      color: #65594f;
                    `}
                  >
                    드라마, 2016
                  </span>
                  <span
                    style={css`
                      margin-top: 6px;
                      font-size: 16px;
                      display: flex;
                      align-items: center;
                      gap: 6px;
                    `}
                  >
                    <Icon name="map-pin-solid" size={17} stroke={1.6} />
                    촬영지 39곳
                  </span>
                </span>
                <span
                  style={css`
                    position: absolute;
                    right: 18px;
                    top: 18px;
                  `}
                >
                  <Icon name="bookmark-thin" size={22} stroke={1.5} />
                </span>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  작품 카드
                </b>
                모서리 8px, 사진은 왼쪽 끝까지
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <div
                style={css`
                  width: 428px;
                  box-sizing: border-box;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  padding: 9px;
                  border-radius: 11px;
                  background: #f7eee5;
                  box-shadow:
                    0 0 0 1px rgba(183, 166, 150, 0.3),
                    0 2px 8px rgba(60, 42, 28, 0.09);
                  display: flex;
                  gap: 18px;
                `}
              >
                <span
                  style={css`
                    position: relative;
                    width: 118px;
                    height: 104px;
                    flex: none;
                    border-radius: 7px;
                    overflow: hidden;
                  `}
                >
                  <img
                    src={img.greenField}
                    alt=""
                    style={css`
                      position: absolute;
                      inset: 0;
                      width: 100%;
                      height: 100%;
                      object-fit: cover;
                    `}
                  />
                </span>
                <span
                  style={css`
                    flex: 1;
                    min-width: 0;
                    padding-right: 4px;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 5px;
                  `}
                >
                  <span
                    style={css`
                      display: flex;
                      justify-content: space-between;
                      align-items: center;
                    `}
                  >
                    <b
                      style={css`
                        font-size: 17.5px;
                        font-weight: 600;
                      `}
                    >
                      넓은들 학원농장
                    </b>
                    <span
                      style={css`
                        font-size: 13px;
                        color: #6b4f1d;
                        display: inline-flex;
                        align-items: center;
                        gap: 5px;
                      `}
                    >
                      <i
                        style={css`
                          width: 7px;
                          height: 7px;
                          border-radius: 50%;
                          background: #6b4f1d;
                        `}
                      />
                      확인 중
                    </span>
                  </span>
                  <span
                    style={css`
                      font-size: 14.5px;
                      line-height: 1.5;
                      color: #4a3e35;
                    `}
                  >
                    김신과 은탁이 첫 입맞춤을 하는 메밀밭
                  </span>
                  <span
                    style={css`
                      font-size: 14px;
                      color: #65594f;
                      display: flex;
                      align-items: center;
                      justify-content: space-between;
                    `}
                  >
                    <span
                      style={css`
                        display: inline-flex;
                        align-items: center;
                        gap: 5px;
                      `}
                    >
                      <Icon name="map-pin-solid" size={15} stroke={1.6} />
                      고창군 공음면
                    </span>
                    <Icon name="chevron-right-wide" size={18} stroke={1.6} />
                  </span>
                </span>
              </div>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  장소 카드
                </b>
                모서리 11px, 사진은 안쪽 9px
              </span>
            </div>
          </div>
        </div>
      </section>
      <section
        style={css`
          display: flex;
          gap: 48px;
          padding: 46px 0 50px;
          border-top: 1px solid #d3c4b4;
        `}
      >
        <div
          style={css`
            width: 216px;
            flex: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              font-size: 26px;
              font-weight: 400;
              line-height: 1.35;
            `}
          >
            지도 표시
          </h2>
          <p
            style={css`
              margin: 0;
              font-size: 15px;
              line-height: 1.7;
              color: #65594f;
              text-wrap: pretty;
            `}
          >
            가까운 곳은 핀 하나로 묶고 개수를 붙여요.
          </p>
        </div>
        <div
          style={css`
            flex: 1;
            min-width: 0;
          `}
        >
          <div
            style={css`
              padding: 34px 40px;
              border-radius: 10px;
              background: #dddccf;
            `}
          >
            <div
              style={css`
                display: flex;
                flex-wrap: wrap;
                gap: 32px 64px;
                align-items: flex-end;
              `}
            >
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                  align-items: flex-start;
                `}
              >
                <span
                  style={css`
                    position: relative;
                    display: block;
                    width: 44px;
                    height: 54px;
                  `}
                >
                  <svg
                    width="44"
                    height="54"
                    viewBox="0 0 44 54"
                    aria-hidden="true"
                    style={css`
                      display: block;
                      filter: drop-shadow(0 2px 3px rgba(47, 39, 34, 0.32));
                    `}
                  >
                    <path
                      d="M22 50C17 42 5 33 5 20a17 17 0 0 1 34 0c0 13-12 22-17 30z"
                      fill="#4a3c34"
                      stroke="#fbf6ef"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(10 7.500)" fill="#fbf6ef">
                      <path d="M8.200 8.300a2.300 2.300 0 1 0-.1 0zM13.900 8.300a2.300 2.300 0 1 0-.1 0zM6 9.200h9.200a1 1 0 0 1 1 1v1.300l2.600-1.400v5l-2.600-1.400v1.100a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-4.600a1 1 0 0 1 1-1z" />
                    </g>
                  </svg>
                </span>
                <span
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    font-family: Pretendard, 'Gowun Batang', sans-serif;
                    font-size: 13.5px;
                    line-height: 1.5;
                    color: #65594f;
                  `}
                >
                  <b
                    style={css`
                      font-weight: 600;
                      font-size: 14.5px;
                      color: #241f1a;
                    `}
                  >
                    촬영지
                  </b>
                  기본
                </span>
              </div>
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                  align-items: flex-start;
                `}
              >
                <span
                  style={css`
                    position: relative;
                    display: block;
                    width: 44px;
                    height: 54px;
                  `}
                >
                  <svg
                    width="44"
                    height="54"
                    viewBox="0 0 44 54"
                    aria-hidden="true"
                    style={css`
                      display: block;
                      filter: drop-shadow(0 2px 3px rgba(47, 39, 34, 0.32));
                    `}
                  >
                    <path
                      d="M22 50C17 42 5 33 5 20a17 17 0 0 1 34 0c0 13-12 22-17 30z"
                      fill="#4a3c34"
                      stroke="#fbf6ef"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(10 7.500)" fill="#fbf6ef">
                      <path d="M8.200 8.300a2.300 2.300 0 1 0-.1 0zM13.900 8.300a2.300 2.300 0 1 0-.1 0zM6 9.200h9.200a1 1 0 0 1 1 1v1.300l2.600-1.400v5l-2.600-1.400v1.100a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-4.600a1 1 0 0 1 1-1z" />
                    </g>
                  </svg>
                  <b
                    style={css`
                      position: absolute;
                      right: -5px;
                      top: -4px;
                      min-width: 21px;
                      height: 21px;
                      box-sizing: border-box;
                      padding: 0 5px;
                      border-radius: 11px;
                      border: 1.5px solid #4a3c34;
                      background: #fbf6ef;
                      color: #3a2f28;
                      font:
                        600 12px/18px Pretendard,
                        'Gowun Batang',
                        sans-serif;
                      text-align: center;
                    `}
                  >
                    21
                  </b>
                </span>
                <span
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    font-family: Pretendard, 'Gowun Batang', sans-serif;
                    font-size: 13.5px;
                    line-height: 1.5;
                    color: #65594f;
                  `}
                >
                  <b
                    style={css`
                      font-weight: 600;
                      font-size: 14.5px;
                      color: #241f1a;
                    `}
                  >
                    묶음
                  </b>
                  누르면 확대
                </span>
              </div>
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                  align-items: flex-start;
                `}
              >
                <span
                  style={css`
                    position: relative;
                    display: block;
                    width: 44px;
                    height: 54px;
                  `}
                >
                  <svg
                    width="44"
                    height="54"
                    viewBox="0 0 44 54"
                    aria-hidden="true"
                    style={css`
                      display: block;
                      filter: drop-shadow(0 2px 3px rgba(47, 39, 34, 0.32));
                    `}
                  >
                    <path
                      d="M22 50C17 42 5 33 5 20a17 17 0 0 1 34 0c0 13-12 22-17 30z"
                      fill="#8a4b32"
                      stroke="#fbf6ef"
                      strokeWidth="3"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(10 7.500)" fill="#fbf6ef">
                      <path d="M8.200 8.300a2.300 2.300 0 1 0-.1 0zM13.900 8.300a2.300 2.300 0 1 0-.1 0zM6 9.200h9.200a1 1 0 0 1 1 1v1.300l2.600-1.400v5l-2.600-1.400v1.100a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-4.600a1 1 0 0 1 1-1z" />
                    </g>
                  </svg>
                </span>
                <span
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    font-family: Pretendard, 'Gowun Batang', sans-serif;
                    font-size: 13.5px;
                    line-height: 1.5;
                    color: #65594f;
                  `}
                >
                  <b
                    style={css`
                      font-weight: 600;
                      font-size: 14.5px;
                      color: #241f1a;
                    `}
                  >
                    고른 곳
                  </b>
                  적갈색
                </span>
              </div>
              <div
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 12px;
                  align-items: flex-start;
                `}
              >
                <span
                  style={css`
                    position: relative;
                    display: inline-block;
                    padding: 10px 18px;
                    border-radius: 13px;
                    background: #fbf4ec;
                    box-shadow: 0 3px 12px rgba(47, 39, 34, 0.2);
                    font:
                      600 15px/1.4 Pretendard,
                      'Gowun Batang',
                      sans-serif;
                  `}
                >
                  서울 근처 21곳
                  <i
                    aria-hidden="true"
                    style={css`
                      position: absolute;
                      left: 50%;
                      bottom: -5px;
                      width: 12px;
                      height: 12px;
                      margin-left: -6px;
                      background: #fbf4ec;
                      transform: rotate(45deg);
                    `}
                  />
                </span>
                <span
                  style={css`
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    font-family: Pretendard, 'Gowun Batang', sans-serif;
                    font-size: 13.5px;
                    line-height: 1.5;
                    color: #65594f;
                  `}
                >
                  <b
                    style={css`
                      font-weight: 600;
                      font-size: 14.5px;
                      color: #241f1a;
                    `}
                  >
                    말풍선
                  </b>
                  고르거나 마우스를 올렸을 때
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        style={css`
          display: flex;
          gap: 48px;
          padding: 46px 0 50px;
          border-top: 1px solid #d3c4b4;
        `}
      >
        <div
          style={css`
            width: 216px;
            flex: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              font-size: 26px;
              font-weight: 400;
              line-height: 1.35;
            `}
          >
            장식
          </h2>
          <p
            style={css`
              margin: 0;
              font-size: 15px;
              line-height: 1.7;
              color: #65594f;
              text-wrap: pretty;
            `}
          >
            여행 기록장 같은 느낌을 더해요. 한 화면에 한두 개만 쓰고, 정보를 가리지 않아요.
          </p>
        </div>
        <div
          style={css`
            flex: 1;
            min-width: 0;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 32px 48px;
              align-items: flex-end;
            `}
          >
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <svg
                width="340"
                height="170"
                viewBox="0 0 440 220"
                aria-hidden="true"
                style={css`
                  display: block;
                  opacity: 0.5;
                `}
              >
                <defs>
                  <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
                    <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n" />
                    <feDisplacementMap in="SourceGraphic" in2="n" scale="2.400" result="d" />
                    <feColorMatrix
                      in="n"
                      type="matrix"
                      values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -5 3.200"
                      result="m"
                    />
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
                  <text
                    fill="#7a6452"
                    stroke="none"
                    fontSize="17"
                    letterSpacing="4.200"
                    fontFamily="'Gowun Batang', serif"
                  >
                    <textPath href="#pm" startOffset="3%">
                      RE:THERE
                    </textPath>
                  </text>
                  <text
                    fill="#7a6452"
                    stroke="none"
                    fontSize="17"
                    letterSpacing="4.200"
                    fontFamily="'Gowun Batang', serif"
                  >
                    <textPath href="#pm" startOffset="35%">
                      FILM TRAVEL
                    </textPath>
                  </text>
                  <text
                    fill="#7a6452"
                    stroke="none"
                    fontSize="17"
                    letterSpacing="4.200"
                    fontFamily="'Gowun Batang', serif"
                  >
                    <textPath href="#pm" startOffset="74%">
                      KOREA
                    </textPath>
                  </text>
                </g>
              </svg>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  소인
                </b>
                첫 화면 배경
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <svg
                width="96"
                height="40"
                viewBox="0 0 96 40"
                aria-hidden="true"
                style={css`
                  display: block;
                  overflow: visible;
                `}
              >
                <path
                  d="M91 1 92.400 .9 91.400 3 94.200 5.200 91.600 7.500 95 9.800 92.200 12.200 95.200 14.400 92.500 16.700 95.200 19.200 93.300 22.200 92 22.400 93.600 19.400 91 16.600 93.800 14.600 90.800 12 93.400 10 90.200 7.600 92.600 5.400 89.600 3.200zM7 37.800 5.600 38 2.800 35.800 5.200 33.500 1.400 31.200 4.500 28.700 .9 26 4 24.100 .5 21.200 3.300 19.100 1.600 17.200 3 17 4.800 19.200 2 21.400 5.400 24 2.400 26.200 6 28.800 3 31 6.800 33.400 4.200 35.600z"
                  fill="#cdb9a2"
                  fillOpacity=".42"
                />
                <path
                  d="M3 17 91 1 89.600 3.200 92.600 5.400 90.200 7.600 93.400 10 90.800 12 93.800 14.600 91 16.600 93.600 19.400 92 22.400 7 37.800 4.200 35.600 6.800 33.400 3 31 6 28.800 2.400 26.200 5.400 24 2 21.400 4.800 19.200z"
                  fill="#cdb9a2"
                  fillOpacity=".78"
                />
                <path
                  d="M7 20.800 89 5.900M8 31.800 89.500 16.900"
                  stroke="#f6ece0"
                  strokeOpacity=".35"
                  strokeWidth="1.500"
                />
              </svg>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  마스킹테이프
                </b>
                상자 모서리
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 12px;
                align-items: flex-start;
              `}
            >
              <span
                style={css`
                  position: relative;
                  font-size: 16px;
                  line-height: 2;
                `}
              >
                여전히 남은 장면을
                <svg
                  width="128"
                  height="6"
                  viewBox="0 0 128 6"
                  fill="none"
                  stroke="#b9a48f"
                  strokeWidth="1.300"
                  strokeLinecap="round"
                  aria-hidden="true"
                  style={css`
                    position: absolute;
                    left: 0;
                    bottom: 0;
                  `}
                >
                  <path d="M1 3.500C38 1.500 77 4.500 126 2M15 5C51 4 77 5.500 102 4.200" />
                </svg>
              </span>
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  연필 밑줄
                </b>
                여행 기록 문장
              </span>
            </div>
          </div>
          <div
            style={css`
              height: 34px;
            `}
          />
          <div
            style={css`
              display: flex;
              flex-direction: column;
              gap: 12px;
              align-items: flex-start;
            `}
          >
            <div
              style={css`
                width: 420px;
                display: flex;
                align-items: center;
                gap: 30px;
              `}
            >
              <i
                style={css`
                  flex: 1;
                  height: 1px;
                  background: #d3c4b4;
                `}
              />
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 0c.25 9.100 2.650 11.750 12 12-9.350.25-11.750 2.900-12 12-.25-9.100-2.650-11.750-12-12 9.350-.25 11.750-2.900 12-12z"
                  fill="#4a3e35"
                />
              </svg>
              <i
                style={css`
                  flex: 1;
                  height: 1px;
                  background: #d3c4b4;
                `}
              />
            </div>
            <span
              style={css`
                display: flex;
                flex-direction: column;
                gap: 2px;
                font-family: Pretendard, 'Gowun Batang', sans-serif;
                font-size: 13.5px;
                line-height: 1.5;
                color: #65594f;
              `}
            >
              <b
                style={css`
                  font-weight: 600;
                  font-size: 14.5px;
                  color: #241f1a;
                `}
              >
                마무리 선
              </b>
              긴 화면의 끝
            </span>
          </div>
        </div>
      </section>
      <section
        style={css`
          display: flex;
          gap: 48px;
          padding: 46px 0 50px;
          border-top: 1px solid #d3c4b4;
        `}
      >
        <div
          style={css`
            width: 216px;
            flex: none;
            display: flex;
            flex-direction: column;
            gap: 10px;
          `}
        >
          <h2
            style={css`
              margin: 0;
              font-size: 26px;
              font-weight: 400;
              line-height: 1.35;
            `}
          >
            모서리와 여백
          </h2>
          <p
            style={css`
              margin: 0;
              font-size: 15px;
              line-height: 1.7;
              color: #65594f;
              text-wrap: pretty;
            `}
          >
            크기가 클수록 조금 더 둥글게 해요. 여백은 아래 값에서 골라요.
          </p>
        </div>
        <div
          style={css`
            flex: 1;
            min-width: 0;
          `}
        >
          <div
            style={css`
              display: flex;
              flex-wrap: wrap;
              gap: 28px;
            `}
          >
            <div
              style={css`
                width: 130px;
                display: flex;
                flex-direction: column;
                gap: 12px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border: 1px solid #8b7868;
                  border-right: 0;
                  border-bottom: 0;
                  border-radius: 3px 0 0 0;
                  background: linear-gradient(135deg, #f7eee5, rgba(247, 238, 229, 0) 70%);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  3px
                </b>
                기본 상자, 알림
              </span>
            </div>
            <div
              style={css`
                width: 130px;
                display: flex;
                flex-direction: column;
                gap: 12px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border: 1px solid #8b7868;
                  border-right: 0;
                  border-bottom: 0;
                  border-radius: 6px 0 0 0;
                  background: linear-gradient(135deg, #f7eee5, rgba(247, 238, 229, 0) 70%);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  6px
                </b>
                장면 카드, 배너
              </span>
            </div>
            <div
              style={css`
                width: 130px;
                display: flex;
                flex-direction: column;
                gap: 12px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border: 1px solid #8b7868;
                  border-right: 0;
                  border-bottom: 0;
                  border-radius: 8px 0 0 0;
                  background: linear-gradient(135deg, #f7eee5, rgba(247, 238, 229, 0) 70%);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  8px
                </b>
                작품 카드, 큰 사진
              </span>
            </div>
            <div
              style={css`
                width: 130px;
                display: flex;
                flex-direction: column;
                gap: 12px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border: 1px solid #8b7868;
                  border-right: 0;
                  border-bottom: 0;
                  border-radius: 11px 0 0 0;
                  background: linear-gradient(135deg, #f7eee5, rgba(247, 238, 229, 0) 70%);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  11px
                </b>
                장소 카드
              </span>
            </div>
            <div
              style={css`
                width: 130px;
                display: flex;
                flex-direction: column;
                gap: 12px;
              `}
            >
              <i
                style={css`
                  height: 84px;
                  border: 1px solid #8b7868;
                  border-right: 0;
                  border-bottom: 0;
                  border-radius: 44px 0 0 0;
                  background: linear-gradient(135deg, #f7eee5, rgba(247, 238, 229, 0) 70%);
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  999px
                </b>
                버튼, 고르기, 찾기
              </span>
            </div>
          </div>
          <div
            style={css`
              height: 36px;
            `}
          />
          <div
            style={css`
              display: flex;
              align-items: flex-end;
              gap: 30px;
            `}
          >
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: flex-start;
              `}
            >
              <i
                style={css`
                  width: 4px;
                  height: 4px;
                  background: #d3c4b4;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  4px
                </b>
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: flex-start;
              `}
            >
              <i
                style={css`
                  width: 8px;
                  height: 8px;
                  background: #d3c4b4;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  8px
                </b>
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: flex-start;
              `}
            >
              <i
                style={css`
                  width: 14px;
                  height: 14px;
                  background: #d3c4b4;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  14px
                </b>
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: flex-start;
              `}
            >
              <i
                style={css`
                  width: 22px;
                  height: 22px;
                  background: #d3c4b4;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  22px
                </b>
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: flex-start;
              `}
            >
              <i
                style={css`
                  width: 32px;
                  height: 32px;
                  background: #d3c4b4;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  32px
                </b>
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: flex-start;
              `}
            >
              <i
                style={css`
                  width: 48px;
                  height: 48px;
                  background: #d3c4b4;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  48px
                </b>
              </span>
            </div>
            <div
              style={css`
                display: flex;
                flex-direction: column;
                gap: 10px;
                align-items: flex-start;
              `}
            >
              <i
                style={css`
                  width: 64px;
                  height: 64px;
                  background: #d3c4b4;
                `}
              />
              <span
                style={css`
                  display: flex;
                  flex-direction: column;
                  gap: 2px;
                  font-family: Pretendard, 'Gowun Batang', sans-serif;
                  font-size: 13.5px;
                  line-height: 1.5;
                  color: #65594f;
                `}
              >
                <b
                  style={css`
                    font-weight: 600;
                    font-size: 14.5px;
                    color: #241f1a;
                  `}
                >
                  64px
                </b>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
