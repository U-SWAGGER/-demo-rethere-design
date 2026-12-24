import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 어느 주소 아래에 올려도 열리도록 상대 경로로 만든다
export default defineConfig({ base: './', plugins: [react()] });
