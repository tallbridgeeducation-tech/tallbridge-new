import Page from './pages/TutorsPage.jsx';
import { renderPage } from './renderPage.jsx';

await renderPage(Page, [
  () => import('./behavior/language.js'),
  () => import('./behavior/tutors.js'),
  () => import('./behavior/lizzy.js'),
  () => import('./behavior/navigation.js'),
]);
