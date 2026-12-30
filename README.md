# [demo] rethere-design

**Re:There("다시 그곳에")** 의 화면 시안이다. 디자인 캔버스 ["Re:There 화면 설계"](https://claude.ai/artifact/92X1cBFZ1AY5TpmiyD8e5W)를 눌러 볼 수 있는 React 코드로 옮겼다. 사용자 웹, 사용자 앱, 운영 화면이 모두 있다.

서버가 없다. 저장한 것은 이 브라우저의 localStorage에만 남는다. 실제 서비스 코드는 [rethere-app](https://github.com/U-SWAGGER/rethere-app)에 둔다.

![홈](docs/screens/home-web.webp)

## 켜기

Node.js 22.12 이상이 필요하다.

```bash
npm install
npm run dev
```

`npm run build`로 `dist/`를 만들면 어느 주소 아래에 올려도 열린다.

처음 상태로 돌리려면 브라우저 콘솔에서 `localStorage.clear()`를 실행하고 새로고침한다.

## 화면

### 사용자 (웹과 앱)

주소는 하나다. 창의 폭이 700px 이하면 앱 화면, 넘으면 웹 화면이 나온다.

| 화면 | 주소 | 그림 |
| --- | --- | --- |
| 홈 | `#/` | [웹](docs/screens/home-web.webp), [앱](docs/screens/home-app.webp) |
| 작품 목록 | `#/works` | [웹](docs/screens/works-web.webp), [앱](docs/screens/works-app.webp) |
| 작품 상세 | `#/work` | [웹](docs/screens/work-web.webp), [앱](docs/screens/work-app.webp) |
| 장소 상세 | `#/place` | [웹](docs/screens/place-web.webp), [앱](docs/screens/place-app.webp) |
| 지도 | `#/map` | [웹](docs/screens/map-view-web.webp), [앱](docs/screens/map-view-app.webp) |
| 찾기와 촬영지 요청 | `#/search` | [웹](docs/screens/search-web.webp), [앱](docs/screens/search-app.webp) |
| 저장한 곳 | `#/saved` | [웹](docs/screens/saved-web.webp), [앱](docs/screens/saved-app.webp) |
| 내 여행 | `#/trips` | [웹](docs/screens/trips-web.webp), [앱](docs/screens/trips-app.webp) |
| 여행 일정 | `#/trip` | [웹](docs/screens/trip-web.webp), [앱](docs/screens/trip-app.webp) |
| 정산 | `#/settle` | [웹](docs/screens/settle-web.webp), [앱](docs/screens/settle-app.webp) |
| 일행 초대 | `#/invite` | [웹](docs/screens/invite-web.webp), [앱](docs/screens/invite-app.webp) |
| 공유된 일정 | `#/shared` | [웹](docs/screens/shared-trip-web.webp), [앱](docs/screens/shared-trip-app.webp) |
| 리뷰 쓰기 | `#/review` | [웹](docs/screens/review-web.webp), [앱](docs/screens/review-app.webp) |
| 여행 기록 | `#/log` | [웹](docs/screens/trip-log-web.webp), [앱](docs/screens/trip-log-app.webp) |
| 내 기록 | `#/records` | [웹](docs/screens/records-web.webp), [앱](docs/screens/records-app.webp) |
| 알림과 친구 | `#/noti` | [웹](docs/screens/notifications-web.webp), [앱](docs/screens/notifications-app.webp) |
| 로그인과 가입 | `#/login` | [웹](docs/screens/login-web.webp), [앱](docs/screens/login-app.webp) |
| 내 정보 | `#/me` | [웹](docs/screens/me-web.webp), [앱](docs/screens/me-app.webp) |
| 커뮤니티 | `#/community` | [웹](docs/screens/community-web.webp), [앱](docs/screens/community-app.webp) |
| 글과 댓글 | `#/post` | [웹](docs/screens/post-web.webp), [앱](docs/screens/post-app.webp) |
| 팜플렛과 엽서 | `#/keepsake` | [웹](docs/screens/keepsake-web.webp), [앱](docs/screens/keepsake-app.webp) |

작품, 장소, 여행, 글의 상세 화면은 마지막에 고른 것을 보여준다. 주소에는 번호가 없다.

### 운영 (웹)

`#/admin`으로 연다. 앱 화면은 없다. 사용자 화면과 상태를 함께 써서, 여기서 장소를 고치면 사용자 화면에도 바뀐다.

| 화면 | 주소 | 그림 |
| --- | --- | --- |
| 대시보드, 활동 | `#/admin` | [보기](docs/screens/admin-dashboard.webp) |
| 대시보드, 서비스 상태 | `#/admin/status` | [보기](docs/screens/admin-status.webp) |
| 달라진 곳 | `#/admin/checks` | [보기](docs/screens/admin-checks.webp) |
| 찾기 요청 | `#/admin/requests` | [보기](docs/screens/admin-requests.webp) |
| 리뷰 신고 | `#/admin/reports` | [보기](docs/screens/admin-reports.webp) |
| 고치기 요청 | `#/admin/fixes` | [보기](docs/screens/admin-fixes.webp) |
| 장소 자료 | `#/admin/places` | [보기](docs/screens/admin-places.webp) |
| 촬영지 올리기 | `#/admin/new` | [보기](docs/screens/admin-new-place.webp) |
| 변경 이력 | `#/admin/changes` | [보기](docs/screens/admin-changes.webp) |
| 회원 | `#/admin/users` | [보기](docs/screens/admin-users.webp) |
| 커뮤니티 | `#/admin/community` | [보기](docs/screens/admin-community.webp) |
| 소식 보내기 | `#/admin/news` | [보기](docs/screens/admin-news.webp) |

### 인쇄물과 디자인 시스템

| 화면 | 주소 | 그림 |
| --- | --- | --- |
| 팜플렛 앞면 | `#/print/pamphlet-front` | [보기](docs/screens/pamphlet-front.webp) |
| 팜플렛 뒷면 | `#/print/pamphlet-back` | [보기](docs/screens/pamphlet-back.webp) |
| 엽서 앞면 | `#/print/postcard-front` | [보기](docs/screens/postcard-front.webp) |
| 엽서 뒷면 | `#/print/postcard-back` | [보기](docs/screens/postcard-back.webp) |
| 디자인 시스템 | `#/design-system` | [보기](docs/screens/design-system.webp) |

## 구조

| 위치 | 내용 |
| --- | --- |
| `src/App.jsx` | 주소와 화면을 잇는 표. 폭에 따라 웹과 앱을 고른다 |
| `src/screens/<화면>/Web.jsx`, `App.jsx` | 웹과 앱의 모양 |
| `src/screens/<화면>/logic.js` | 상태와 동작. 웹과 앱이 많이 다르면 `logic.web.js`, `logic.app.js`로 나눈다 |
| `src/screens/Admin/` | 운영 화면. 화면마다 `.jsx`와 `.logic.js` |
| `src/screens/Print/` | 팜플렛과 엽서 |
| `src/components/` | 웹 머리말, 앱 아래 탭, 운영 머리말과 메뉴, 아이콘, 로고 |
| `src/lib/store.js` | 화면들이 함께 쓰는 상태 |
| `src/lib/film.js` | 필름 움직임 |
| `src/lib/legs.js` | 여행 지도의 길. 길찾기 API를 이을 자리 |
| `src/data/` | 화면을 채운 예시 값, 그림 이름, 지도와 로고의 도형 |
| `src/styles/site.css` | 바탕색, 글꼴, 움직임 |

색과 크기는 캔버스의 값을 그대로 각 화면의 `css` 글에 적었다. 서비스로 옮길 때는 `Web.jsx`와 `App.jsx`의 모양을 쓰고, `logic.js`가 `store.js`에서 읽고 쓰는 부분을 API로 바꾼다.

## 예시로 둔 것

- 장소 사진은 임시로 넣은 것이라 그 장소의 사진이 아니다. 작품 그림과 필름 속 그림도 시안용이다. 서비스에는 스틸컷과 포스터를 쓰지 않는다.
- 리뷰, 일행 이름, 회원, 운영 숫자, 커뮤니티 글은 지어낸 값이다. 오늘 날짜는 2026-12-29로 정해 두었다.
- 여행 지도의 길은 예시다. 실제 길찾기 결과가 아니다.
- 로그인, 알림, 초대, 소식 보내기는 모양만 있다.
- 위치를 동네까지만 알리는 장소는 동네 이름만 넣었다.
