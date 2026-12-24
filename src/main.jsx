import { createRoot } from 'react-dom/client';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import '@fontsource/noto-serif-kr/400.css';
import '@fontsource/noto-serif-kr/500.css';
import '@fontsource/noto-serif-kr/600.css';
import '@fontsource/playfair-display/700.css';
import './styles/site.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(<App />);
