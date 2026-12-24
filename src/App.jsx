import { useEffect, useRef, useState } from 'react';
import Site from './Site.jsx';

// 주소의 # 뒤를 화면으로 바꾼다. 예: #/trip/영월 주말 여행/cost → trip:영월 주말 여행:cost
const read = () => decodeURIComponent(window.location.hash.replace(/^#\/?/, '')).split('/').join(':') || 'home';
const write = (start) => '#/' + (start === 'home' ? '' : start.split(':').map(encodeURIComponent).join('/'));

export default function App() {
  const [open, setOpen] = useState(() => ({ start: read(), n: 0 }));
  const own = useRef('');

  useEffect(() => {
    // 뒤로 가기나 주소를 직접 고쳤을 때만 새로 연다. 화면 안에서 옮길 때는 상태가 이어진다
    const on = () => {
      if (window.location.hash === own.current) return;
      setOpen((o) => ({ start: read(), n: o.n + 1 }));
    };
    window.addEventListener('hashchange', on);
    window.addEventListener('popstate', on);
    return () => {
      window.removeEventListener('hashchange', on);
      window.removeEventListener('popstate', on);
    };
  }, []);

  const move = (start) => {
    const to = write(start);
    own.current = to;
    if (to !== window.location.hash) window.history.pushState(null, '', to);
  };

  return <Site key={open.n} start={open.start} onMove={move} />;
}
