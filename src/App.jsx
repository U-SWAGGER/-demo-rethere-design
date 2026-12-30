import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react';

const user = (web, app, look = '') => ({ look: `site ${look}`, Web: lazy(web), App: lazy(app) });
const page = (load, look) => ({ look, Web: lazy(load) });

// 주소의 #/ 뒤와 화면. 사용자 화면은 700px 이하에서 앱 모양으로 바뀐다
const SCREENS = {
  '': user(
    () => import('./screens/Home/Web.jsx'),
    () => import('./screens/Home/App.jsx'),
    'film',
  ),
  works: user(
    () => import('./screens/Works/Web.jsx'),
    () => import('./screens/Works/App.jsx'),
    'film',
  ),
  work: user(
    () => import('./screens/Work/Web.jsx'),
    () => import('./screens/Work/App.jsx'),
    'work',
  ),
  place: user(
    () => import('./screens/Place/Web.jsx'),
    () => import('./screens/Place/App.jsx'),
  ),
  map: user(
    () => import('./screens/MapView/Web.jsx'),
    () => import('./screens/MapView/App.jsx'),
  ),
  search: user(
    () => import('./screens/Search/Web.jsx'),
    () => import('./screens/Search/App.jsx'),
  ),
  saved: user(
    () => import('./screens/Saved/Web.jsx'),
    () => import('./screens/Saved/App.jsx'),
  ),
  trips: user(
    () => import('./screens/Trips/Web.jsx'),
    () => import('./screens/Trips/App.jsx'),
  ),
  trip: user(
    () => import('./screens/Trip/Web.jsx'),
    () => import('./screens/Trip/App.jsx'),
  ),
  settle: user(
    () => import('./screens/Settle/Web.jsx'),
    () => import('./screens/Settle/App.jsx'),
  ),
  invite: user(
    () => import('./screens/Invite/Web.jsx'),
    () => import('./screens/Invite/App.jsx'),
    'film',
  ),
  shared: user(
    () => import('./screens/SharedTrip/Web.jsx'),
    () => import('./screens/SharedTrip/App.jsx'),
  ),
  review: user(
    () => import('./screens/Review/Web.jsx'),
    () => import('./screens/Review/App.jsx'),
  ),
  log: user(
    () => import('./screens/TripLog/Web.jsx'),
    () => import('./screens/TripLog/App.jsx'),
    'film',
  ),
  records: user(
    () => import('./screens/Records/Web.jsx'),
    () => import('./screens/Records/App.jsx'),
    'records',
  ),
  noti: user(
    () => import('./screens/Notifications/Web.jsx'),
    () => import('./screens/Notifications/App.jsx'),
  ),
  login: user(
    () => import('./screens/Login/Web.jsx'),
    () => import('./screens/Login/App.jsx'),
    'film',
  ),
  me: user(
    () => import('./screens/Me/Web.jsx'),
    () => import('./screens/Me/App.jsx'),
  ),
  community: user(
    () => import('./screens/Community/Web.jsx'),
    () => import('./screens/Community/App.jsx'),
  ),
  post: user(
    () => import('./screens/Post/Web.jsx'),
    () => import('./screens/Post/App.jsx'),
  ),
  keepsake: user(
    () => import('./screens/Keepsake/Web.jsx'),
    () => import('./screens/Keepsake/App.jsx'),
  ),
  admin: page(() => import('./screens/Admin/AdminDashboard.jsx'), 'admin'),
  'admin/status': page(() => import('./screens/Admin/AdminStatus.jsx'), 'admin'),
  'admin/checks': page(() => import('./screens/Admin/AdminChecks.jsx'), 'admin'),
  'admin/requests': page(() => import('./screens/Admin/AdminRequests.jsx'), 'admin'),
  'admin/reports': page(() => import('./screens/Admin/AdminReports.jsx'), 'admin'),
  'admin/fixes': page(() => import('./screens/Admin/AdminFixes.jsx'), 'admin'),
  'admin/places': page(() => import('./screens/Admin/AdminPlaces.jsx'), 'admin'),
  'admin/changes': page(() => import('./screens/Admin/AdminChanges.jsx'), 'admin'),
  'admin/users': page(() => import('./screens/Admin/AdminUsers.jsx'), 'admin'),
  'admin/news': page(() => import('./screens/Admin/AdminNews.jsx'), 'admin'),
  'admin/new': page(() => import('./screens/Admin/AdminNewPlace.jsx'), 'admin'),
  'admin/community': page(() => import('./screens/Admin/AdminCommunity.jsx'), 'admin'),
  'print/postcard-front': page(() => import('./screens/Print/PostcardFront.jsx'), 'print'),
  'print/postcard-back': page(() => import('./screens/Print/PostcardBack.jsx'), 'print'),
  'print/pamphlet-front': page(() => import('./screens/Print/PamphletFront.jsx'), 'print'),
  'print/pamphlet-back': page(() => import('./screens/Print/PamphletBack.jsx'), 'print'),
  'design-system': page(() => import('./screens/DesignSystem/DesignSystem.jsx'), 'design'),
};

const APP = window.matchMedia('(max-width: 700px)');
const read = () => window.location.hash.replace(/^#\/?/, '');

export default function App() {
  // n이 바뀌면 화면을 새로 연다. 같은 주소로 다시 갈 때도 새로 열어야 고른 장소가 바뀐다
  const [at, setAt] = useState(() => ({ path: read(), n: 0 }));
  const [app, setApp] = useState(APP.matches);

  useEffect(() => {
    const open = () => {
      setAt((o) => ({ path: read(), n: o.n + 1 }));
      window.scrollTo(0, 0);
    };
    const click = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || e.defaultPrevented) return;
      const to = a.getAttribute('href');
      if (!to.startsWith('#/')) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (to === (window.location.hash || '#/')) open();
    };
    const size = () => setApp(APP.matches);
    window.addEventListener('hashchange', open);
    document.addEventListener('click', click);
    APP.addEventListener('change', size);
    return () => {
      window.removeEventListener('hashchange', open);
      document.removeEventListener('click', click);
      APP.removeEventListener('change', size);
    };
  }, []);

  const screen = SCREENS[at.path] || SCREENS[''];
  useLayoutEffect(() => {
    document.body.className = screen.look;
  }, [screen]);

  const Screen = (app && screen.App) || screen.Web;
  return (
    <Suspense fallback={null}>
      <Screen key={at.n} app={app && !!screen.App} />
    </Suspense>
  );
}
