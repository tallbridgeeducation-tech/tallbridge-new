import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    target: 'es2022',
    rollupOptions: { input: ["account.html", "business.html", "index.html", "kids-tutors.html", "kids.html", "student.html", "tutors.html"] },
  },
});
