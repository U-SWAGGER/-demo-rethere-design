# [demo] rethere-design

**Re:There("다시 그곳에")** 웹사이트의 화면 시안이다. 디자인 캔버스의 "웹사이트" 페이지를 눌러 볼 수 있는 React 코드로 옮겼다.

서버가 없다. 저장한 것은 브라우저 안에만 있고 새로고침하면 처음으로 돌아간다. 실제 서비스 코드는 [rethere-app](https://github.com/U-SWAGGER/rethere-app)에 둔다.

![첫 화면](docs/screens/1-Site.webp)

## 켜기

Node.js 22.12 이상이 필요하다.

```bash
npm install
npm run dev
```

`npm run build`로 `dist/`를 만들면 어느 주소 아래에 올려도 열린다.

## 화면

화면마다 주소가 있다. 창을 줄이면 태블릿(1023px 이하)과 모바일(699px 이하) 모양으로 바뀐다.

### 찾고 보기

| 번호 | 화면 | 여는 주소 | 그림 |
| --- | --- | --- | --- |
| 1 | 랜딩 (로그인 전) | `#/` | |
| 1-1 | 홈 (로그인 후) | `#/`에서 로그인 | [보기](docs/screens/1-Site.webp) |
| 2 | 작품 | `#/works` | [보기](docs/screens/2-SiteWorks.webp) |
| 3 | 작품 상세 | `#/work/도깨비` | [보기](docs/screens/3-SiteWork.webp) |
| 4 | 장소 상세 | `#/place/saejae` | [보기](docs/screens/4-SitePlace.webp) |
| 4-1 | 그때와 지금이 있는 장소 | `#/place/dabang` | [보기](docs/screens/4-1-SiteThen.webp) |
| 4-2 | 갈 수 없는 장소 | `#/place/set` | [보기](docs/screens/4-2-SiteGone.webp) |
| 5 | 지도 | `#/map` | [보기](docs/screens/5-SiteMap.webp) |
| 5-1 | 지도에 동의하지 않았을 때 | `#/map/saejae/no` | |
| 5-2 | 지도를 못 불러왔을 때 | `#/map/saejae/fail` | |
| 6 | 찾기 결과 | `#/search/영월` | [보기](docs/screens/6-SiteSearch.webp) |
| 6-1 | 찾기 결과 없음 | `#/search/폭싹 속았수다` | [보기](docs/screens/6-1-SiteNone.webp) |

### 리뷰와 기록

| 번호 | 화면 | 여는 주소 | 그림 |
| --- | --- | --- | --- |
| 7 | 리뷰 쓰기 | `#/review/saejae` | [보기](docs/screens/7-SiteReview.webp) |
| 8 | 내 기록 | `#/records` | [보기](docs/screens/8-SiteRecords.webp) |
| 8-1 | 기록이 없을 때 | `#/records/empty` | [보기](docs/screens/8-1-SiteEmpty.webp) |
| 8-2 | 저장한 곳과 목록 | `#/records/save` | [보기](docs/screens/8-2-SiteSaved.webp) |
| 8-3 | 여행 일정 목록 | `#/records/trip` | [보기](docs/screens/8-3-SiteTrips.webp) |
| 9 | 촬영지 찾기 요청 | `#/request` | [보기](docs/screens/9-SiteRequest.webp) |

### 여행

| 번호 | 화면 | 여는 주소 | 그림 |
| --- | --- | --- | --- |
| 10 | 여행 만들기 | `#/tripnew` | [보기](docs/screens/10-SiteTripNew.webp) |
| 10-1 | 여행 상세, 일정 | `#/trip/영월 주말 여행` | [보기](docs/screens/10-1-SitePlan.webp) |
| 10-2 | 여행 상세, 정산과 메시지 | `#/trip/영월 주말 여행/cost` | [보기](docs/screens/10-2-SiteTrip.webp) |
| 10-3 | 정산 상세 | `#/settle/영월 주말 여행` | [보기](docs/screens/10-3-SiteSettle.webp) |
| 10-4 | 여행 상세, 일행과 메모 | `#/trip/영월 주말 여행/mem` | [보기](docs/screens/10-4-SiteCrew.webp) |
| 10-4-1 | 이름만 적은 일행과 가입한 사람 잇기 | `#/trip/영월 주말 여행/link` | |
| 10-4-2 | 만든 사람이 아닌 일행이 볼 때 | `#/trip/영월 주말 여행/mate` | |
| 10-5 | 여행 기록 | `#/log/영월 가을 여행` | [보기](docs/screens/10-5-SiteLog.webp) |

### 함께 쓰기와 공유

| 번호 | 화면 | 여는 주소 | 그림 |
| --- | --- | --- | --- |
| 11 | 일행 초대 | `#/trip/영월 주말 여행/inv` | [보기](docs/screens/11-SiteInvite.webp) |
| 11-1 | 초대 수락 | `#/invite` | [보기](docs/screens/11-1-SiteAccept.webp) |
| 11-2 | 여행 공유 | `#/trip/영월 주말 여행/share` | [보기](docs/screens/11-2-SiteShare.webp) |
| 11-3 | 공유받은 여행 | `#/shared/영월 주말 여행` | [보기](docs/screens/11-3-SiteShared.webp) |
| 11-4 | 이미지로 저장 | `#/trip/영월 주말 여행/img` | [보기](docs/screens/11-4-SiteImage.webp) |
| 11-5 | 휴무일 경고 | `#/trip/문경 당일치기/off` | [보기](docs/screens/11-5-SiteOff.webp) |

### 계정과 도움

| 번호 | 화면 | 여는 주소 | 그림 |
| --- | --- | --- | --- |
| 12 | 로그인 | `#/place/cheong/login` | [보기](docs/screens/12-SiteLogin.webp) |
| 12-1 | 가입 | `#/join` | [보기](docs/screens/12-1-SiteJoin.webp) |
| 12-1 | 가입, 구글이나 네이버로 | `#/join/구글`, `#/join/네이버` | |
| 13 | 내 정보 | `#/me` | [보기](docs/screens/13-SiteMe.webp) |
| 13-1 | 친구 | `#/friends` | |
| 14 | 알림 | `#/noti` | [보기](docs/screens/14-SiteNoti.webp) |
| 15 | 정보 고치기 요청 | `#/place/cheong/fix` | [보기](docs/screens/15-SiteFix.webp) |
| 16 | 고객센터 | `#/help` | [보기](docs/screens/16-SiteHelp.webp) |
| 17 | 없는 화면 | `#/err` | [보기](docs/screens/17-SiteError.webp) |

### 운영

| 번호 | 화면 | 여는 주소 | 그림 |
| --- | --- | --- | --- |
| 18 | 운영, 확인할 일 | `#/admin` | [보기](docs/screens/18-SiteAdmin.webp) |
| 18-1 | 운영, 장소 자료 | `#/admin/edit` | [보기](docs/screens/18-1-SiteAdminEdit.webp) |

## 구조

| 위치 | 내용 |
| --- | --- |
| `src/screens/` | 화면마다 파일 하나. 값 `v`를 받아 그리기만 한다 |
| `src/components/` | 머리말, 꼬리말, 화면 위에 뜨는 창 |
| `src/Site.jsx` | 모든 화면의 상태와 동작 |
| `src/lib/settle.js` | 정산 계산. 누가 누구에게 얼마를 보낼지 |
| `src/lib/costMessage.js` | 정산 메시지 문구 |
| `src/data/` | 화면을 채운 예시 값 |
| `src/styles/site.css` | 색, 글자, 간격. 맨 위 `.rs`에 색 변수가 있다 |

서비스로 옮길 때는 `src/screens/`의 화면과 `src/styles/site.css`를 쓰고, `Site.jsx`의 상태는 API로 바꾼다.

## 예시로 둔 것

- 그림은 모두 현장 사진이 들어갈 자리다. 지도는 지도 API가 들어갈 자리다.
- 확인일, 응답 수, 주차장, 리뷰, 일행 이름, 링크 주소는 지어낸 값이다.
- 공개 저장소라서, 공개해도 되는지 확인하지 못한 장소는 뺐다. 그래서 도깨비의 장소 수가 캔버스보다 적다.
- 로그인, 알림, 초대, 카카오톡 공유는 모양만 있다. 공유 버튼은 기기의 공유 창을 열고, 없으면 글을 복사한다.
- 이용약관과 개인정보처리방침은 아직 글이 없다.
