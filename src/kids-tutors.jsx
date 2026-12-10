import Page from './pages/KidsTutorsPage.jsx';
import { renderPage } from './renderPage.jsx';

await renderPage(Page, [
  () => import('./behavior/language.js'),
  () => import('./behavior/tutors.js'),
  () => import('./behavior/lizzy.js'),
]);
