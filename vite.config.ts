import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const isPublicOnly = mode === 'public';
  const input: Record<string, string> = isPublicOnly
    ? { main: 'index.html' }
    : { main: 'index.html', admin: 'admin.html' };

  return {
    base: './',
    plugins: [react(), tailwindcss()],
    build: {
      rollupOptions: {
        input,
      },
    },
  };
});
